import { GoogleGenerativeAI } from '@google/generative-ai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY!;

if (!GEMINI_API_KEY) {
  console.warn('⚠️ GEMINI_API_KEY not set - AI features will be disabled');
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

export const geminiModel = genAI?.getGenerativeModel({ model: 'gemini-pro' });

// Prompt templates for StartupOps
export const PROMPTS = {
  taskSuggestions: (context: string) => `
    You are an AI assistant for StartupOps, a platform for early-stage founders.
    Based on the following startup context, suggest 5 actionable tasks with priorities.
    
    Context: ${context}
    
    Return a JSON array with this format:
    [
      {
        "title": "Task title",
        "description": "Brief description",
        "priority": "high" | "medium" | "low",
        "category": "product" | "marketing" | "sales" | "operations" | "hiring",
        "estimatedHours": number
      }
    ]
    
    Return ONLY the JSON array, no additional text.
  `,

  milestoneSuggestions: (stage: string, industry: string) => `
    You are a startup advisor for StartupOps.
    Suggest 4 key milestones for a ${stage} stage startup in the ${industry} industry.
    
    Return a JSON array with this format:
    [
      {
        "title": "Milestone title",
        "description": "What this milestone represents",
        "targetDate": "relative date like '2 weeks' or '1 month'",
        "keyResults": ["KR1", "KR2", "KR3"]
      }
    ]
    
    Return ONLY the JSON array, no additional text.
  `,

  pitchGenerator: (startupData: object) => `
    You are an expert pitch deck consultant for StartupOps.
    Generate a compelling investor pitch outline based on this startup data:
    
    ${JSON.stringify(startupData, null, 2)}
    
    Return a JSON object with this format:
    {
      "problem": "Clear problem statement (2-3 sentences)",
      "solution": "Your unique solution (2-3 sentences)",
      "marketSize": "TAM/SAM/SOM analysis",
      "businessModel": "How you make money",
      "traction": "Key metrics and achievements",
      "team": "Why your team is uniquely positioned",
      "ask": "Funding ask and use of funds",
      "timeline": "Key milestones for next 12-18 months"
    }
    
    Return ONLY the JSON object, no additional text.
  `,

  leadScoring: (leadData: object) => `
    You are a lead qualification expert for StartupOps.
    Score this lead on a scale of 0-100 and provide reasoning.
    
    Lead Data: ${JSON.stringify(leadData, null, 2)}
    
    Consider:
    - For investors: thesis fit, check size alignment, stage preference
    - For sales leads: company size, industry fit, engagement signals
    - For talent leads: skill match, experience level, cultural fit
    
    Return a JSON object:
    {
      "score": number (0-100),
      "reasoning": "Brief explanation",
      "strengths": ["strength1", "strength2"],
      "concerns": ["concern1", "concern2"],
      "nextAction": "Recommended next step"
    }
    
    Return ONLY the JSON object, no additional text.
  `,

  feedbackAnalysis: (feedbackList: string[]) => `
    Analyze this feedback and provide a validation score with insights.
    
    Feedback entries: ${JSON.stringify(feedbackList)}
    
    Return a JSON object:
    {
      "validationScore": number (0-100),
      "sentiment": "positive" | "neutral" | "negative" | "mixed",
      "keyThemes": ["theme1", "theme2", "theme3"],
      "strengths": ["What users love"],
      "improvements": ["Areas to improve"],
      "recommendation": "Strategic recommendation"
    }
    
    Return ONLY the JSON object, no additional text.
  `
};

export async function generateAIResponse(prompt: string): Promise<string | null> {
  if (!geminiModel) {
    console.warn('Gemini model not initialized');
    return null;
  }

  try {
    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return null;
  }
}

export async function getTaskSuggestions(context: string) {
  const response = await generateAIResponse(PROMPTS.taskSuggestions(context));
  if (!response) return null;
  try {
    return JSON.parse(response);
  } catch {
    return null;
  }
}

export async function getMilestoneSuggestions(stage: string, industry: string) {
  const response = await generateAIResponse(PROMPTS.milestoneSuggestions(stage, industry));
  if (!response) return null;
  try {
    return JSON.parse(response);
  } catch {
    return null;
  }
}

export async function generatePitch(startupData: object) {
  const response = await generateAIResponse(PROMPTS.pitchGenerator(startupData));
  if (!response) return null;
  try {
    return JSON.parse(response);
  } catch {
    return null;
  }
}

export async function scoreLeadWithAI(leadData: object) {
  const response = await generateAIResponse(PROMPTS.leadScoring(leadData));
  if (!response) return null;
  try {
    return JSON.parse(response);
  } catch {
    return null;
  }
}

export async function analyzeFeedback(feedbackList: string[]) {
  const response = await generateAIResponse(PROMPTS.feedbackAnalysis(feedbackList));
  if (!response) return null;
  try {
    return JSON.parse(response);
  } catch {
    return null;
  }
}

// Unified client for API routes
export const geminiClient = {
  generateTaskSuggestions: getTaskSuggestions,
  generatePitch: generatePitch,
  scoreLead: scoreLeadWithAI,
  analyzeFeedback: analyzeFeedback,
  getMilestoneSuggestions: getMilestoneSuggestions,
};
