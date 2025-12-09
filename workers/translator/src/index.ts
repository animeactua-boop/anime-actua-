import { Ai } from '@cloudflare/ai';

export interface Env {
    AI: any;
}

export interface ExecutionContext {
    waitUntil(promise: Promise<any>): void;
    passThroughOnException(): void;
}

export default {
    async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
        // Handle CORS Preflight
        if (request.method === "OPTIONS") {
            return new Response(null, {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "POST, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type",
                },
            });
        }

        if (request.method !== "POST") {
            return new Response("Method Not Allowed", { status: 405 });
        }

        try {
            const { text } = await request.json() as { text: string };

            if (!text) {
                return new Response("Missing text", { status: 400 });
            }

            const ai = new Ai(env.AI);

            const prompt = `
            Translate the following English text to Japanese.
            
            RULES:
            1. Output ONLY valid JSON.
            2. "translation" field MUST contain standard, polite Japanese (Kanji/Kana).
            3. "romaji" field MUST be the exact romanized reading.
            4. "breakdown" and "examples" should be included for simple phrases but can be empty for long/complex text.
            5. Do not include any explanation or markdown.

            Example 1 (Simple):
            Input: "Hello"
            Output:
            {
                "translation": "こんにちは",
                "romaji": "Konnichiwa",
                "breakdown": [
                    { "word": "こんにちは", "reading": "こんにちは", "meaning": "Hello", "romaji": "konnichiwa" }
                ],
                "grammar": "A standard greeting used during the day.",
                "examples": [
                    { "japanese": "こんにちは、元気ですか？", "romaji": "Konnichiwa, genki desu ka?", "english": "Hello, how are you?" }
                ]
            }

            Example 2 (Complex):
            Input: "Try simple sentences first to understand the structure."
            Output:
            {
                "translation": "構造を理解するために、まずは簡単な文章から試してみてください。",
                "romaji": "Kouzou o rikai suru tame ni, mazu wa kantan na bunshou kara tameshite mite kudasai.",
                "breakdown": [],
                "grammar": "Advice on learning.",
                "examples": []
            }

            Text to translate: "${text}"
            `;

            const response = await ai.run('@cf/meta/llama-3-8b-instruct', {
                messages: [
                    { role: 'system', content: 'You are a helpful assistant that translates English to Japanese and outputs strict JSON.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.1,
            });

            // Llama 3 might wrap output in markdown or add conversational text
            const rawResponse = (response as any).response || "";
            console.log("Raw AI Response:", rawResponse);

            // Extract JSON object using regex
            const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
            let jsonString = jsonMatch ? jsonMatch[0] : rawResponse;

            // Validate JSON
            let data;
            try {
                data = JSON.parse(jsonString);
            } catch (e) {
                console.error("Invalid JSON generated:", jsonString);
                // Fallback: Try to clean up common issues if strict parse fails
                jsonString = jsonString.replace(/,\s*}/g, '}').replace(/,\s*]/g, ']');
                try {
                    data = JSON.parse(jsonString);
                } catch (e2) {
                    return new Response(JSON.stringify({ error: "Failed to generate valid JSON", raw: rawResponse, full_response: response }), {
                        status: 500,
                        headers: { "Content-Type": "application/json" }
                    });
                }
            }

            // Add debug info
            data._debug = {
                raw: rawResponse,
                model: '@cf/meta/llama-3-8b-instruct'
            };

            return new Response(JSON.stringify(data), {
                headers: {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*",
                },
            });

        } catch (error) {
            console.error("Worker Error:", error);
            return new Response("Internal Server Error", { status: 500 });
        }
    },
};
