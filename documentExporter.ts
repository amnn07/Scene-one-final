/**
 * DOCUMENT EXPORTER UTILITY
 * Pure TypeScript (No React/JSX) implementation for high-fidelity document rendering.
 * Enforces strict layout discipline to prevent artificial white space and ensure content-driven flow.
 */

export interface ExportValidationResult {
  isValid: boolean;
  length: number;
  sectionCount: number;
  preview: string;
}

/**
 * Validates the generated HTML document.
 * Rule: Must contain significant text nodes and standard resume structures.
 */
export const validateDocument = (html: string): ExportValidationResult => {
  const length = html.length;
  const preview = html.substring(0, 300);
  
  // Basic semantic check
  const sectionCount = (html.match(/<section|<div class="section"|<div class="job-entry"|<h2/g) || []).length;
  
  // Extract pure text to verify content existence
  const textOnly = html.replace(/<[^>]*>/g, '').trim();
  
  return {
    isValid: length > 500 && textOnly.length > 100 && sectionCount > 0,
    length,
    sectionCount,
    preview
  };
};

/**
 * Generates a completely self-contained, print-ready HTML document.
 * Enforces A4 dimensions via @page and ensures vertical height is content-driven.
 */
export const generateStaticDocumentHtml = (rawBodyHtml: string): string => {
  // 1. Clean interactive and volatile attributes
  let bodyContent = rawBodyHtml
    .replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gim, "") // Remove all scripts
    .replace(/\s*contenteditable="[^"]*"/gi, "")           // Strip editor state
    .replace(/\s*spellcheck="[^"]*"/gi, "");

  // 2. Extract and sanitize styles
  const styles = Array.from(rawBodyHtml.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi))
    .map(match => match[1])
    .join('\n');

  // 3. Construct the Content-Driven A4 Shell
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Resume Export</title>
  <style>
    /* LAYOUT DISCIPLINE: @PAGE CONSTRAINTS */
    @page {
      size: A4;
      margin: 20mm; /* Industry standard professional margins */
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      background-color: #ffffff !important;
      color: #000000 !important;
      font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
      line-height: 1.45; /* Optimal professional readability */
      height: auto !important; /* Force content-driven height */
      min-height: 0 !important;
    }
    
    /* THE RESUME ROOT CONTAINER - NO FORCED HEIGHT */
    #resume-root {
      width: 100%; /* Spacing is handled by @page margins */
      margin: 0;
      padding: 0;
      background: #ffffff !important;
      position: relative;
      overflow: visible !important;
      height: auto !important;
      min-height: 0 !important;
    }

    /* ATS-SAFE SEMANTIC OVERRIDES & HIERARCHY */
    h1, h2, h3, h4, h5, h6 {
      margin-top: 0;
      margin-bottom: 12px;
      line-height: 1.2;
    }

    p, li {
      margin-top: 4px;
      margin-bottom: 8px;
    }

    /* PREVENT BLANK SPACE GAPS */
    .job-entry, .edu-entry, .section {
      display: block !important;
      page-break-inside: avoid !important;
      margin-bottom: 18px; /* Consistent rhythmic spacing */
      height: auto !important;
    }

    /* FORCED LAYOUT PARITY */
    ul { 
      list-style-type: disc; 
      margin-left: 20px; 
      margin-top: 5px; 
      margin-bottom: 10px;
    }
    
    /* TEMPLATE SPECIFIC STYLES - STRIP HEIGHT HACKS */
    ${styles.replace(/min-height:\s*[^;!]+(!important)?/gi, 'min-height: 0')}
    
    /* Ensure content within export root behaves correctly */
    #resume-root body { width: 100% !important; padding: 0 !important; margin: 0 !important; }
  </style>
</head>
<body>
  <div id="resume-root">
    ${bodyContent}
  </div>
</body>
</html>`.trim();
};
