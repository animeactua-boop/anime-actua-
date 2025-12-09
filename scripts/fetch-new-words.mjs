import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// CONFIGURATION
const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || '7a0f1675b95401d9e22e1e122491fe7b';
const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN || 'ZRXnh-eUyYRVU9QlZO4G9o6aFtv78y3kQaEumQ6R';
const MODEL = '@cf/meta/llama-3-8b-instruct'; // Fast and good for this

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DICTIONARY_PATH = path.join(__dirname, '../data/dictionary.json');

async function runPlugins() {
    console.log('📖 Reading existing dictionary...');

    let currentWords = [];
    try {
        const rawData = fs.readFileSync(DICTIONARY_PATH, 'utf-8');
        currentWords = JSON.parse(rawData);
    } catch (error) {
        console.error('Error reading dictionary file:', error);
        return;
    }

    // Get list of existing words to avoid duplicates
    const existingSlugs = new Set(currentWords.map(w => w.slug));
    const existingWordsList = currentWords.map(w => w.word).slice(0, 50).join(', '); // Send first 50 as context

    console.log(`✅ Found ${currentWords.length} existing words.`);
    console.log('🤖 Asking Cloudflare AI for 10 NEW unique anime words...');

    if (CLOUDFLARE_ACCOUNT_ID === 'YOUR_ACCOUNT_ID') {
        console.warn('⚠️  WARNING: Cloudflare credentials not set. Using MOCK response.');
        // Mocking for demonstration if no keys are set
        const mockNewWords = [
            {
                slug: 'generated-word-' + Date.now(),
                word: 'Sugoi (Generated)',
                translation: 'Amazing',
                meaning: 'This is a test word generated because no API key was provided.',
                anime: 'Test Anime'
            }
        ];
        saveWords(currentWords, mockNewWords);
        return;
    }

    try {
        const prompt = `
        I have an anime dictionary. Here are some words I already have: ${existingWordsList}.
        
        Please generate 5 NEW, UNIQUE, and POPULAR Japanese anime words or phrases that are NOT in the list above.
        Return ONLY a raw JSON array. Do not use Markdown formatting.
        Each object must have these fields:
        - slug (kebab-case, english letters only)
        - word (The Japanese phrase + Kanji)
        - translation (English meaning)
        - meaning (Detailed explanation of usage)
        - anime (Famous anime it is from)
        - amazonLink (Leave empty string)
        `;

        const response = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/ai/run/${MODEL}`,
            {
                headers: { Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}` },
                method: 'POST',
                body: JSON.stringify({
                    messages: [
                        { role: 'system', content: 'You are an expert anime dictionary assistant. You output strict JSON arrays.' },
                        { role: 'user', content: prompt }
                    ]
                }),
            }
        );

        const result = await response.json();

        if (!result.success) {
            console.error('❌ Cloudflare API Error:', result.errors);
            return;
        }

        const aiResponseText = result.result.response;
        console.log('📝 Raw AI Response:', aiResponseText.substring(0, 100) + '...');

        // Robust JSON extraction
        const start = aiResponseText.indexOf('[');
        const end = aiResponseText.lastIndexOf(']');

        if (start === -1 || end === -1) {
            console.error('❌ Could not find JSON array in response. Raw:', aiResponseText);
            return;
        }

        const cleanJson = aiResponseText.substring(start, end + 1);

        let newWords;
        try {
            newWords = JSON.parse(cleanJson);
        } catch (e) {
            console.error('❌ JSON Parse Error. Raw content:', cleanJson);
            throw e;
        }

        // Filter duplicates just in case
        const uniqueNewWords = newWords.filter(w => !existingSlugs.has(w.slug));

        console.log(`✨ AI generated ${newWords.length} words. ${uniqueNewWords.length} are unique.`);

        if (uniqueNewWords.length > 0) {
            saveWords(currentWords, uniqueNewWords);
        }

    } catch (error) {
        console.error('❌ Failed to fetch/parse from Cloudflare:', error);
    }
}

function saveWords(currentList, newList) {
    const updatedList = [...currentList, ...newList];
    fs.writeFileSync(DICTIONARY_PATH, JSON.stringify(updatedList, null, 4), 'utf-8');
    console.log(`💾 Successfully added ${newList.length} new words! Total: ${updatedList.length}`);
}

runPlugins();
