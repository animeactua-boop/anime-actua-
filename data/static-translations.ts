export interface TranslationResult {
    translation: string;
    romaji: string;
    breakdown: { word: string; reading: string; meaning: string; romaji: string }[];
    grammar: string;
    examples: { japanese: string; romaji: string; english: string }[];
}

export const staticTranslations: Record<string, TranslationResult> = {
    "hello": {
        translation: "こんにちは",
        romaji: "Konnichiwa",
        breakdown: [
            { word: "こんにちは", reading: "こんにちは", meaning: "Hello", romaji: "konnichiwa" }
        ],
        grammar: "A standard greeting used during the day.",
        examples: [
            { japanese: "こんにちは、元気ですか？", romaji: "Konnichiwa, genki desu ka?", english: "Hello, how are you?" }
        ]
    },
    "good morning": {
        translation: "おはようございます",
        romaji: "Ohayou gozaimasu",
        breakdown: [
            { word: "おはよう", reading: "おはよう", meaning: "Early", romaji: "ohayou" },
            { word: "ございます", reading: "ございます", meaning: "Polite suffix", romaji: "gozaimasu" }
        ],
        grammar: "Polite greeting used in the morning.",
        examples: [
            { japanese: "先生、おはようございます。", romaji: "Sensei, ohayou gozaimasu.", english: "Good morning, teacher." }
        ]
    },
    "good night": {
        translation: "おやすみなさい",
        romaji: "Oyasuminasai",
        breakdown: [
            { word: "おやすみ", reading: "おやすみ", meaning: "Rest", romaji: "oyasumi" },
            { word: "なさい", reading: "なさい", meaning: "Polite imperative", romaji: "nasai" }
        ],
        grammar: "Polite way to say good night before sleeping or leaving at night.",
        examples: []
    },
    "thank you": {
        translation: "ありがとうございます",
        romaji: "Arigatou gozaimasu",
        breakdown: [
            { word: "ありがとう", reading: "ありがとう", meaning: "Thank you", romaji: "arigatou" },
            { word: "ございます", reading: "ございます", meaning: "Polite suffix", romaji: "gozaimasu" }
        ],
        grammar: "Polite expression of gratitude.",
        examples: [
            { japanese: "手伝ってくれてありがとうございます。", romaji: "Tetsudatte kurete arigatou gozaimasu.", english: "Thank you for helping me." }
        ]
    },
    "i love anime": {
        translation: "アニメが大好きです",
        romaji: "Anime ga daisuki desu",
        breakdown: [
            { word: "アニメ", reading: "アニメ", meaning: "Anime", romaji: "anime" },
            { word: "が", reading: "が", meaning: "Subject marker", romaji: "ga" },
            { word: "大好き", reading: "だいすき", meaning: "Love/Like a lot", romaji: "daisuki" },
            { word: "です", reading: "です", meaning: "Is/Am/Are", romaji: "desu" }
        ],
        grammar: "Expressing strong liking using 'daisuki'.",
        examples: []
    },
    "sugoi": {
        translation: "すごい",
        romaji: "Sugoi",
        breakdown: [
            { word: "すごい", reading: "すごい", meaning: "Amazing/Awesome", romaji: "sugoi" }
        ],
        grammar: "Adjective used to express admiration or surprise.",
        examples: [
            { japanese: "それはすごいですね！", romaji: "Sore wa sugoi desu ne!", english: "That is amazing!" }
        ]
    },
    "baka": {
        translation: "ばか",
        romaji: "Baka",
        breakdown: [
            { word: "ばか", reading: "ばか", meaning: "Idiot/Fool", romaji: "baka" }
        ],
        grammar: "Common insult, but can be affectionate depending on context.",
        examples: [
            { japanese: "ばかなことを言うな。", romaji: "Baka na koto o iu na.", english: "Don't say stupid things." }
        ]
    },
    "nani": {
        translation: "何",
        romaji: "Nani",
        breakdown: [
            { word: "何", reading: "なに", meaning: "What", romaji: "nani" }
        ],
        grammar: "Interrogative pronoun used to ask 'what'.",
        examples: [
            { japanese: "何ですか？", romaji: "Nan desu ka?", english: "What is it?" }
        ]
    },
    "yamete": {
        translation: "やめて",
        romaji: "Yamete",
        breakdown: [
            { word: "やめて", reading: "やめて", meaning: "Stop it", romaji: "yamete" }
        ],
        grammar: "Te-form of 'yameru' (to stop), used as a request or command.",
        examples: [
            { japanese: "やめてください。", romaji: "Yamete kudasai.", english: "Please stop it." }
        ]
    },
    "daijoubu": {
        translation: "大丈夫",
        romaji: "Daijoubu",
        breakdown: [
            { word: "大丈夫", reading: "だいじょうぶ", meaning: "Okay/Fine", romaji: "daijoubu" }
        ],
        grammar: "Na-adjective meaning safe, all right, or okay.",
        examples: [
            { japanese: "大丈夫ですか？", romaji: "Daijoubu desu ka?", english: "Are you okay?" }
        ]
    }
}

