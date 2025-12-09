export interface Video {
    id: number;
    title: string;
    slug: string;
    description: string;
    thumbnail: string;
    duration: string;
    views: string;
    category: string;
    url: string;
}

export const videos: Video[] = [
    {
        id: 1,
        title: "Learn Japanese While You Sleep",
        slug: "learn-japanese-while-you-sleep",
        description: "Master essential Japanese phrases and vocabulary effortlessly with this sleep learning guide. Perfect for passive listening practice.",
        thumbnail: "https://img.youtube.com/vi/1YSi7UzkoBc/maxresdefault.jpg",
        duration: "8:00:00",
        views: "5.2M views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=1YSi7UzkoBc"
    },
    {
        id: 2,
        title: "Japanese Listening Practice for Beginners",
        slug: "japanese-listening-practice-for-beginners",
        description: "Improve your Japanese listening skills with slow and clear native pronunciation. Ideal for JLPT N5 and N4 students.",
        thumbnail: "https://img.youtube.com/vi/PMfPDItcY6M/maxresdefault.jpg",
        duration: "45:20",
        views: "1.8M views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=PMfPDItcY6M"
    },
    {
        id: 3,
        title: "Daily Japanese Conversation Practice",
        slug: "daily-japanese-conversation-practice",
        description: "Learn useful Japanese phrases for everyday situations. Enhance your speaking and understanding of natural Japanese flow.",
        thumbnail: "https://img.youtube.com/vi/MmvaYPjogwQ/maxresdefault.jpg",
        duration: "30:15",
        views: "950K views",
        category: "Speaking",
        url: "https://www.youtube.com/watch?v=MmvaYPjogwQ"
    },
    {
        id: 4,
        title: "Japanese Grammar for Beginners",
        slug: "japanese-grammar-for-beginners",
        description: "A comprehensive guide to basic Japanese grammar structures. Understand particles, sentence order, and verb conjugations.",
        thumbnail: "https://img.youtube.com/vi/VaUfsPxDUcA/maxresdefault.jpg",
        duration: "25:40",
        views: "1.1M views",
        category: "Grammar",
        url: "https://www.youtube.com/watch?v=VaUfsPxDUcA"
    },
    {
        id: 5,
        title: "Essential Japanese Phrases for Travelers",
        slug: "essential-japanese-phrases-for-travelers",
        description: "Must-know Japanese phrases for your next trip to Japan. Learn how to order food, ask for directions, and greet locals.",
        thumbnail: "https://img.youtube.com/vi/OZzp_BK2kyM/maxresdefault.jpg",
        duration: "18:50",
        views: "720K views",
        category: "Travel",
        url: "https://www.youtube.com/watch?v=OZzp_BK2kyM"
    },
    {
        id: 6,
        title: "Japanese Vocabulary Mastery: 100 Words",
        slug: "japanese-vocabulary-mastery-100-words",
        description: "Boost your vocabulary with the 100 most common Japanese words. Includes example sentences and pronunciation guides.",
        thumbnail: "https://img.youtube.com/vi/5_sz6QC9R3A/maxresdefault.jpg",
        duration: "20:10",
        views: "600K views",
        category: "Vocabulary",
        url: "https://www.youtube.com/watch?v=5_sz6QC9R3A"
    },
    {
        id: 7,
        title: "Anime Japanese Breakdown",
        slug: "anime-japanese-breakdown",
        description: "Learn Japanese through your favorite anime scenes. Breakdown of slang, casual speech, and character-specific dialects.",
        thumbnail: "https://img.youtube.com/vi/TZ_O0ZpGIxE/maxresdefault.jpg",
        duration: "15:30",
        views: "2.5M views",
        category: "Anime",
        url: "https://www.youtube.com/watch?v=TZ_O0ZpGIxE"
    },
    {
        id: 8,
        title: "Common Japanese Expressions & Idioms",
        slug: "common-japanese-expressions-and-idioms",
        description: "Sound more like a native speaker by learning common Japanese expressions and idioms that textbooks don't teach you.",
        thumbnail: "https://img.youtube.com/vi/0LE6P9ouV5c/maxresdefault.jpg",
        duration: "12:45",
        views: "480K views",
        category: "Speaking",
        url: "https://www.youtube.com/watch?v=0LE6P9ouV5c"
    },
    {
        id: 9,
        title: "Japanese Pronunciation Guide",
        slug: "japanese-pronunciation-guide",
        description: "Master Japanese pronunciation and pitch accent. Fix common mistakes and improve your accent for better communication.",
        thumbnail: "https://img.youtube.com/vi/t7HacHhi7mw/maxresdefault.jpg",
        duration: "14:20",
        views: "350K views",
        category: "Pronunciation",
        url: "https://www.youtube.com/watch?v=t7HacHhi7mw"
    },
    {
        id: 10,
        title: "Kanji Learning Strategies",
        slug: "kanji-learning-strategies",
        description: "Effective strategies for memorizing Kanji. Learn about radicals, mnemonics, and how to read and write Japanese characters.",
        thumbnail: "https://img.youtube.com/vi/bDiUZi4N5bg/maxresdefault.jpg",
        duration: "22:00",
        views: "890K views",
        category: "Writing",
        url: "https://www.youtube.com/watch?v=bDiUZi4N5bg"
    },
    {
        id: 11,
        title: "Japanese Culture Explained",
        slug: "japanese-culture-explained",
        description: "Deep dive into Japanese culture, traditions, and etiquette. Understand the 'why' behind Japanese customs and behavior.",
        thumbnail: "https://img.youtube.com/vi/S6SKk3Kikd4/maxresdefault.jpg",
        duration: "19:15",
        views: "1.3M views",
        category: "Culture",
        url: "https://www.youtube.com/watch?v=S6SKk3Kikd4"
    },
    {
        id: 12,
        title: "Advanced Japanese Listening",
        slug: "advanced-japanese-listening",
        description: "Challenge yourself with advanced Japanese listening practice. Fast-paced conversations and complex topics for N2/N1 learners.",
        thumbnail: "https://img.youtube.com/vi/-9tw7hmPSCU/maxresdefault.jpg",
        duration: "35:00",
        views: "210K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=-9tw7hmPSCU"
    },
    {
        id: 13,
        title: "Real World Japanese: Street Interviews",
        slug: "real-world-japanese-street-interviews",
        description: "Watch real street interviews in Japan. Hear how Japanese people actually speak in casual and formal situations.",
        thumbnail: "https://img.youtube.com/vi/pwSs1N6DZIQ/maxresdefault.jpg",
        duration: "16:40",
        views: "1.5M views",
        category: "Real Life",
        url: "https://www.youtube.com/watch?v=pwSs1N6DZIQ"
    },
    {
        id: 14,
        title: "Japanese Slang & Internet Speak",
        slug: "japanese-slang-and-internet-speak",
        description: "Learn the latest Japanese slang and internet terminology. Understand what's trending on Japanese social media.",
        thumbnail: "https://img.youtube.com/vi/1lESvr9MQsI/maxresdefault.jpg",
        duration: "11:10",
        views: "670K views",
        category: "Slang",
        url: "https://www.youtube.com/watch?v=1lESvr9MQsI"
    },
    {
        id: 15,
        title: "JLPT N5-N1 Listening Test",
        slug: "jlpt-n5-n1-listening-test",
        description: "Test your Japanese proficiency with this comprehensive listening test covering levels N5 to N1. Assess your current level.",
        thumbnail: "https://img.youtube.com/vi/rqQiOTi9KJI/maxresdefault.jpg",
        duration: "1:30:00",
        views: "3.1M views",
        category: "Test Prep",
        url: "https://www.youtube.com/watch?v=rqQiOTi9KJI"
    },
    {
        id: 16,
        title: "Japanese Particles Explained: Wa vs Ga",
        slug: "japanese-particles-explained-wa-vs-ga",
        description: "Finally understand the difference between the particles 'Wa' and 'Ga'. Clear examples and practice exercises included.",
        thumbnail: "https://img.youtube.com/vi/yI2fW6qQ6U8/maxresdefault.jpg",
        duration: "12:15",
        views: "850K views",
        category: "Grammar",
        url: "https://www.youtube.com/watch?v=yI2fW6qQ6U8"
    },
    {
        id: 17,
        title: "How to Count in Japanese",
        slug: "how-to-count-in-japanese",
        description: "Learn the Japanese counting systems for people, objects, animals, and more. Master the counters you need for daily life.",
        thumbnail: "https://img.youtube.com/vi/D1rGlpYmIIc/maxresdefault.jpg",
        duration: "15:40",
        views: "620K views",
        category: "Vocabulary",
        url: "https://www.youtube.com/watch?v=D1rGlpYmIIc"
    },
    {
        id: 18,
        title: "Japanese Verb Conjugation Made Easy",
        slug: "japanese-verb-conjugation-made-easy",
        description: "A simple guide to conjugating Japanese verbs. Learn the polite (Masu) form, dictionary form, and te-form.",
        thumbnail: "https://img.youtube.com/vi/lAEyyWzFDLc/maxresdefault.jpg",
        duration: "28:30",
        views: "1.1M views",
        category: "Grammar",
        url: "https://www.youtube.com/watch?v=lAEyyWzFDLc"
    },
    {
        id: 19,
        title: "Essential Japanese Adjectives",
        slug: "essential-japanese-adjectives",
        description: "Learn the most common 'i' and 'na' adjectives in Japanese. Describe people, places, and feelings accurately.",
        thumbnail: "https://img.youtube.com/vi/4NPNw3F4RsU/maxresdefault.jpg",
        duration: "18:20",
        views: "540K views",
        category: "Vocabulary",
        url: "https://www.youtube.com/watch?v=4NPNw3F4RsU"
    },
    {
        id: 20,
        title: "Japanese Polite Language (Keigo) Basics",
        slug: "japanese-polite-language-keigo-basics",
        description: "An introduction to Keigo (honorifics). Learn when and how to use polite language in business and formal settings.",
        thumbnail: "https://img.youtube.com/vi/F5Ro6y4xvQ0/maxresdefault.jpg",
        duration: "22:10",
        views: "410K views",
        category: "Business",
        url: "https://www.youtube.com/watch?v=F5Ro6y4xvQ0"
    },
    {
        id: 21,
        title: "Japanese Listening Practice: At the Restaurant",
        slug: "japanese-listening-practice-at-the-restaurant",
        description: "Practice listening to conversations in a restaurant setting. Learn how to order food and ask for the bill.",
        thumbnail: "https://img.youtube.com/vi/RncheqmvkVU/maxresdefault.jpg",
        duration: "14:50",
        views: "780K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=RncheqmvkVU"
    },
    {
        id: 22,
        title: "Japanese Listening Practice: Shopping",
        slug: "japanese-listening-practice-shopping",
        description: "Improve your listening skills with shopping dialogues. Learn phrases for asking prices, trying on clothes, and paying.",
        thumbnail: "https://img.youtube.com/vi/kc24Wk5gnrg/maxresdefault.jpg",
        duration: "16:15",
        views: "690K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=kc24Wk5gnrg"
    },

    {
        id: 23,
        title: "Japanese Listening Practice: Asking Directions",
        slug: "japanese-listening-practice-asking-directions",
        description: "Master the vocabulary and phrases needed to ask for and understand directions in Japan.",
        thumbnail: "https://img.youtube.com/vi/ZB5pVR1bBhU/maxresdefault.jpg",
        duration: "13:40",
        views: "550K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=ZB5pVR1bBhU"
    },
    {
        id: 24,
        title: "Japanese Listening Practice: Travel & Hotel",
        slug: "japanese-listening-practice-travel-and-hotel",
        description: "Essential listening practice for travelers. Check in at hotels, ask for recommendations, and navigate airports.",
        thumbnail: "https://img.youtube.com/vi/UJksU-Kaf9U/maxresdefault.jpg",
        duration: "19:25",
        views: "820K views",
        category: "Travel",
        url: "https://www.youtube.com/watch?v=UJksU-Kaf9U"
    },
    {
        id: 25,
        title: "Japanese Listening Practice: Daily Routine",
        slug: "japanese-listening-practice-daily-routine",
        description: "Listen to descriptions of daily routines. Learn vocabulary for time, activities, and hobbies.",
        thumbnail: "https://img.youtube.com/vi/92qyvWtPVTw/maxresdefault.jpg",
        duration: "17:50",
        views: "600K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=92qyvWtPVTw"
    },
    {
        id: 26,
        title: "Japanese Listening Practice: Weather & Seasons",
        slug: "japanese-listening-practice-weather-and-seasons",
        description: "Learn to talk about the weather and seasons in Japanese. Useful for making small talk.",
        thumbnail: "https://img.youtube.com/vi/F0yXd6aMXFc/maxresdefault.jpg",
        duration: "11:30",
        views: "450K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=F0yXd6aMXFc"
    },

    {
        id: 27,
        title: "Japanese Listening Practice: Health & Hospital",
        slug: "japanese-listening-practice-health-and-hospital",
        description: "Important vocabulary for describing symptoms and visiting a doctor or pharmacy in Japan.",
        thumbnail: "https://img.youtube.com/vi/-NEkqrbLJUw/maxresdefault.jpg",
        duration: "20:00",
        views: "380K views",
        category: "Health",
        url: "https://www.youtube.com/watch?v=-NEkqrbLJUw"
    },
    {
        id: 28,
        title: "Learn Japanese Grammar in 3 Hours - ALL the Basics",
        slug: "learn-japanese-grammar-in-3-hours",
        description: "A complete 3-hour guide to absolute beginner Japanese grammar. Master particles, sentence structures, and conjugations in one sitting.",
        thumbnail: "https://img.youtube.com/vi/sbw5IDYyoF0/maxresdefault.jpg",
        duration: "3:01:20",
        views: "1.2M views",
        category: "Grammar",
        url: "https://www.youtube.com/watch?v=sbw5IDYyoF0"
    },
    {
        id: 29,
        title: "200 Japanese Conversation Phrases for Beginners",
        slug: "200-japanese-conversation-phrases-for-beginners",
        description: "Memorize the 200 most important Japanese phrases for beginners. Features slow, clear native pronunciation for easy shadowing.",
        thumbnail: "https://img.youtube.com/vi/YEAje1C6tBU/maxresdefault.jpg",
        duration: "45:00",
        views: "890K views",
        category: "Speaking",
        url: "https://www.youtube.com/watch?v=YEAje1C6tBU"
    },
    {
        id: 30,
        title: "Intro to Japanese: The Hiragana Syllabary",
        slug: "intro-to-japanese-hiragana-syllabary",
        description: "The ultimate introduction to the Japanese writing system. Learn Hiragana, vowels, and pitch accent basics in this comprehensive lesson.",
        thumbnail: "https://img.youtube.com/vi/V3ioRPuBcfw/maxresdefault.jpg",
        duration: "15:30",
        views: "450K views",
        category: "Writing",
        url: "https://www.youtube.com/watch?v=V3ioRPuBcfw"
    },
    {
        id: 31,
        title: "Master Basic Hiragana Letters (Lesson 1)",
        slug: "master-basic-hiragana-letters-lesson-1",
        description: "Grab a pen and paper! A step-by-step guide to reading and writing basic Hiragana characters. Perfect for absolute beginners.",
        thumbnail: "https://img.youtube.com/vi/6p9Il_j0zjc/maxresdefault.jpg",
        duration: "12:45",
        views: "320K views",
        category: "Writing",
        url: "https://www.youtube.com/watch?v=6p9Il_j0zjc"
    },
    {
        id: 32,
        title: "Japanese Listening Practice: Daily Life",
        slug: "japanese-listening-practice-daily-life",
        description: "Immerse yourself in daily Japanese conversations. Improve your listening comprehension with these realistic everyday scenarios.",
        thumbnail: "https://img.youtube.com/vi/66P5_R37vek/maxresdefault.jpg",
        duration: "10:15",
        views: "150K views",
        category: "Listening",
        url: "https://www.youtube.com/watch?v=66P5_R37vek"
    },
    {
        id: 33,
        title: "How to Start Learning Japanese from Zero",
        slug: "how-to-start-learning-japanese-from-zero-ultimate-guide",
        description: "The ultimate guide for beginners starting from scratch. Resources, roadmap, and tips to go from zero to hero in Japanese.",
        thumbnail: "https://img.youtube.com/vi/zVPlkDsl5EI/maxresdefault.jpg",
        duration: "18:20",
        views: "980K views",
        category: "Guide",
        url: "https://www.youtube.com/watch?v=zVPlkDsl5EI"
    },
    {
        id: 34,
        title: "Which Country Do Japanese Hate?",
        slug: "which-country-do-japanese-hate-interview",
        description: "Street interview exploring Japanese opinions and international relations. A fascinating look into modern Japanese culture and society.",
        thumbnail: "https://img.youtube.com/vi/3kdSlq_k20s/maxresdefault.jpg",
        duration: "14:10",
        views: "2.1M views",
        category: "Culture",
        url: "https://www.youtube.com/watch?v=3kdSlq_k20s"
    },
];
