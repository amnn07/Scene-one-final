import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Placeholder, PlaceholderType, ResumeSchema } from "../types";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key not found");
  return new GoogleGenAI({ apiKey });
};

// Step 1: Analyze HTML Template to get Placeholders
export const analyzeTemplate = async (htmlTemplate: string): Promise<ResumeSchema> => {
  const ai = getAiClient();
  
  // We define the schema we expect the model to return
  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      placeholders: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            key: { type: Type.STRING, description: "The exact variable name inside the double curly braces, e.g. full_name" },
            label: { type: Type.STRING, description: "Human readable label for the form field" },
            type: { 
              type: Type.STRING, 
              enum: [PlaceholderType.SHORT_TEXT, PlaceholderType.LONG_TEXT, PlaceholderType.LIST, PlaceholderType.DATE],
              description: "The type of input required." 
            },
            required: { type: Type.BOOLEAN },
            helper_text: { type: Type.STRING, description: "Instruction for the user on what to enter." }
          },
          required: ["key", "label", "type", "required"],
        },
      },
    },
    required: ["placeholders"],
  };

  const prompt = `
    You are an expert HTML parser. 
    Analyze the following HTML resume template. 
    Identify all handlebars-style placeholders (e.g., {{full_name}}, {{experience_list}}).
    Return a JSON object defining these placeholders so we can build a form for the user.
    
    IMPORTANT Rules for 'type':
    - If the placeholder likely contains a simple string (name, title), use 'short_text'.
    - If it contains a paragraph (summary), use 'long_text'.
    - If the placeholder represents a section of HTML with multiple items (e.g., {{experience_list}}, {{education_list}}), use 'list'.
    
    HTML Template:
    ${htmlTemplate.substring(0, 10000)} 
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    return JSON.parse(text) as ResumeSchema;
  } catch (error) {
    console.error("Error analyzing template:", error);
    // Fallback schema in case AI fails, to prevent app crash
    return {
      placeholders: [
        { key: "full_name", label: "Full Name", type: PlaceholderType.SHORT_TEXT, required: true },
        { key: "professional_summary", label: "Summary", type: PlaceholderType.LONG_TEXT, required: true },
        { key: "experience_list", label: "Work Experience", type: PlaceholderType.LIST, required: false },
        { key: "education_list", label: "Education", type: PlaceholderType.LIST, required: false },
        { key: "skills_list", label: "Skills", type: PlaceholderType.LIST, required: false },
        { key: "projects_list", label: "Projects", type: PlaceholderType.LIST, required: false }
      ]
    };
  }
};

// Step 2: Generate Final HTML with User Data
export const generateResumeContent = async (
  htmlTemplate: string,
  placeholders: Placeholder[],
  userData: any
): Promise<string> => {
  const ai = getAiClient();

  // Filter out data that wasn't provided
  const activeData = Object.keys(userData).reduce((acc, key) => {
    if (userData[key]) acc[key] = userData[key];
    return acc;
  }, {} as any);

  const prompt = `
    You are a professional resume writer.
    
    Task:
    1. Take the provided HTML template.
    2. Take the User Data provided.
    3. Replace the placeholders in the HTML (e.g., {{key}}) with the User Data.
    4. **CRITICAL FOR LISTS**: 
       - The user input for lists (e.g., 'experience_list', 'education_list', 'projects_list') may be an ARRAY OF OBJECTS (containing keys like company, role, startDate, etc.) OR an array of strings.
       - You MUST format these objects into the appropriate HTML list items corresponding to the template's style (e.g., using <div>, <ul>, <li>, <h3>, <span> classes derived from the template context).
       - Ensure dates are formatted professionally (e.g., "2023-01-01" to "Jan 2023").
    5. Polish the content: Fix typos, improve phrasing to be professional and concise.
    6. Return ONLY the final, valid HTML string.
    
    Template Structure (Snippet):
    ${htmlTemplate.substring(0, 2000)}...
    
    User Data:
    ${JSON.stringify(activeData)}
    
    Placeholder Definitions:
    ${JSON.stringify(placeholders)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", 
      contents: prompt,
      config: {
        responseMimeType: "text/plain", // We want raw HTML string
      }
    });

    let finalHtml = response.text || "";
    
    // Cleanup markdown code blocks if Gemini adds them
    finalHtml = finalHtml.replace(/```html/g, "").replace(/```/g, "");
    
    return finalHtml;
  } catch (error) {
    console.error("Error generating resume:", error);
    return "<p>Error generating resume. Please try again.</p>";
  }
};

// Step 3: Generate Smart Suggestions
export const generateSmartSuggestions = async (
  resumeHtml: string, 
  category: string
): Promise<string[]> => {
  const ai = getAiClient();

  const responseSchema: Schema = {
    type: Type.ARRAY,
    items: { type: Type.STRING }
  };

  const prompt = `
    You are a career coach and resume expert.
    Analyze the following resume HTML which is targeting a '${category}' role.
    Provide 4 to 6 short, specific, high-impact suggestions to improve this resume.
    Suggestions should be actionable commands like "Quantify the sales experience", "Shorten the summary", "Add a certifications section", "Make tone more authoritative".
    
    Resume Content (HTML):
    ${resumeHtml.substring(0, 15000)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const text = response.text;
    if (!text) return ["Improve the summary", "Check for typos", "Quantify results"];
    
    return JSON.parse(text) as string[];
  } catch (error) {
    console.error("Error generating suggestions:", error);
    return ["Add more measurable results", "Refine the professional summary", "Ensure formatting is consistent", "Add a skills section"];
  }
};

// Step 4: Refine Resume based on User Chat
export const refineResumeContent = async (
  currentHtml: string, 
  instruction: string
): Promise<string> => {
  const ai = getAiClient();

  const prompt = `
    You are an expert technical resume editor.
    
    Task:
    1. You have the CURRENT HTML of a resume.
    2. You have a USER INSTRUCTION to modify it.
    3. You must apply the user's change to the HTML content while STRICTLY PRESERVING the existing CSS styles, layout structure, classes, and IDs.
    4. Do not remove sections unless explicitly asked.
    5. Return ONLY the full, valid, updated HTML string.
    
    User Instruction: "${instruction}"
    
    Current HTML:
    ${currentHtml}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "text/plain",
      }
    });

    let finalHtml = response.text || "";
    // Cleanup
    finalHtml = finalHtml.replace(/```html/g, "").replace(/```/g, "");
    
    return finalHtml;
  } catch (error) {
    console.error("Error refining resume:", error);
    throw new Error("Failed to update resume");
  }
};