import type { ProductCardData } from "../types";

// 1. Updated Model Name (2026 Stable)
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export async function generateProductDetails(
    productName: string,
    category: string
): Promise<ProductCardData> {
    const response = await fetch(`${GEMINI_URL}?key=${import.meta.env.VITE_GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: `Generate product details for: ${productName} in category: ${category}. 
                           Return JSON only with keys: title, description, tags.`
                }],
            }],
            // 2. Added generationConfig to force JSON output
            generationConfig: {
                response_mime_type: "application/json",
            }
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data?.error?.message || `API Error: ${response.status}`);
    }

    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) throw new Error("Empty AI response");

    try {
        return JSON.parse(content);
    } catch (err) {
        console.error("Parse Error. Raw content:", content);
        throw new Error("AI returned invalid JSON format");
    }
}