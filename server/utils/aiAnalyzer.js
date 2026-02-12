import fetch from "node-fetch";

export const analyzeWithGemini = async (resumeText, jobDescription) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: buildPrompt(resumeText, jobDescription),
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    const rawText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    const parsed = safeJsonParse(rawText);

    if (!parsed) {
      console.warn("Gemini returned non-JSON. Using fallback.");
      return buildFallback(resumeText, jobDescription);
    }

    return parsed;
  } catch (err) {
    console.error("Gemini Error:", err.message);
    return buildFallback(resumeText, jobDescription);
  }
};

// ✅ Prompt that strongly enforces JSON structure
const buildPrompt = (resumeText, jobDescription) => `
You are an ATS resume analyzer.

IMPORTANT RULES:
- Output MUST be valid JSON
- Do NOT include markdown
- Do NOT include explanations outside JSON
- Do NOT wrap JSON in backticks

Extract skills from BOTH texts and respond EXACTLY in this schema:

{
  "success": true,
  "analysis": {
    "resume_skills": [],
    "job_description_skills": [],
    "missing_skills": {
      "from_resume_for_job_description": [],
      "from_job_description_for_resume": []
    },
    "ats_optimized_bullet_point_improvements": [
      {
        "original_summary": "",
        "suggested_bullets": [],
        "reasoning": ""
      }
    ],
    "ats_optimization_tips": [],
    "compatibility_score": 0,
    "overall_assessment": ""
  }
}

Resume:
${resumeText}

Job Description:
${jobDescription}
`;

// ✅ Safe JSON parsing (critical in real apps)
const safeJsonParse = (text) => {
  try {
    if (!text) return null;

    // Remove accidental junk around JSON
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1) return null;

    const cleanJson = text.slice(firstBrace, lastBrace + 1);

    return JSON.parse(cleanJson);
  } catch {
    return null;
  }
};

// ✅ Deterministic fallback (never break UX)
const buildFallback = (resumeText, jobDescription) => {
  return {
    success: true,
    analysis: {
      resume_skills: ["Unable to parse via AI"],
      job_description_skills: ["Unable to parse via AI"],
      missing_skills: {
        from_resume_for_job_description: [
          "AI analysis unavailable – retry"
        ],
        from_job_description_for_resume: [],
      },
      ats_optimized_bullet_point_improvements: [
        {
          original_summary: "AI response unavailable",
          suggested_bullets: [
            "Ensure your resume includes measurable achievements.",
            "Align your skills with the job description keywords.",
            "Use strong action verbs and simple formatting."
          ],
          reasoning:
            "Fallback triggered because Gemini did not return valid JSON."
        }
      ],
      ats_optimization_tips: [
        "Tailor resume keywords to match the job description.",
        "Avoid complex formatting, tables, or graphics.",
        "Add a dedicated skills section."
      ],
      compatibility_score: 0,
      overall_assessment:
        "AI analysis temporarily unavailable. Please retry."
    }
  };
};
