import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateProductInfo(imageUrl: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });
  const prompt =
    "Analyze this product image and generate: name, description, category, tags. Make description SEO-optimized.";
  const result = await model.generateContent([
    prompt,
    { inlineData: { data: imageUrl, mimeType: "image/jpeg" } },
  ]);
  // Parse response
  return {
    name: "...",
    description: "...",
    category: "...",
    tags: ["..."],
  };
}
