import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

/**
 * Structured JSON çıxışı üçün prompt şablonu.
 * Gemini-yə YALNIZ JSON qaytarmasını tələb edirik ki, parse etmək asan olsun.
 */
const INTENT_ANALYSIS_PROMPT = `You are an intent classification system for an Instagram business DM automation agent.

Analyze the following customer message and respond with ONLY a JSON object (no markdown, no preamble) in this exact format:

{
  "intent": "order" | "question" | "complaint" | "spam",
  "confidence": 0.0-1.0,
  "extracted_data": {
    "product": "string or null",
    "quantity": "number or null",
    "customer_note": "string or null"
  },
  "suggested_reply": "a short, friendly reply in the same language as the customer message"
}

Customer message: "{{MESSAGE}}"`;

/**
 * DM mətnini Gemini ilə təhlil edir və strukturlaşdırılmış nəticə qaytarır.
 * @param {string} messageText - Instagram DM-in mətni
 * @returns {Promise<object>} - { intent, confidence, extracted_data, suggested_reply }
 */
export async function analyzeIntent(messageText) {
  if (!messageText || typeof messageText !== "string") {
    throw new Error("messageText boş ola bilməz");
  }

  const prompt = INTENT_ANALYSIS_PROMPT.replace("{{MESSAGE}}", messageText);

  try {
    const result = await model.generateContent(prompt);
    const rawText = result.response.text().trim();

    // Gemini bəzən ```json ... ``` kimi qaytara bilir - təmizləyirik
    const cleanedText = rawText.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(cleanedText);
    return parsed;
  } catch (error) {
    console.error("[geminiService] Gemini cavabını parse etmək alınmadı:", error.message);
    // Fallback - sistem çökməsin, default cavab qaytarsın
    return {
      intent: "question",
      confidence: 0,
      extracted_data: { product: null, quantity: null, customer_note: null },
      suggested_reply: "Salam! Mesajınızı aldıq, tezliklə cavab veriləcək.",
      error: "parse_failed",
    };
  }
}
