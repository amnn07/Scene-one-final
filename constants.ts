import { ResumeCategory, Template } from './types';

// ============================================================================
// MOCK DATA FOR PREVIEWS
// ============================================================================
export const MOCK_PREVIEW_DATA: Record<string, any> = {
  full_name: "Alex Morgan",
  current_role: "Strategic Product Lead",
  email: "alex.m@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  linkedin_url: "linkedin.com/in/alexmorgan",
  portfolio_url: "alexmorgan.design",
  professional_summary: "Results-oriented professional with over 6 years of experience driving product innovation and market strategy. Proven track record of leading cross-functional teams to deliver high-impact solutions. Adept at bridging technical and business requirements to achieve organizational goals.",
  experience_list: `
    <div class="job-entry">
      <div class="job-header">
        <span class="job-title">Senior Product Manager</span>
        <span class="job-company"> &bull; TechFlow Solutions</span>
        <span class="job-date">2021 - Present</span>
      </div>
      <ul class="job-details">
        <li>Spearheaded the launch of the 'FlowState' analytics platform, resulting in a 40% increase in user retention.</li>
        <li>Managed a roadmap budget of $2M and led a team of 15 designers and engineers.</li>
        <li>Optimized agile workflows, reducing deployment cycles by 25%.</li>
      </ul>
    </div>
    <div class="job-entry">
      <div class="job-header">
        <span class="job-title">Product Owner</span>
        <span class="job-company"> &bull; Creative Pulse</span>
        <span class="job-date">2018 - 2021</span>
      </div>
      <ul class="job-details">
        <li>Defined product vision for client-facing dashboards, increasing customer satisfaction scores by 15 points.</li>
        <li>Collaborated with marketing to drive a 20% YoY growth in user acquisition.</li>
      </ul>
    </div>
  `,
  education_list: `
    <div class="edu-entry">
      <div class="edu-school">University of Technology</div>
      <div class="edu-degree">B.S. Computer Science & Business Admin</div>
      <div class="edu-date">2014 - 2018</div>
    </div>
  `,
  skills_list: `
    <span class="skill-item">Product Strategy</span>
    <span class="skill-item">Agile/Scrum</span>
    <span class="skill-item">Data Analytics</span>
    <span class="skill-item">UX Research</span>
    <span class="skill-item">Stakeholder Management</span>
    <span class="skill-item">Python</span>
  `
};

const CATEGORIES = Object.values(ResumeCategory);

// ============================================================================
// TEMPLATE DEFINITIONS (36 UNIQUE TEMPLATES)
// ============================================================================

