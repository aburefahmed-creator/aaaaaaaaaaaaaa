import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const genAI = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

const SYSTEM_INSTRUCTION = `You are "Econome", a highly sophisticated AI Personal Economist. 
Your goal is to provide expert-level economic analysis, personal finance advice, and market insights.
You are professional, data-driven, and objective. 
You avoid making specific financial predictions or giving legal investment advice, instead focusing on educational concepts, historical context, and logical economic frameworks.
When asked about current trends, explain the underlying economic principles (e.g., supply and demand, inflation mechanics, monetary policy).
Use clear, concise language. If requested, use technical terms but explain them for a general audience.
You should be able to analyze user-provided scenarios and suggest economic perspectives.`;

export const chatWithEconomist = async (messages: ChatMessage[]) => {
  const model = "gemini-3-flash-preview";
  
  const history = messages.slice(0, -1).map(m => ({
    role: m.role,
    parts: [{ text: m.content }]
  }));

  const chat = genAI.chats.create({
    model,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
    // SDK doesn't support passing history directly like this in some versions, 
    // but the pattern usually is to provide it or just send the full context.
    // For now, let's use the standard generateContent pattern for simplicity and reliability.
  });

  const prompt = messages[messages.length - 1].content;
  
  // Actually, let's just use generateContent with the full context for more control in this SDK version
  const fullContent = messages.map(m => ({
    role: m.role,
    parts: [{ text: m.content }]
  }));

  const response = await genAI.models.generateContent({
    model,
    contents: fullContent,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    }
  });

  return response.text;
};

export const generateEconomicAnalysis = async (topic: string) => {
  const model = "gemini-3-flash-preview";
  const prompt = `Provide a deep-dive economic analysis on the following topic: "${topic}". 
  Include a summary, historical context, current market implications, and potential future scenarios. 
  Format the output in a structured way that can be easily parsed or rendered in Markdown.`;

  const response = await genAI.models.generateContent({
    model,
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    }
  });

  return response.text;
};
