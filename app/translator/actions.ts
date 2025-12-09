// Client-side translation logic for static export
import { staticTranslations } from '@/data/static-translations';

// Helper to chunk text into smaller pieces (approx 500 chars) to avoid API limits
function chunkText(text: string, maxLength: number = 450): string[] {
  const chunks: string[] = [];
  let currentChunk = '';

  // Split by sentence endings first to try and keep context
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];

  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > maxLength) {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = sentence;
    } else {
      currentChunk += sentence;
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim());

  // If a single sentence is still too long (rare but possible), hard split it
  return chunks.flatMap(c => {
    if (c.length <= maxLength) return [c];
    const subChunks = [];
    for (let i = 0; i < c.length; i += maxLength) {
      subChunks.push(c.slice(i, i + maxLength));
    }
    return subChunks;
  });
}

export async function translateText(text: string, targetLang: 'ja' | 'en' = 'ja') {
  if (!text) return null;

  const lowerText = text.toLowerCase().trim();

  // 1. Check static translations FIRST (Instant response)
  if (staticTranslations[lowerText]) {
    console.log("Using static fallback for:", text);
    if (targetLang === 'ja') {
      return { ...staticTranslations[lowerText], isFallback: true };
    }
  }

  // Check if text needs chunking
  if (text.length > 500) {
    console.log(`Text length ${text.length} exceeds limit, chunking...`);
    const chunks = chunkText(text);
    console.log(`Split into ${chunks.length} chunks`);

    try {
      // Process chunks in parallel
      const results = await Promise.all(chunks.map(chunk => translateSingleChunk(chunk, targetLang)));

      // Combine results
      const combinedTranslation = results.map(r => r.translation).join(' ');
      const combinedRomaji = results.map(r => r.romaji).join(' ');

      return {
        translation: combinedTranslation,
        romaji: combinedRomaji,
        breakdown: results.flatMap(r => r.breakdown || []),
        grammar: results[0]?.grammar || "Grammar notes available for shorter text.",
        examples: results[0]?.examples || []
      };
    } catch (e) {
      console.error("Chunk translation failed", e);
      throw e;
    }
  }

  return translateSingleChunk(text, targetLang);
}

async function translateSingleChunk(text: string, targetLang: 'ja' | 'en') {
  console.log(`Starting translation for chunk: ${text.substring(0, 20)}... (Target: ${targetLang})`);

  try {
    const workerUrl = "https://anime-actua-translator.animeactua.workers.dev";

    // 2. Optimized Fetching
    if (targetLang === 'en') {
      // Parallelize requests for speed
      console.log("Fetching Worker and MyMemory in parallel...");
      const [workerRes, myMemoryRes] = await Promise.allSettled([
        fetch(workerUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, targetLang }),
          cache: 'no-store'
        }),
        fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=ja|en`)
      ]);

      let data: any = {};

      // Process Worker Result (Reading/Romaji)
      if (workerRes.status === 'fulfilled' && workerRes.value.ok) {
        const workerData = await workerRes.value.json();
        data = { ...workerData };
      }

      // Process MyMemory Result (Meaning)
      if (myMemoryRes.status === 'fulfilled' && myMemoryRes.value.ok) {
        const mmData = await myMemoryRes.value.json();
        if (mmData?.responseData?.translatedText) {
          data.translation = mmData.responseData.translatedText;
          // If worker gave us a translation (which is likely just reading), move it to romaji
          if (data.translation && data.translation !== mmData.responseData.translatedText) {
            data.romaji = data.translation;
          }
        }
      }

      if (!data.translation && !data.romaji) {
        throw new Error("Both translation services failed");
      }

      return data;

    } else {
      // Standard JA translation (Worker only)
      console.log("Calling Cloudflare Worker...");
      const response = await fetch(workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, targetLang }),
        cache: 'no-store'
      });

      if (!response.ok) {
        throw new Error(`Worker failed with status: ${response.status}`);
      }

      return await response.json();
    }

  } catch (error) {
    console.error("Translation error details:", error);
    throw new Error("Failed to translate text.");
  }
}
