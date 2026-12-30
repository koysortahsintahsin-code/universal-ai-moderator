
import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST required" });
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const { message, products = [] } = req.body;

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions:
        "You are a polite shop customer support assistant. Answer using only the supplied product information. If a price or detail is missing, say the shop owner needs to confirm it.",
      input: JSON.stringify({ message, products })
    });

    return res.status(200).json({
      success: true,
      reply: response.output_text
    });
  } catch (error) {
    console.error("AI reply error:", error.message);
    return res.status(500).json({
      success: false,
      error: "AI reply could not be generated."
    });
  }
}