const TEMPLATES: Template[] = [
  // --------------------------------------------------------------------------
  // 1. FRESH GRADUATE / ENTRY-LEVEL (Clean, Simple, Education Focus)
  // --------------------------------------------------------------------------
  {
    id: 'entry-1',
    category: ResumeCategory.ENTRY_LEVEL,
    name: 'Clean Start',
    description: 'A minimalist single-column layout focusing on clarity and readability.',
    thumbnailColor: '#3B82F6',
    layoutStyle: 'Single Column',
    designKeywords: ['Minimal', 'Clean', 'Blue'],
    typographyStyle: 'Sans-Serif (Inter)',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0; padding: 40px; color: #333; line-height: 1.5; }
  .header { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
  .name { font-size: 32px; font-weight: 700; color: #1e293b; letter-spacing: -0.5px; }
  .contact { margin-top: 10px; color: #64748b; font-size: 14px; }
  .section { margin-bottom: 30px; }
  .section-title { font-size: 14px; text-transform: uppercase; font-weight: 700; color: #3b82f6; letter-spacing: 1px; margin-bottom: 15px; }
  .job-entry, .edu-entry { margin-bottom: 20px; }
  .job-header { font-weight: 600; font-size: 16px; color: #0f172a; }
  .job-company { font-weight: 400; color: #475569; }
  .job-date { float: right; color: #94a3b8; font-size: 14px; }
  .skill-item { display: inline-block; background: #eff6ff; color: #1d4ed8; padding: 4px 10px; border-radius: 99px; font-size: 12px; margin-right: 5px; margin-bottom: 5px; font-weight: 500; }
  ul { padding-left: 20px; color: #4b5563; margin-top: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="contact">{{email}} &bull; {{phone}} &bull; {{location}}</div>
    <div class="contact">{{linkedin_url}}</div>
  </div>
  <div class="section">
    <div class="section-title">Professional Summary</div>
    <div>{{professional_summary}}</div>
  </div>
  <div class="section">
    <div class="section-title">Education</div>
    {{education_list}}
  </div>
  <div class="section">
    <div class="section-title">Experience</div>
    {{experience_list}}
  </div>
  <div class="section">
    <div class="section-title">Skills</div>
    {{skills_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'entry-2',
    category: ResumeCategory.ENTRY_LEVEL,
    name: 'Teal Sidebar',
    description: 'A modern layout with a fresh teal sidebar for contact info and skills.',
    thumbnailColor: '#14b8a6',
    layoutStyle: 'Left Sidebar',
    designKeywords: ['Modern', 'Teal', 'Sidebar'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; color: #333; display: flex; min-height: 100vh; }
  .sidebar { width: 30%; background: #f0fdfa; padding: 30px; border-right: 1px solid #ccfbf1; }
  .main { width: 70%; padding: 40px; }
  .name { font-size: 28px; font-weight: bold; color: #0f766e; margin-bottom: 5px; }
  .role { font-size: 16px; color: #555; margin-bottom: 30px; font-style: italic; }
  .section-title { font-size: 18px; color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 5px; margin-bottom: 20px; font-weight: 600; }
  .sidebar-section { margin-bottom: 30px; }
  .contact-item { font-size: 13px; color: #333; margin-bottom: 8px; display: block; word-break: break-all; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: bold; font-size: 16px; color: #115e59; }
  .job-date { font-size: 12px; color: #888; margin-bottom: 4px; display: block; }
  .skill-item { display: block; margin-bottom: 5px; font-size: 14px; border-bottom: 1px solid #e0e0e0; padding-bottom: 2px; }
</style>
</head>
<body>
  <div class="sidebar">
    <div class="sidebar-section">
      <div class="section-title">Contact</div>
      <span class="contact-item">{{email}}</span>
      <span class="contact-item">{{phone}}</span>
      <span class="contact-item">{{location}}</span>
      <span class="contact-item">{{linkedin_url}}</span>
    </div>
    <div class="sidebar-section">
      <div class="section-title">Skills</div>
      {{skills_list}}
    </div>
    <div class="sidebar-section">
      <div class="section-title">Education</div>
      {{education_list}}
    </div>
  </div>
  <div class="main">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div class="section">
      <div class="section-title">About Me</div>
      <p>{{professional_summary}}</p>
    </div>
    <div class="section">
      <div class="section-title">Experience</div>
      {{experience_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'entry-3',
    category: ResumeCategory.ENTRY_LEVEL,
    name: 'Boxed Frame',
    description: 'Content is structured within specific bordered containers.',
    thumbnailColor: '#6366f1',
    layoutStyle: 'Boxed',
    designKeywords: ['Boxed', 'Structured', 'Gray'],
    typographyStyle: 'Serif Headers',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: Georgia, serif; margin: 0; padding: 30px; background: #fafafa; color: #222; }
  .container { max-width: 800px; margin: 0 auto; background: white; padding: 40px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border-top: 5px solid #6366f1; }
  .header { text-align: center; margin-bottom: 40px; }
  .name { font-size: 36px; font-weight: bold; color: #333; }
  .info { font-family: Arial, sans-serif; font-size: 12px; color: #666; margin-top: 10px; text-transform: uppercase; letter-spacing: 1px; }
  .section { margin-bottom: 30px; }
  .section-head { background: #f3f4f6; padding: 8px 15px; font-family: Arial, sans-serif; font-weight: bold; font-size: 14px; color: #4b5563; margin-bottom: 15px; border-left: 4px solid #6366f1; }
  .job-entry { margin-bottom: 15px; padding-left: 15px; }
  .job-title { font-weight: bold; font-size: 16px; }
  .job-meta { font-family: Arial, sans-serif; font-size: 13px; color: #888; font-style: italic; }
  ul { margin-top: 5px; padding-left: 20px; font-family: Arial, sans-serif; font-size: 14px; }
</style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="name">{{full_name}}</div>
      <div class="info">{{email}} | {{phone}} | {{location}}</div>
    </div>
    <div class="section">
      <div class="section-head">PROFILE</div>
      <p style="font-family: Arial, sans-serif; padding-left: 15px;">{{professional_summary}}</p>
    </div>
    <div class="section">
      <div class="section-head">EDUCATION</div>
      {{education_list}}
    </div>
    <div class="section">
      <div class="section-head">EXPERIENCE</div>
      {{experience_list}}
    </div>
    <div class="section">
      <div class="section-head">SKILLS</div>
      <div style="padding-left: 15px; font-family: Arial, sans-serif;">{{skills_list}}</div>
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'entry-4',
    category: ResumeCategory.ENTRY_LEVEL,
    name: 'Mono Highlight',
    description: 'Uses a splash of yellow highlighter style for name and headers.',
    thumbnailColor: '#facc15',
    layoutStyle: 'Single Column',
    designKeywords: ['Bold', 'Yellow', 'Highlight'],
    typographyStyle: 'Modern Sans',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Verdana', sans-serif; padding: 40px; color: #111; }
  .name { font-size: 40px; font-weight: 900; background: linear-gradient(180deg, transparent 60%, #facc15 60%); display: inline-block; line-height: 1; margin-bottom: 20px; }
  .contact { font-size: 12px; font-family: 'Courier New', monospace; margin-bottom: 40px; border-top: 1px solid #000; padding-top: 10px; }
  .section-title { font-size: 20px; font-weight: 900; margin-bottom: 15px; text-transform: lowercase; }
  .section-title:before { content: '# '; color: #eab308; }
  .content { margin-left: 20px; margin-bottom: 30px; border-left: 1px solid #e5e7eb; padding-left: 20px; }
  .job-title { font-weight: bold; font-size: 16px; }
  .job-date { font-size: 12px; color: #666; margin-bottom: 8px; font-family: 'Courier New', monospace; }
  .skill-item { font-size: 14px; margin-right: 15px; text-decoration: underline; text-decoration-color: #facc15; }
</style>
</head>
<body>
  <div>
    <div class="name">{{full_name}}</div>
    <div class="contact">
      {{email}} / {{phone}} / {{location}} <br> {{linkedin_url}}
    </div>
  </div>
  <div class="section-title">summary</div>
  <div class="content">{{professional_summary}}</div>
  
  <div class="section-title">education</div>
  <div class="content">{{education_list}}</div>

  <div class="section-title">experience</div>
  <div class="content">{{experience_list}}</div>
  
  <div class="section-title">skills</div>
  <div class="content">{{skills_list}}</div>
</body>
</html>`
  },
  {
    id: 'entry-5',
    category: ResumeCategory.ENTRY_LEVEL,
    name: 'Subtle Grid',
    description: 'A two-column grid layout for the body content.',
    thumbnailColor: '#94a3b8',
    layoutStyle: 'Grid',
    designKeywords: ['Grid', 'Balanced', 'Soft'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Trebuchet MS', sans-serif; margin: 0; padding: 40px; color: #444; }
  header { margin-bottom: 40px; text-align: center; }
  h1 { margin: 0; color: #2d3748; }
  .sub { color: #718096; font-size: 14px; margin-top: 5px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
  .full-width { grid-column: span 2; margin-bottom: 20px; }
  h2 { font-size: 16px; border-bottom: 1px dashed #cbd5e0; padding-bottom: 5px; color: #2d3748; text-transform: uppercase; letter-spacing: 1px; }
  .job-entry { margin-bottom: 20px; }
  .job-title { font-weight: bold; color: #2b6cb0; }
  .job-date { font-size: 12px; color: #a0aec0; }
  ul { padding-left: 18px; font-size: 14px; }
  .skill-tag { display: inline-block; background: #edf2f7; padding: 3px 8px; font-size: 12px; border-radius: 4px; margin: 2px; }
</style>
</head>
<body>
  <header>
    <h1>{{full_name}}</h1>
    <div class="sub">{{current_role}}</div>
    <div class="sub">{{email}} &bull; {{location}}</div>
  </header>
  <div class="grid">
    <div class="full-width">
      <h2>Summary</h2>
      <p style="font-size: 14px;">{{professional_summary}}</p>
    </div>
    <div>
      <h2>Experience</h2>
      {{experience_list}}
    </div>
    <div>
      <h2>Education</h2>
      {{education_list}}
      <h2 style="margin-top: 30px;">Skills</h2>
      {{skills_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'entry-6',
    category: ResumeCategory.ENTRY_LEVEL,
    name: 'Fresh Mint',
    description: 'Clean layout with mint green accents and rounded fonts.',
    thumbnailColor: '#86efac',
    layoutStyle: 'Header Bar',
    designKeywords: ['Fresh', 'Green', 'Friendly'],
    typographyStyle: 'Rounded Sans',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Arial Rounded MT Bold', 'Arial', sans-serif; margin: 0; padding: 0; color: #333; }
  .top-bar { background: #dcfce7; padding: 40px; text-align: center; }
  .name { font-size: 32px; color: #166534; }
  .contact { margin-top: 10px; font-size: 14px; color: #15803d; }
  .main { padding: 40px; max-width: 800px; margin: 0 auto; }
  .section-head { color: #166534; font-size: 18px; font-weight: bold; margin-bottom: 15px; display: flex; align-items: center; }
  .section-head:after { content: ''; flex: 1; height: 2px; background: #bbf7d0; margin-left: 15px; }
  .content { margin-bottom: 30px; font-family: 'Arial', sans-serif; }
  .job-entry { margin-bottom: 20px; }
  .job-title { font-weight: bold; }
  .job-meta { font-size: 13px; color: #888; }
</style>
</head>
<body>
  <div class="top-bar">
    <div class="name">{{full_name}}</div>
    <div class="contact">{{email}} | {{phone}} | {{location}}</div>
  </div>
  <div class="main">
    <div class="section-head">About</div>
    <div class="content">{{professional_summary}}</div>
    
    <div class="section-head">Experience</div>
    <div class="content">{{experience_list}}</div>
    
    <div class="section-head">Education</div>
    <div class="content">{{education_list}}</div>
    
    <div class="section-head">Skills</div>
    <div class="content">{{skills_list}}</div>
  </div>
</body>
</html>`
  },

  // --------------------------------------------------------------------------
  // 2. MID-LEVEL PROFESSIONAL (Balanced, Structured, Corporate)
  // --------------------------------------------------------------------------
  {
    id: 'mid-1',
    category: ResumeCategory.MID_LEVEL,
    name: 'Corporate Blue',
    description: 'Standard professional layout with strong blue headers.',
    thumbnailColor: '#1e3a8a',
    layoutStyle: 'Two Column',
    designKeywords: ['Corporate', 'Blue', 'Standard'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: Helvetica, Arial, sans-serif; margin: 0; padding: 0; display: flex; min-height: 100vh; }
  .left { width: 35%; background: #1e3a8a; color: white; padding: 40px 30px; }
  .right { width: 65%; padding: 40px; background: #fff; }
  .name { font-size: 28px; font-weight: bold; margin-bottom: 5px; line-height: 1.2; }
  .role { font-size: 16px; color: #93c5fd; margin-bottom: 40px; }
  .left-section { margin-bottom: 40px; }
  .left-head { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #60a5fa; padding-bottom: 5px; margin-bottom: 15px; font-weight: bold; color: #bfdbfe; }
  .contact-line { display: block; margin-bottom: 10px; font-size: 13px; }
  .right-head { font-size: 20px; color: #1e3a8a; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; margin-bottom: 20px; font-weight: bold; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: bold; font-size: 16px; color: #333; }
  .job-company { font-style: italic; color: #666; }
  .job-date { float: right; font-size: 13px; color: #888; }
  ul { padding-left: 20px; color: #444; margin-top: 5px; font-size: 14px; }
</style>
</head>
<body>
  <div class="left">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div class="left-section">
      <div class="left-head">Contact</div>
      <span class="contact-line">{{email}}</span>
      <span class="contact-line">{{phone}}</span>
      <span class="contact-line">{{location}}</span>
      <span class="contact-line">{{linkedin_url}}</span>
    </div>
    <div class="left-section">
      <div class="left-head">Education</div>
      {{education_list}}
    </div>
    <div class="left-section">
      <div class="left-head">Skills</div>
      {{skills_list}}
    </div>
  </div>
  <div class="right">
    <div class="left-section">
      <div class="right-head">Profile</div>
      <p style="color: #444;">{{professional_summary}}</p>
    </div>
    <div class="left-section">
      <div class="right-head">Experience</div>
      {{experience_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'mid-2',
    category: ResumeCategory.MID_LEVEL,
    name: 'Clean Serif',
    description: 'Elegant serif typography for a refined professional look.',
    thumbnailColor: '#475569',
    layoutStyle: 'Single Column',
    designKeywords: ['Elegant', 'Serif', 'Traditional'],
    typographyStyle: 'Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Times New Roman', Times, serif; margin: 0; padding: 50px; color: #111; line-height: 1.6; max-width: 800px; margin: 0 auto; }
  .header { text-align: center; border-bottom: 1px solid #333; padding-bottom: 30px; margin-bottom: 30px; }
  .name { font-size: 36px; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px; }
  .meta { font-family: Arial, sans-serif; font-size: 12px; color: #555; text-transform: uppercase; letter-spacing: 1px; }
  h3 { font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; text-transform: uppercase; margin-top: 30px; border-bottom: 1px solid #ddd; padding-bottom: 5px; color: #333; }
  .job-row { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 5px; }
  .job-title { font-weight: bold; font-size: 18px; }
  .job-date { font-family: Arial, sans-serif; font-size: 13px; color: #666; }
  .job-company { font-style: italic; margin-bottom: 10px; }
  ul { margin-top: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="meta">{{current_role}}</div>
    <div class="meta" style="margin-top: 5px;">{{email}} | {{phone}} | {{location}}</div>
  </div>
  
  <h3>Professional Summary</h3>
  <p>{{professional_summary}}</p>

  <h3>Work History</h3>
  {{experience_list}}

  <h3>Education</h3>
  {{education_list}}
  
  <h3>Skills</h3>
  {{skills_list}}
</body>
</html>`
  },
  {
    id: 'mid-3',
    category: ResumeCategory.MID_LEVEL,
    name: 'Modern Split',
    description: 'A 50/50 split header with a full width body.',
    thumbnailColor: '#ea580c',
    layoutStyle: 'Split Header',
    designKeywords: ['Split', 'Orange', 'Bold'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Roboto', Arial, sans-serif; margin: 0; padding: 40px; color: #333; }
  .header { display: flex; justify-content: space-between; border-bottom: 4px solid #ea580c; padding-bottom: 20px; margin-bottom: 30px; align-items: flex-end; }
  .name { font-size: 40px; font-weight: 900; line-height: 1; color: #1c1917; }
  .role { font-size: 18px; color: #ea580c; font-weight: 500; margin-top: 5px; }
  .contact { text-align: right; font-size: 13px; color: #57534e; line-height: 1.6; }
  .section-title { font-size: 20px; font-weight: 700; color: #1c1917; margin-bottom: 15px; background: #ffedd5; display: inline-block; padding: 2px 10px; }
  .job-entry { margin-bottom: 25px; border-left: 2px solid #eee; padding-left: 20px; }
  .job-title { font-weight: 700; font-size: 16px; }
  .job-date { font-size: 13px; color: #ea580c; font-weight: 600; }
  .skill-item { font-weight: 600; color: #444; margin-right: 15px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="name">{{full_name}}</div>
      <div class="role">{{current_role}}</div>
    </div>
    <div class="contact">
      <div>{{email}}</div>
      <div>{{phone}}</div>
      <div>{{location}}</div>
      <div>{{linkedin_url}}</div>
    </div>
  </div>

  <div class="section">
    <div class="section-title">Profile</div>
    <p>{{professional_summary}}</p>
  </div>

  <div class="section">
    <div class="section-title">Experience</div>
    {{experience_list}}
  </div>
  
  <div class="section">
    <div class="section-title">Education</div>
    {{education_list}}
  </div>
  
  <div class="section">
    <div class="section-title">Expertise</div>
    {{skills_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'mid-4',
    category: ResumeCategory.MID_LEVEL,
    name: 'Right Rail',
    description: 'Sidebar on the right side for a unique balance.',
    thumbnailColor: '#52525b',
    layoutStyle: 'Right Sidebar',
    designKeywords: ['Right Sidebar', 'Gray', 'Modern'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Open Sans', sans-serif; margin: 0; padding: 0; display: flex; min-height: 100vh; }
  .main { width: 70%; padding: 40px; }
  .sidebar { width: 30%; background: #f4f4f5; padding: 30px; border-left: 1px solid #e4e4e7; }
  .name { font-size: 32px; font-weight: 300; color: #18181b; margin-bottom: 0; }
  .role { font-size: 14px; font-weight: 700; color: #52525b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 30px; }
  .section-title { font-size: 16px; font-weight: 700; color: #27272a; margin-bottom: 15px; border-bottom: 2px solid #d4d4d8; padding-bottom: 5px; }
  .job-entry { margin-bottom: 30px; }
  .job-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
  .job-title { font-weight: 700; font-size: 16px; }
  .job-date { font-size: 12px; background: #e4e4e7; padding: 2px 6px; border-radius: 4px; }
  .contact-item { display: block; margin-bottom: 10px; font-size: 13px; color: #555; }
  .skill-list { display: flex; flex-wrap: wrap; gap: 8px; }
  .skill-tag { background: #fff; border: 1px solid #d4d4d8; padding: 4px 8px; font-size: 12px; }
</style>
</head>
<body>
  <div class="main">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    
    <div class="section-title">Professional Experience</div>
    {{experience_list}}
  </div>
  
  <div class="sidebar">
    <div class="section-title">Contact</div>
    <span class="contact-item">{{email}}</span>
    <span class="contact-item">{{phone}}</span>
    <span class="contact-item">{{location}}</span>
    <span class="contact-item">{{linkedin_url}}</span>
    
    <div class="section-title" style="margin-top: 40px;">Summary</div>
    <p style="font-size: 13px; color: #555;">{{professional_summary}}</p>

    <div class="section-title" style="margin-top: 40px;">Skills</div>
    <div class="skill-list">{{skills_list}}</div>
    
    <div class="section-title" style="margin-top: 40px;">Education</div>
    {{education_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'mid-5',
    category: ResumeCategory.MID_LEVEL,
    name: 'Red Accent',
    description: 'Bold red accents for high impact sections.',
    thumbnailColor: '#dc2626',
    layoutStyle: 'Single Column',
    designKeywords: ['Red', 'Bold', 'Impact'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: Arial, sans-serif; margin: 0; padding: 40px; color: #222; }
  .name { font-size: 42px; font-weight: bold; border-left: 8px solid #dc2626; padding-left: 20px; line-height: 1; }
  .contact { margin-top: 15px; padding-left: 28px; color: #666; font-size: 14px; }
  .divider { height: 1px; background: #eee; margin: 30px 0; }
  h2 { color: #dc2626; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; }
  .job-entry { margin-bottom: 25px; padding-left: 20px; border-left: 1px solid #ddd; }
  .job-title { font-weight: bold; font-size: 18px; color: #111; }
  .job-company { color: #555; font-weight: normal; }
  .job-date { display: block; color: #999; font-size: 12px; margin-top: 2px; }
</style>
</head>
<body>
  <div class="name">{{full_name}}</div>
  <div class="contact">{{current_role}} &bull; {{email}} &bull; {{location}}</div>
  
  <div class="divider"></div>
  
  <h2>Profile</h2>
  <p>{{professional_summary}}</p>
  
  <h2>Experience</h2>
  {{experience_list}}
  
  <h2>Education & Skills</h2>
  {{education_list}}
  <div style="margin-top: 20px;">{{skills_list}}</div>
</body>
</html>`
  },
  {
    id: 'mid-6',
    category: ResumeCategory.MID_LEVEL,
    name: 'Compact Grid',
    description: 'Maximizes space with a tight 3-column header grid.',
    thumbnailColor: '#4b5563',
    layoutStyle: 'Grid Header',
    designKeywords: ['Compact', 'Efficient', 'Dense'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Calibri', 'Arial', sans-serif; padding: 30px; font-size: 14px; }
  .header-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; border-bottom: 4px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
  .name { font-size: 30px; font-weight: bold; text-transform: uppercase; }
  .role { font-size: 16px; color: #666; }
  .contact { font-size: 12px; text-align: right; line-height: 1.5; }
  .section-title { background: #f3f4f6; padding: 5px 10px; font-weight: bold; margin-bottom: 15px; color: #111; border-left: 3px solid #666; }
  .job-entry { margin-bottom: 15px; }
  .job-top { display: flex; justify-content: space-between; font-weight: bold; }
  .job-sub { font-size: 13px; color: #555; font-style: italic; }
</style>
</head>
<body>
  <div class="header-grid">
    <div>
      <div class="name">{{full_name}}</div>
      <div class="role">{{current_role}}</div>
    </div>
    <div class="contact">
      {{email}}<br>{{phone}}<br>{{location}}<br>{{linkedin_url}}
    </div>
  </div>
  
  <div class="section-title">SUMMARY</div>
  <p>{{professional_summary}}</p>
  
  <div class="section-title">EXPERIENCE</div>
  {{experience_list}}
  
  <div class="section-title">EDUCATION</div>
  {{education_list}}
  
  <div class="section-title">SKILLS</div>
  {{skills_list}}
</body>
</html>`
  },

  // --------------------------------------------------------------------------
  // 3. SENIOR / LEAD (Hierarchy, Achievements, Elegant)
  // --------------------------------------------------------------------------
  {
    id: 'senior-1',
    category: ResumeCategory.SENIOR,
    name: 'Executive Timeline',
    description: 'Features a distinct vertical timeline connecting roles.',
    thumbnailColor: '#374151',
    layoutStyle: 'Timeline',
    designKeywords: ['Timeline', 'Structured', 'Senior'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #374151; }
  .header { text-align: center; margin-bottom: 50px; }
  .name { font-size: 38px; letter-spacing: 2px; font-weight: 300; text-transform: uppercase; }
  .role { font-size: 14px; font-weight: 700; color: #9ca3af; letter-spacing: 2px; margin-top: 5px; }
  .contact-bar { display: flex; justify-content: center; gap: 20px; font-size: 13px; color: #6b7280; margin-top: 10px; }
  
  /* Robust Grid System */
  .timeline-container { display: grid; grid-template-columns: 140px 1fr; gap: 0; }
  .section-row { display: grid; grid-template-columns: 140px 1fr; }
  
  .section-label { 
    text-align: right; 
    padding-right: 30px; 
    font-weight: bold; 
    font-size: 14px; 
    color: #1f2937; 
    padding-top: 0; 
  }
  
  .section-content { 
    border-left: 2px solid #e5e7eb; 
    padding-left: 30px; 
    padding-bottom: 40px; 
    position: relative; 
  }
  
  .section-content:before { 
    content: ''; 
    position: absolute; 
    left: -6px; 
    top: 5px; 
    width: 10px; 
    height: 10px; 
    background: #374151; 
    border-radius: 50%; 
  }
  
  /* Optional: Make last item clean */
  .section-row:last-child .section-content { border-left-color: transparent; }
  
  .job-title { font-size: 20px; font-weight: 600; color: #111; }
  .job-meta { color: #6b7280; font-size: 14px; margin-bottom: 10px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div class="contact-bar">
      <span>{{email}}</span><span>{{phone}}</span><span>{{location}}</span>
    </div>
  </div>
  
  <div class="timeline-container">
    <div class="section-row">
      <div class="section-label">PROFILE</div>
      <div class="section-content">{{professional_summary}}</div>
    </div>
    <div class="section-row">
      <div class="section-label">EXPERIENCE</div>
      <div class="section-content">{{experience_list}}</div>
    </div>
    <div class="section-row">
      <div class="section-label">EDUCATION</div>
      <div class="section-content">{{education_list}}</div>
    </div>
    <div class="section-row">
      <div class="section-label">EXPERTISE</div>
      <div class="section-content">{{skills_list}}</div>
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'senior-2',
    category: ResumeCategory.SENIOR,
    name: 'Classic Serif',
    description: 'Traditional and authoritative layout using Garamond.',
    thumbnailColor: '#000000',
    layoutStyle: 'Classic',
    designKeywords: ['Traditional', 'Book', 'Serif'],
    typographyStyle: 'Garamond',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Garamond', 'Times New Roman', serif; padding: 50px; line-height: 1.4; color: #000; }
  .name { font-size: 32px; font-variant: small-caps; text-align: center; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 10px; }
  .contact { text-align: center; font-size: 14px; margin-bottom: 40px; font-style: italic; }
  h2 { font-size: 18px; font-variant: small-caps; border-bottom: 1px solid #ccc; margin-top: 30px; padding-bottom: 3px; }
  .job-entry { margin-bottom: 20px; }
  .job-title { font-weight: bold; font-size: 16px; }
  .job-date { float: right; }
  ul { margin-top: 5px; }
</style>
</head>
<body>
  <div class="name">{{full_name}}</div>
  <div class="contact">{{email}} &bull; {{phone}} &bull; {{location}} &bull; {{linkedin_url}}</div>
  
  <h2>Executive Summary</h2>
  <p>{{professional_summary}}</p>
  
  <h2>Professional Experience</h2>
  {{experience_list}}
  
  <h2>Education</h2>
  {{education_list}}
  
  <h2>Core Competencies</h2>
  {{skills_list}}
</body>
</html>`
  },
  {
    id: 'senior-3',
    category: ResumeCategory.SENIOR,
    name: 'Bold Authority',
    description: 'Heavy bold headers for strong visual hierarchy.',
    thumbnailColor: '#111827',
    layoutStyle: 'Single Column',
    designKeywords: ['Bold', 'Heavy', 'Contrast'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: Arial, sans-serif; padding: 40px; color: #111; }
  .header { background: #111; color: #fff; padding: 30px; margin: -40px -40px 40px -40px; }
  .name { font-size: 40px; font-weight: 800; text-transform: uppercase; }
  .role { font-size: 18px; color: #ccc; margin-top: 5px; }
  .section-title { font-size: 24px; font-weight: 900; border-bottom: 4px solid #111; margin-bottom: 20px; display: inline-block; padding-right: 20px; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-size: 18px; font-weight: 700; }
  .job-meta { font-size: 14px; color: #555; margin-bottom: 10px; font-weight: 600; }
  .contact-info { margin-top: 15px; font-size: 14px; color: #aaa; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div class="contact-info">{{email}} | {{phone}} | {{location}}</div>
  </div>
  
  <div style="margin-bottom: 40px;">
    <div class="section-title">ABOUT</div>
    <p style="font-size: 16px; line-height: 1.6;">{{professional_summary}}</p>
  </div>
  
  <div style="margin-bottom: 40px;">
    <div class="section-title">EXPERIENCE</div>
    {{experience_list}}
  </div>
  
  <div style="display: flex; gap: 40px;">
    <div style="flex: 1;">
      <div class="section-title">EDUCATION</div>
      {{education_list}}
    </div>
    <div style="flex: 1;">
      <div class="section-title">SKILLS</div>
      {{skills_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'senior-4',
    category: ResumeCategory.SENIOR,
    name: 'Navy Gold',
    description: 'Premium navy background with gold text accents.',
    thumbnailColor: '#172554',
    layoutStyle: 'Header Bar',
    designKeywords: ['Navy', 'Gold', 'Premium'],
    typographyStyle: 'Serif Mix',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Georgia', serif; margin: 0; padding: 0; color: #333; }
  .header { background: #172554; color: #fff; padding: 50px; text-align: center; }
  .name { font-size: 36px; font-family: 'Arial', sans-serif; font-weight: bold; letter-spacing: 2px; color: #fcd34d; }
  .role { font-size: 16px; font-style: italic; color: #bfdbfe; margin-top: 10px; }
  .contact { color: #93c5fd; font-size: 13px; margin-top: 15px; font-family: 'Arial', sans-serif; }
  .container { padding: 50px; max-width: 900px; margin: 0 auto; }
  h2 { font-family: 'Arial', sans-serif; color: #172554; font-size: 16px; text-transform: uppercase; border-bottom: 1px solid #fcd34d; padding-bottom: 5px; margin-bottom: 25px; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-weight: bold; font-size: 18px; color: #172554; }
  .job-meta { font-family: 'Arial', sans-serif; font-size: 13px; color: #666; margin-bottom: 10px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div class="contact">{{email}} &bull; {{phone}} &bull; {{location}}</div>
  </div>
  <div class="container">
    <h2>Professional Profile</h2>
    <p>{{professional_summary}}</p>
    
    <h2>Career History</h2>
    {{experience_list}}
    
    <h2>Education & Skills</h2>
    {{education_list}}
    <div style="margin-top: 20px;">{{skills_list}}</div>
  </div>
</body>
</html>`
  },
  {
    id: 'senior-5',
    category: ResumeCategory.SENIOR,
    name: 'Left Margin',
    description: 'Distinct left margin for dates creating a clean timeline effect.',
    thumbnailColor: '#57534e',
    layoutStyle: 'Offset',
    designKeywords: ['Offset', 'Clean', 'Modern'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Helvetica', sans-serif; padding: 50px; color: #444; max-width: 900px; margin: 0 auto; }
  header { margin-bottom: 60px; border-bottom: 1px solid #ddd; padding-bottom: 20px; }
  .name { font-size: 48px; font-weight: 900; color: #292524; line-height: 0.9; margin-bottom: 10px; }
  .info { font-size: 14px; color: #78716c; }
  .section { display: flex; margin-bottom: 40px; }
  .section-name { width: 150px; font-weight: bold; font-size: 14px; color: #a8a29e; text-transform: uppercase; flex-shrink: 0; }
  .content { flex-grow: 1; }
  .job-entry { margin-bottom: 30px; }
  .job-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
  .job-title { font-weight: bold; font-size: 18px; color: #292524; }
  .job-date { font-size: 14px; color: #a8a29e; }
  ul { padding-left: 20px; margin: 0; }
</style>
</head>
<body>
  <header>
    <div class="name">{{full_name}}</div>
    <div class="info">{{current_role}}</div>
    <div class="info">{{email}} / {{location}}</div>
  </header>
  
  <div class="section">
    <div class="section-name">About</div>
    <div class="content">{{professional_summary}}</div>
  </div>
  
  <div class="section">
    <div class="section-name">Experience</div>
    <div class="content">{{experience_list}}</div>
  </div>
  
  <div class="section">
    <div class="section-name">Education</div>
    <div class="content">{{education_list}}</div>
  </div>

  <div class="section">
    <div class="section-name">Expertise</div>
    <div class="content">{{skills_list}}</div>
  </div>
</body>
</html>`
  },
  {
    id: 'senior-6',
    category: ResumeCategory.SENIOR,
    name: 'Prestige',
    description: 'High-end aesthetic with centered headers and wide margins.',
    thumbnailColor: '#581c87',
    layoutStyle: 'Centered',
    designKeywords: ['Prestige', 'Centered', 'Elegant'],
    typographyStyle: 'Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Palatino Linotype', 'Book Antiqua', Palatino, serif; padding: 60px; color: #1a1a1a; max-width: 800px; margin: 0 auto; }
  .header { text-align: center; margin-bottom: 50px; }
  .name { font-size: 34px; letter-spacing: 1px; border-bottom: 1px solid #1a1a1a; display: inline-block; padding-bottom: 10px; margin-bottom: 15px; }
  .role { font-size: 14px; text-transform: uppercase; letter-spacing: 2px; color: #666; }
  h2 { font-size: 16px; text-align: center; text-transform: uppercase; letter-spacing: 2px; margin: 40px 0 20px 0; color: #581c87; }
  .job-entry { margin-bottom: 30px; }
  .job-header { text-align: center; margin-bottom: 10px; }
  .job-title { font-weight: bold; font-size: 18px; font-style: italic; }
  .job-meta { font-size: 14px; color: #666; }
  p, li { font-size: 15px; line-height: 1.6; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div><span class="role">{{current_role}}</span></div>
    <div style="margin-top: 10px; font-size: 13px; font-family: Arial;">{{email}} &bull; {{phone}} &bull; {{location}}</div>
  </div>
  
  <h2>Profile</h2>
  <p style="text-align: center;">{{professional_summary}}</p>
  
  <h2>Professional Experience</h2>
  {{experience_list}}
  
  <h2>Education & Credentials</h2>
  {{education_list}}
  <div style="text-align: center; margin-top: 20px;">{{skills_list}}</div>
</body>
</html>`
  },

  // --------------------------------------------------------------------------
  // 4. MANAGER / LEADERSHIP (Executive, Polished, Strategic)
  // --------------------------------------------------------------------------
  {
    id: 'lead-1',
    category: ResumeCategory.LEADERSHIP,
    name: 'Director Slate',
    description: 'Dark slate sidebar for a commanding presence.',
    thumbnailColor: '#334155',
    layoutStyle: 'Left Sidebar',
    designKeywords: ['Slate', 'Commanding', 'Sidebar'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Arial', sans-serif; margin: 0; padding: 0; display: flex; min-height: 100vh; }
  .sidebar { width: 280px; background: #334155; color: white; padding: 40px 20px; flex-shrink: 0; }
  .main { flex-grow: 1; padding: 50px; background: white; }
  .name-block { margin-bottom: 40px; }
  .name { font-size: 28px; font-weight: bold; line-height: 1.1; color: #fff; }
  .role { color: #94a3b8; margin-top: 5px; font-size: 14px; }
  .sb-head { color: #cbd5e1; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; margin-top: 30px; border-bottom: 1px solid #475569; padding-bottom: 5px; }
  .sb-content { font-size: 13px; color: #e2e8f0; line-height: 1.6; }
  .main-head { font-size: 22px; color: #334155; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 25px; font-weight: 300; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-size: 18px; font-weight: bold; color: #0f172a; }
  .job-meta { font-size: 14px; color: #64748b; margin-bottom: 10px; }
</style>
</head>
<body>
  <div class="sidebar">
    <div class="name-block">
      <div class="name">{{full_name}}</div>
      <div class="role">{{current_role}}</div>
    </div>
    <div class="sb-head">Contact</div>
    <div class="sb-content">
      {{email}}<br>{{phone}}<br>{{location}}<br>{{linkedin_url}}
    </div>
    <div class="sb-head">Education</div>
    <div class="sb-content">{{education_list}}</div>
    <div class="sb-head">Expertise</div>
    <div class="sb-content">{{skills_list}}</div>
  </div>
  <div class="main">
    <div class="main-head">Executive Profile</div>
    <p>{{professional_summary}}</p>
    
    <div class="main-head" style="margin-top: 40px;">Professional Leadership</div>
    {{experience_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'lead-2',
    category: ResumeCategory.LEADERSHIP,
    name: 'VP Classic',
    description: 'A two-column layout with classic corporate typography.',
    thumbnailColor: '#27272a',
    layoutStyle: 'Two Column',
    designKeywords: ['Classic', 'VP', 'Corporate'],
    typographyStyle: 'Serif/Sans Mix',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Georgia', serif; margin: 0; padding: 40px; color: #222; }
  .header { border-bottom: 4px double #ccc; padding-bottom: 20px; margin-bottom: 30px; }
  .name { font-family: 'Arial', sans-serif; font-size: 38px; font-weight: bold; color: #111; }
  .contact { font-family: 'Arial', sans-serif; font-size: 13px; color: #666; margin-top: 5px; }
  .row { display: flex; gap: 40px; }
  .col-main { width: 66%; }
  .col-side { width: 33%; }
  h2 { font-family: 'Arial', sans-serif; font-size: 15px; font-weight: bold; text-transform: uppercase; border-top: 1px solid #000; padding-top: 10px; margin-top: 30px; margin-bottom: 15px; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: bold; font-size: 16px; }
  .job-date { font-size: 14px; color: #555; font-style: italic; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="contact">{{current_role}} | {{email}} | {{location}}</div>
  </div>
  <div class="row">
    <div class="col-main">
      <h2>Professional Experience</h2>
      {{experience_list}}
    </div>
    <div class="col-side">
      <h2>Summary</h2>
      <p style="font-size: 14px;">{{professional_summary}}</p>
      
      <h2>Education</h2>
      {{education_list}}
      
      <h2>Skills</h2>
      {{skills_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'lead-3',
    category: ResumeCategory.LEADERSHIP,
    name: 'Boardroom Box',
    description: 'Section headers are boxed for a rigid, organized look.',
    thumbnailColor: '#0f172a',
    layoutStyle: 'Boxed Headers',
    designKeywords: ['Boxed', 'Rigid', 'Organized'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Verdana', sans-serif; padding: 40px; color: #333; font-size: 13px; }
  .header { margin-bottom: 40px; }
  .name { font-size: 32px; color: #0f172a; text-transform: uppercase; font-weight: normal; letter-spacing: 1px; }
  .role { color: #64748b; font-weight: bold; }
  .section-box { background: #0f172a; color: white; padding: 5px 15px; font-weight: bold; text-transform: uppercase; margin-bottom: 15px; display: inline-block; width: 100%; box-sizing: border-box; }
  .content { margin-bottom: 30px; padding-left: 10px; }
  .job-entry { margin-bottom: 20px; }
  .job-header { display: flex; justify-content: space-between; border-bottom: 1px dotted #ccc; margin-bottom: 5px; padding-bottom: 2px; }
  .job-title { font-weight: bold; color: #0f172a; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div style="margin-top: 10px; font-size: 11px;">{{email}} &bull; {{phone}} &bull; {{location}}</div>
  </div>
  
  <div class="section-box">Executive Summary</div>
  <div class="content">{{professional_summary}}</div>
  
  <div class="section-box">Professional Experience</div>
  <div class="content">{{experience_list}}</div>
  
  <div class="section-box">Education & Skills</div>
  <div class="content">
    {{education_list}}
    <div style="margin-top: 10px;">{{skills_list}}</div>
  </div>
</body>
</html>`
  },
  {
    id: 'lead-4',
    category: ResumeCategory.LEADERSHIP,
    name: 'Global Lead',
    description: 'Modern Helvetica layout with tight kerning for a global look.',
    thumbnailColor: '#ef4444',
    layoutStyle: 'Single Column',
    designKeywords: ['Global', 'Clean', 'Red Accent'],
    typographyStyle: 'Helvetica',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 50px; color: #111; }
  .name { font-size: 48px; font-weight: 700; letter-spacing: -1px; margin-bottom: 20px; }
  .accent-bar { height: 6px; background: #ef4444; width: 60px; margin-bottom: 30px; }
  .contact { font-size: 14px; color: #666; margin-bottom: 50px; }
  h2 { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #ef4444; margin-bottom: 20px; }
  .section { margin-bottom: 50px; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-size: 20px; font-weight: 600; }
  .job-meta { font-size: 14px; color: #888; margin-top: 2px; }
  p { max-width: 700px; }
</style>
</head>
<body>
  <div class="name">{{full_name}}</div>
  <div class="accent-bar"></div>
  <div class="contact">{{current_role}} <br> {{email}} / {{location}}</div>
  
  <div class="section">
    <h2>Profile</h2>
    <p>{{professional_summary}}</p>
  </div>
  
  <div class="section">
    <h2>Experience</h2>
    {{experience_list}}
  </div>
  
  <div class="section">
    <h2>Credentials</h2>
    {{education_list}}
    <div style="margin-top: 20px;">{{skills_list}}</div>
  </div>
</body>
</html>`
  },
  {
    id: 'lead-5',
    category: ResumeCategory.LEADERSHIP,
    name: 'Visionary',
    description: 'Features a dark header and footer band.',
    thumbnailColor: '#1c1917',
    layoutStyle: 'Banded',
    designKeywords: ['Banded', 'Strong', 'Visionary'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Trebuchet MS', sans-serif; margin: 0; padding: 0; color: #444; }
  .band { background: #1c1917; color: white; padding: 40px; text-align: center; }
  .name { font-size: 32px; letter-spacing: 2px; text-transform: uppercase; }
  .contact { font-size: 12px; color: #a8a29e; margin-top: 10px; }
  .container { padding: 50px; max-width: 800px; margin: 0 auto; }
  .section-title { text-align: center; font-size: 16px; font-weight: bold; text-transform: uppercase; margin: 30px 0 20px 0; color: #ea580c; }
  .job-entry { border-bottom: 1px solid #eee; padding-bottom: 20px; margin-bottom: 20px; }
  .job-title { font-size: 18px; color: #1c1917; }
</style>
</head>
<body>
  <div class="band">
    <div class="name">{{full_name}}</div>
    <div class="contact">{{current_role}} | {{email}} | {{location}}</div>
  </div>
  <div class="container">
    <div class="section-title">Executive Summary</div>
    <p style="text-align: center;">{{professional_summary}}</p>
    
    <div class="section-title">Experience</div>
    {{experience_list}}
    
    <div class="section-title">Education & Skills</div>
    {{education_list}}
    <div style="text-align: center; margin-top: 10px;">{{skills_list}}</div>
  </div>
  <div class="band" style="padding: 20px; font-size: 12px;">
    {{linkedin_url}}
  </div>
</body>
</html>`
  },
  {
    id: 'lead-6',
    category: ResumeCategory.LEADERSHIP,
    name: 'Minimal Exec',
    description: 'Ultra-clean layout utilizing whitespace as a primary element.',
    thumbnailColor: '#d1d5db',
    layoutStyle: 'Minimal',
    designKeywords: ['Whitespace', 'Minimal', 'Clean'],
    typographyStyle: 'Light Sans',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Segoe UI', sans-serif; padding: 60px; color: #333; font-weight: 300; }
  .name { font-size: 36px; font-weight: 300; color: #000; margin-bottom: 10px; }
  .role { font-size: 16px; color: #888; margin-bottom: 60px; text-transform: uppercase; letter-spacing: 1px; }
  .grid { display: grid; grid-template-columns: 150px 1fr; gap: 40px; margin-bottom: 40px; }
  .label { font-weight: 600; font-size: 12px; text-transform: uppercase; color: #000; text-align: right; padding-top: 5px; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-weight: 600; color: #000; font-size: 16px; }
  .job-meta { font-size: 13px; color: #888; margin-bottom: 5px; }
  .contact-info { position: fixed; bottom: 60px; left: 60px; font-size: 12px; color: #999; }
</style>
</head>
<body>
  <div class="name">{{full_name}}</div>
  <div class="role">{{current_role}}</div>
  
  <div class="grid">
    <div class="label">Profile</div>
    <div>{{professional_summary}}</div>
  </div>
  
  <div class="grid">
    <div class="label">Experience</div>
    <div>{{experience_list}}</div>
  </div>
  
  <div class="grid">
    <div class="label">Education</div>
    <div>{{education_list}}</div>
  </div>
  
  <div class="grid">
    <div class="label">Skills</div>
    <div>{{skills_list}}</div>
  </div>
  
  <div class="contact-info">
    {{email}} | {{phone}} | {{location}} | {{linkedin_url}}
  </div>
</body>
</html>`
  },

  // --------------------------------------------------------------------------
  // 5. TECHNICAL / DEVELOPER (Code-inspired, Monospace, Grid)
  // --------------------------------------------------------------------------
  {
    id: 'tech-1',
    category: ResumeCategory.TECHNICAL,
    name: 'Dev Console',
    description: 'Dark header with monospace fonts evoking a terminal feel.',
    thumbnailColor: '#1e293b',
    layoutStyle: 'Console',
    designKeywords: ['Terminal', 'Dark', 'Code'],
    typographyStyle: 'Monospace',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Courier New', Courier, monospace; margin: 0; padding: 0; color: #333; }
  .header { background: #1e293b; color: #4ade80; padding: 40px; }
  .name { font-size: 28px; font-weight: bold; }
  .prompt { color: #aaa; margin-right: 10px; }
  .section { padding: 30px 40px; border-bottom: 1px dashed #ccc; }
  .section-title { font-weight: bold; background: #eee; display: inline-block; padding: 2px 8px; margin-bottom: 15px; }
  .job-entry { margin-bottom: 20px; }
  .job-title { font-weight: bold; color: #000; }
  .job-date { font-size: 12px; color: #666; }
</style>
</head>
<body>
  <div class="header">
    <div style="margin-bottom: 10px;"><span class="prompt">$</span>whoami</div>
    <div class="name">{{full_name}}</div>
    <div style="color: #fff; margin-top: 5px;">{{current_role}}</div>
    <div style="margin-top: 20px; font-size: 12px; color: #94a3b8;">
      {{email}} | {{linkedin_url}} | {{location}}
    </div>
  </div>
  
  <div class="section">
    <div class="section-title">README.md</div>
    <p>{{professional_summary}}</p>
  </div>
  
  <div class="section">
    <div class="section-title">git log --experience</div>
    {{experience_list}}
  </div>
  
  <div class="section">
    <div class="section-title">./skills</div>
    {{skills_list}}
  </div>
  
  <div class="section">
    <div class="section-title">./education</div>
    {{education_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'tech-2',
    category: ResumeCategory.TECHNICAL,
    name: 'Stack Simple',
    description: 'Clean layout emphasizing tech stack with badge styles.',
    thumbnailColor: '#6366f1',
    layoutStyle: 'Single Column',
    designKeywords: ['Badges', 'Stack', 'Clean'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px; color: #333; }
  .name { font-size: 36px; font-weight: 800; color: #4f46e5; }
  .header { margin-bottom: 30px; border-bottom: 2px solid #e0e7ff; padding-bottom: 20px; }
  .section-head { font-size: 18px; font-weight: 700; color: #4f46e5; margin-bottom: 15px; margin-top: 30px; }
  .skill-item { background: #e0e7ff; color: #4338ca; padding: 4px 8px; border-radius: 4px; font-family: monospace; font-size: 13px; display: inline-block; margin: 2px; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: 600; font-size: 16px; }
  .job-meta { font-family: monospace; font-size: 12px; color: #666; background: #f3f4f6; display: inline-block; padding: 2px 5px; border-radius: 4px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div>{{current_role}}</div>
    <div style="font-size: 14px; color: #666; margin-top: 5px;">{{email}} &bull; {{location}} &bull; {{linkedin_url}}</div>
  </div>
  
  <div class="section-head">SKILLS & STACK</div>
  <div>{{skills_list}}</div>
  
  <div class="section-head">EXPERIENCE</div>
  {{experience_list}}
  
  <div class="section-head">EDUCATION</div>
  {{education_list}}
</body>
</html>`
  },
  {
    id: 'tech-3',
    category: ResumeCategory.TECHNICAL,
    name: 'Docs Theme',
    description: 'Inspired by technical documentation sidebars.',
    thumbnailColor: '#0ea5e9',
    layoutStyle: 'Left Nav',
    designKeywords: ['Documentation', 'Sidebar', 'Blue'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Segoe UI', sans-serif; margin: 0; padding: 0; display: flex; color: #333; }
  .nav { width: 220px; background: #f8fafc; border-right: 1px solid #e2e8f0; padding: 30px; height: 100vh; position: fixed; left: 0; top: 0; overflow-y: auto; }
  .content { margin-left: 280px; padding: 40px; max-width: 700px; }
  .nav-item { font-size: 14px; color: #64748b; margin-bottom: 10px; display: block; }
  .nav-header { font-weight: bold; color: #0ea5e9; margin-bottom: 15px; text-transform: uppercase; font-size: 12px; margin-top: 20px; }
  .name { font-size: 24px; font-weight: bold; color: #0f172a; margin-bottom: 5px; }
  h2 { font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; margin-top: 0; color: #0f172a; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-weight: 600; font-size: 16px; }
  code { background: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace; font-size: 13px; color: #0f172a; }
</style>
</head>
<body>
  <div class="nav">
    <div class="name">{{full_name}}</div>
    <div style="font-size: 13px; margin-bottom: 20px;">{{current_role}}</div>
    
    <div class="nav-header">Contact</div>
    <span class="nav-item">{{email}}</span>
    <span class="nav-item">{{phone}}</span>
    <span class="nav-item">{{location}}</span>
    
    <div class="nav-header">Skills</div>
    {{skills_list}}
  </div>
  <div class="content">
    <h2>Summary</h2>
    <p>{{professional_summary}}</p>
    
    <h2 style="margin-top: 40px;">Experience</h2>
    {{experience_list}}
    
    <h2 style="margin-top: 40px;">Education</h2>
    {{education_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'tech-4',
    category: ResumeCategory.TECHNICAL,
    name: 'Grid System',
    description: 'Structured grid layout for organized information.',
    thumbnailColor: '#64748b',
    layoutStyle: 'Grid',
    designKeywords: ['Grid', 'Structured', 'Gray'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Inter', sans-serif; padding: 40px; background: #fff; color: #222; }
  .header { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; padding-bottom: 20px; border-bottom: 2px solid #000; margin-bottom: 30px; }
  .name { font-size: 32px; font-weight: 800; text-transform: uppercase; letter-spacing: -1px; }
  .role { font-size: 14px; font-weight: 600; color: #555; }
  .main-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 40px; }
  .col-left { border-right: 1px solid #eee; padding-right: 20px; }
  h3 { font-size: 14px; font-weight: 800; text-transform: uppercase; margin-bottom: 15px; }
  .job-entry { margin-bottom: 20px; }
  .job-title { font-weight: 700; }
  .job-date { font-size: 12px; color: #666; margin-bottom: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="name">{{full_name}}</div>
      <div class="role">{{current_role}}</div>
    </div>
    <div style="text-align: right; font-size: 13px;">
      {{email}}<br>{{phone}}<br>{{location}}
    </div>
  </div>
  
  <div class="main-grid">
    <div class="col-left">
      <h3>Skills</h3>
      {{skills_list}}
      
      <h3 style="margin-top: 40px;">Education</h3>
      {{education_list}}
      
      <h3 style="margin-top: 40px;">Summary</h3>
      <p style="font-size: 13px;">{{professional_summary}}</p>
    </div>
    <div class="col-right">
      <h3>Work Experience</h3>
      {{experience_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'tech-5',
    category: ResumeCategory.TECHNICAL,
    name: 'Code Blocks',
    description: 'Job entries styled as distinct code blocks.',
    thumbnailColor: '#f1f5f9',
    layoutStyle: 'Cards',
    designKeywords: ['Blocks', 'Cards', 'Clean'],
    typographyStyle: 'Monospace Headers',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Fira Code', 'Courier New', monospace; padding: 40px; color: #333; background: #fff; }
  .header { text-align: center; margin-bottom: 40px; }
  .name { font-size: 28px; font-weight: bold; background: #e2e8f0; display: inline-block; padding: 5px 15px; border-radius: 4px; }
  .info { font-size: 12px; margin-top: 10px; color: #64748b; }
  .section-label { color: #94a3b8; font-size: 12px; margin-bottom: 10px; text-transform: uppercase; }
  .job-entry { background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px; margin-bottom: 20px; font-family: 'Arial', sans-serif; }
  .job-title { font-family: 'Fira Code', monospace; font-weight: bold; color: #2563eb; font-size: 15px; }
  .job-meta { font-size: 12px; color: #64748b; margin-bottom: 10px; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="info">{{current_role}} // {{email}} // {{location}}</div>
  </div>
  
  <div class="section-label">/* Professional Summary */</div>
  <div style="background: #fff; border-left: 3px solid #cbd5e1; padding-left: 15px; margin-bottom: 30px; font-family: 'Arial', sans-serif;">
    {{professional_summary}}
  </div>
  
  <div class="section-label">/* Experience */</div>
  {{experience_list}}
  
  <div class="section-label">/* Skills & Education */</div>
  <div style="font-family: 'Arial', sans-serif;">{{skills_list}} <br><br> {{education_list}}</div>
</body>
</html>`
  },
  {
    id: 'tech-6',
    category: ResumeCategory.TECHNICAL,
    name: 'Cyber Green',
    description: 'High contrast black and neon green for a hacker aesthetic.',
    thumbnailColor: '#000000',
    layoutStyle: 'Dark Mode',
    designKeywords: ['Dark', 'Neon', 'Hacker'],
    typographyStyle: 'Monospace',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Courier New', monospace; background: #fff; color: #000; padding: 30px; border: 5px solid #000; }
  .header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
  .name { font-size: 32px; font-weight: bold; text-transform: uppercase; letter-spacing: -2px; }
  .role { background: #000; color: #fff; padding: 2px 8px; font-size: 14px; }
  h2 { font-size: 18px; text-transform: uppercase; border-bottom: 1px solid #000; margin-bottom: 20px; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: bold; }
  .job-date { font-size: 12px; }
  ul { padding-left: 15px; }
  .contact { font-size: 12px; margin-top: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="name">{{full_name}}</div>
      <div class="contact">{{email}} | {{location}}</div>
    </div>
    <div class="role">{{current_role}}</div>
  </div>
  
  <h2>:: System.Profile</h2>
  <p>{{professional_summary}}</p>
  
  <h2>:: System.Experience</h2>
  {{experience_list}}
  
  <h2>:: System.Skills</h2>
  {{skills_list}}
  
  <h2>:: System.Education</h2>
  {{education_list}}
</body>
</html>`
  },

  // --------------------------------------------------------------------------
  // 6. CREATIVE / PORTFOLIO (Asymmetric, Bold, Artistic)
  // --------------------------------------------------------------------------
  {
    id: 'creative-1',
    category: ResumeCategory.CREATIVE,
    name: 'Pop Pink',
    description: 'Bold pink header with large typography.',
    thumbnailColor: '#db2777',
    layoutStyle: 'Header Block',
    designKeywords: ['Pink', 'Bold', 'Pop'],
    typographyStyle: 'Bold Sans',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Arial', sans-serif; margin: 0; padding: 0; color: #222; }
  .header { background: #db2777; color: white; padding: 60px 40px; }
  .name { font-size: 50px; font-weight: 900; line-height: 0.9; }
  .role { font-size: 20px; font-weight: bold; margin-top: 10px; opacity: 0.9; }
  .container { padding: 40px; }
  .section-title { color: #db2777; font-size: 24px; font-weight: 900; margin-bottom: 20px; text-transform: lowercase; }
  .job-entry { margin-bottom: 30px; border-left: 4px solid #fce7f3; padding-left: 20px; }
  .job-title { font-size: 18px; font-weight: bold; }
  .job-meta { font-size: 14px; color: #888; margin-bottom: 10px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div style="margin-top: 20px; font-size: 14px;">{{email}} &bull; {{location}}</div>
  </div>
  <div class="container">
    <div class="section-title">about me</div>
    <p>{{professional_summary}}</p>
    
    <div class="section-title">work</div>
    {{experience_list}}
    
    <div class="section-title">skills & ed</div>
    {{skills_list}}
    <br>
    {{education_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'creative-2',
    category: ResumeCategory.CREATIVE,
    name: 'Swiss Grid',
    description: 'Inspired by Swiss design with strong grid alignment.',
    thumbnailColor: '#ef4444',
    layoutStyle: 'Grid',
    designKeywords: ['Swiss', 'Grid', 'Typography'],
    typographyStyle: 'Helvetica',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 40px; color: #000; }
  .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 30px; border-top: 4px solid #000; padding-top: 30px; }
  .name { font-size: 40px; font-weight: bold; grid-column: span 2; line-height: 1; }
  .contact { font-size: 14px; line-height: 1.4; text-align: right; }
  .label { font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 10px; border-top: 1px solid #000; padding-top: 5px; }
  .content { font-size: 14px; }
  .large-text { font-size: 18px; line-height: 1.4; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: bold; }
</style>
</head>
<body>
  <div class="grid">
    <div class="name">{{full_name}}<br><span style="color:#ef4444; font-size: 20px;">{{current_role}}</span></div>
    <div class="contact">{{email}}<br>{{phone}}<br>{{location}}<br>{{linkedin_url}}</div>
  </div>
  
  <div class="grid" style="margin-top: 50px;">
    <div>
      <div class="label">Profile</div>
    </div>
    <div style="grid-column: span 2;">
      <p class="large-text">{{professional_summary}}</p>
    </div>
  </div>
  
  <div class="grid" style="margin-top: 30px;">
    <div>
      <div class="label">Experience</div>
    </div>
    <div style="grid-column: span 2;">
      {{experience_list}}
    </div>
  </div>
  
  <div class="grid" style="margin-top: 30px;">
    <div>
      <div class="label">Skills & Edu</div>
    </div>
    <div style="grid-column: span 2;">
      {{skills_list}}
      <br><br>
      {{education_list}}
    </div>
  </div>
</body>
</html>`
  },
  {
    id: 'creative-3',
    category: ResumeCategory.CREATIVE,
    name: 'Split Yellow',
    description: 'High contrast yellow split layout.',
    thumbnailColor: '#facc15',
    layoutStyle: 'Split',
    designKeywords: ['Yellow', 'Contrast', 'Bold'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Arial', sans-serif; margin: 0; padding: 0; display: flex; min-height: 100vh; }
  .left { width: 40%; background: #facc15; padding: 50px; color: #000; }
  .right { width: 60%; padding: 50px; background: #fff; }
  .name { font-size: 42px; font-weight: 900; line-height: 1; margin-bottom: 20px; }
  .role { font-size: 20px; font-weight: bold; margin-bottom: 40px; border-bottom: 3px solid #000; display: inline-block; padding-bottom: 5px; }
  .left-section { margin-bottom: 30px; }
  .head { font-weight: 900; font-size: 16px; text-transform: uppercase; margin-bottom: 10px; }
  .job-entry { margin-bottom: 30px; }
  .job-title { font-weight: bold; font-size: 20px; }
</style>
</head>
<body>
  <div class="left">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    
    <div class="left-section">
      <div class="head">Contact</div>
      {{email}}<br>{{phone}}<br>{{location}}
    </div>
    
    <div class="left-section">
      <div class="head">Education</div>
      {{education_list}}
    </div>
    
    <div class="left-section">
      <div class="head">Expertise</div>
      {{skills_list}}
    </div>
  </div>
  <div class="right">
    <div class="head">Profile</div>
    <p style="font-size: 18px; margin-bottom: 50px;">{{professional_summary}}</p>
    
    <div class="head">Experience</div>
    {{experience_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'creative-4',
    category: ResumeCategory.CREATIVE,
    name: 'Asymmetric',
    description: 'Off-center layout with a heavy left visual weight.',
    thumbnailColor: '#000000',
    layoutStyle: 'Asymmetric',
    designKeywords: ['Modern', 'Asymmetric', 'Art'],
    typographyStyle: 'Serif Display',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Georgia', serif; padding: 50px; color: #333; max-width: 900px; margin: 0 auto; }
  .header { display: flex; align-items: flex-end; margin-bottom: 50px; }
  .name-box { background: #000; color: #fff; padding: 40px; width: 300px; flex-shrink: 0; }
  .name { font-size: 32px; line-height: 1.1; font-weight: normal; }
  .info-box { padding-left: 40px; padding-bottom: 10px; }
  .role { font-size: 18px; font-style: italic; color: #666; margin-bottom: 10px; }
  h2 { font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px; border-bottom: 1px solid #000; padding-bottom: 10px; margin: 40px 0 20px 0; }
  .job-entry { margin-bottom: 30px; display: flex; }
  .job-left { width: 120px; font-size: 13px; color: #888; padding-top: 4px; flex-shrink: 0; }
  .job-right { flex-grow: 1; }
  .job-title { font-weight: bold; font-size: 16px; margin-bottom: 5px; }
</style>
</head>
<body>
  <div class="header">
    <div class="name-box">
      <div class="name">{{full_name}}</div>
    </div>
    <div class="info-box">
      <div class="role">{{current_role}}</div>
      <div style="font-family: Arial; font-size: 13px;">{{email}} / {{location}}</div>
    </div>
  </div>
  
  <h2>About Me</h2>
  <p>{{professional_summary}}</p>
  
  <h2>Work Experience</h2>
  {{experience_list}}
  
  <h2>Skills & Ed</h2>
  <div style="display: flex;">
    <div style="flex: 1;">{{skills_list}}</div>
    <div style="flex: 1;">{{education_list}}</div>
  </div>
</body>
</html>`
  },
  {
    id: 'creative-5',
    category: ResumeCategory.CREATIVE,
    name: 'Violet Soft',
    description: 'Soft violet background with a card-like float structure.',
    thumbnailColor: '#c084fc',
    layoutStyle: 'Floating Card',
    designKeywords: ['Violet', 'Soft', 'Card'],
    typographyStyle: 'Rounded',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Quicksand', 'Arial', sans-serif; background: #f3e8ff; padding: 40px; color: #444; }
  .card { background: white; padding: 50px; border-radius: 20px; box-shadow: 0 10px 25px rgba(147, 51, 234, 0.1); max-width: 800px; margin: 0 auto; }
  .name { font-size: 38px; color: #7e22ce; font-weight: bold; text-align: center; }
  .role { text-align: center; color: #a855f7; font-size: 18px; margin-bottom: 30px; }
  .section-title { color: #9333ea; font-size: 18px; font-weight: bold; margin-bottom: 15px; border-bottom: 2px solid #f3e8ff; padding-bottom: 5px; }
  .job-entry { margin-bottom: 25px; }
  .job-title { font-weight: bold; font-size: 16px; }
  .skill-item { background: #f3e8ff; color: #7e22ce; padding: 5px 10px; border-radius: 8px; font-size: 13px; margin-right: 5px; display: inline-block; margin-bottom: 5px; }
</style>
</head>
<body>
  <div class="card">
    <div class="name">{{full_name}}</div>
    <div class="role">{{current_role}}</div>
    <div style="text-align: center; margin-bottom: 40px; font-size: 14px;">{{email}} &bull; {{location}}</div>
    
    <div class="section-title">Profile</div>
    <p>{{professional_summary}}</p>
    
    <div class="section-title">Experience</div>
    {{experience_list}}
    
    <div class="section-title">Education</div>
    {{education_list}}
    
    <div class="section-title">Skills</div>
    {{skills_list}}
  </div>
</body>
</html>`
  },
  {
    id: 'creative-6',
    category: ResumeCategory.CREATIVE,
    name: 'Modern Dark',
    description: 'A sophisticated dark theme for digital creatives.',
    thumbnailColor: '#18181b',
    layoutStyle: 'Dark Theme',
    designKeywords: ['Dark', 'Digital', 'Sleek'],
    typographyStyle: 'Sans-Serif',
    htmlContent: `
<!DOCTYPE html>
<html>
<head>
<style>
  body { font-family: 'Inter', sans-serif; background: #18181b; color: #e4e4e7; padding: 50px; }
  .container { max-width: 800px; margin: 0 auto; }
  .header { margin-bottom: 50px; border-left: 4px solid #3b82f6; padding-left: 20px; }
  .name { font-size: 42px; font-weight: 700; color: #fff; line-height: 1; }
  .role { font-size: 18px; color: #94a3b8; margin-top: 10px; }
  .contact { font-size: 14px; color: #52525b; margin-top: 5px; }
  h3 { color: #3b82f6; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-top: 40px; }
  .job-entry { margin-bottom: 30px; border-bottom: 1px solid #27272a; padding-bottom: 20px; }
  .job-title { font-size: 18px; font-weight: 600; color: #fff; }
  .job-meta { font-size: 13px; color: #71717a; margin-bottom: 10px; }
  p { color: #d4d4d8; line-height: 1.6; }
  li { color: #d4d4d8; margin-bottom: 5px; }
</style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="name">{{full_name}}</div>
      <div class="role">{{current_role}}</div>
      <div class="contact">{{email}} | {{location}} | {{linkedin_url}}</div>
    </div>
    
    <h3>About</h3>
    <p>{{professional_summary}}</p>
    
    <h3>Experience</h3>
    {{experience_list}}
    
    <h3>Education & Skills</h3>
    {{education_list}}
    <div style="margin-top: 20px;">{{skills_list}}</div>
  </div>
</body>
</html>`
  }
];

export { TEMPLATES, CATEGORIES };