export interface DialogueLine {
    character: string;
    japanese: string;
    romaji: string;
    translation: string;
}

export interface VocabularyItem {
    japanese: string;
    romaji: string;
    translation: string;
}

export interface BonusPhrase {
    japanese: string;
    romaji: string;
    translation: string;
    explanation: string;
}

export interface CultureNote {
    title: string;
    explanation: string;
}

export interface TryItOutQuestion {
    prompt: string;
    details: string;
    options: string[];
    correctAnswerIndex: number;
}

export interface UseItExample {
    speaker: string;
    japanese: string;
    romaji: string;
    translation: string;
}

export interface KanjiFocus {
    character: string;
    reading: string;
    meaning: string;
}

export interface Lesson {
    id: number;
    title: string;
    japanese: string;
    romaji?: string;
    translation: string;
    audioSrc: string;
    imageSrc?: string;
    keyPhraseExplanation?: {
        summary: string;
        grammarPoint: string;
    };
    skit?: DialogueLine[];
    vocabulary?: VocabularyItem[];
    useIt?: UseItExample[];
    bonusPhrase?: BonusPhrase;
    cultureNote?: CultureNote;
    kanji?: KanjiFocus;
    tryItOut?: TryItOutQuestion[];
}

export const LESSONS: Lesson[] = [
    {
        id: 1,
        title: 'Asking for directions',
        japanese: 'はるさんハウスはどこですか',
        romaji: 'Haru-san Hausu wa doko desu ka',
        translation: 'Where is Haru-san House?',
        audioSrc: '/audio/lesson_1.mp3',
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Directions',
        keyPhraseExplanation: {
            summary: 'To ask for directions, say "[place] wa doko desu ka." "Wa" is a topic-marker particle that comes after a noun. It\'s written as "は (ha)" in Hiragana but is pronounced as "wa."',
            grammarPoint: 'Particle "ka" indicating a question: "Ka" is a particle that comes at the end of a sentence. It turns a sentence into a question as in "doko desu ka".'
        },
        skit: [
            { character: 'Tam', japanese: 'すみません。', romaji: 'Sumimasen.', translation: 'Excuse me.' },
            { character: 'Tam', japanese: 'はるさんハウスはどこですか。', romaji: 'Haru-san-Hausu wa doko desu ka.', translation: 'Where is Haru-san House?' },
            { character: 'Kaito', japanese: 'はるさんハウス？', romaji: 'Haru-san-Hausu?', translation: 'Haru-san House?' },
            { character: 'Kaito', japanese: 'あれ？ぼくたちのうちだよね。', romaji: 'Are? Bokutachi no uchi da yo ne.', translation: 'Oh? That\'s where we live.' },
            { character: 'Mi Ya', japanese: 'すぐ近くです。', romaji: 'Sugu chikaku desu.', translation: 'It’s close by.' },
            { character: 'Mi Ya', japanese: '一緒に行きましょう。', romaji: 'Issho ni ikimashoo.', translation: 'We can go together.' },
            { character: 'Kaito', japanese: 'こっちだよ。', romaji: 'Kocchi da yo.', translation: 'This way.' },
            { character: 'Tam', japanese: 'はい。ありがとうございます。', romaji: 'Hai. Arigatoo gozaimasu.', translation: 'OK. Thank you very much.' },
        ],
        vocabulary: [
            { japanese: 'すみません', romaji: 'sumimasen', translation: 'excuse me' },
            { japanese: 'はるさんハウス', romaji: 'Haru-san-Hausu', translation: 'Haru-san House' },
            { japanese: 'どこ', romaji: 'doko', translation: 'where' },
            { japanese: 'あれ？', romaji: 'are?', translation: 'oh?' },
            { japanese: 'ぼくたち', romaji: 'bokutachi', translation: 'we' },
            { japanese: 'うち', romaji: 'uchi', translation: 'home' },
            { japanese: 'すぐ近く', romaji: 'sugu chikaku', translation: 'very near' },
            { japanese: '一緒に', romaji: 'issho ni', translation: 'together' },
            { japanese: '行く', romaji: 'iku', translation: 'go' },
            { japanese: 'こっち', romaji: 'kocchi', translation: 'this way' },
            { japanese: 'はい', romaji: 'hai', translation: 'OK' },
            { japanese: 'ありがとうございます', romaji: 'arigatoo gozaimasu', translation: 'thank you very much' }
        ],
        useIt: [
            { speaker: 'You', japanese: 'すみません。トイレはどこですか。', romaji: 'Sumimasen. Toire wa doko desu ka.', translation: 'Excuse me. Where is the toilet?' },
            { speaker: 'Staff', japanese: 'あそこです。', romaji: 'Asoko desu.', translation: 'It’s over there.' },
        ],
        tryItOut: [
            {
                prompt: 'Which of these three choices is the correct way to say this sentence in Japanese?',
                details: 'Excuse me. Where is the station? (station = 駅 eki)',
                options: [
                    'すみません。駅はどこですか。 (Sumimasen. Eki wa doko desu ka.)',
                    'すみません。駅はどこでしたか。 (Sumimasen. Eki wa doko deshita ka.)',
                    'すみません。駅に行きますか。 (Sumimasen. Eki ni ikimasu ka.)',
                ],
                correctAnswerIndex: 0,
            },
            {
                prompt: 'Now, try asking for a convenience store using the key phrase.',
                details: 'Excuse me. Where is the convenience store? (convenience store = コンビニ konbini)',
                options: [
                    'すみません。コンビニはどこですか。 (Sumimasen. Konbini wa doko desu ka.)',
                    'すみません。コンビニに行きますか。 (Sumimasen. Konbini ni ikimasu ka.)',
                    'これはコンビニですか。 (Kore wa konbini desu ka.)',
                ],
                correctAnswerIndex: 0,
            },
            {
                prompt: 'Finally, try asking for an ATM.',
                details: 'Excuse me. Where is the ATM? (ATM = ATM ee-tii-emu)',
                options: [
                    'すみません。ATMがありますか。 (Sumimasen. Ee-tii-emu ga arimasu ka.)',
                    'すみません。ATMはどこですか。 (Sumimasen. Ee-tii-emu wa doko desu ka.)',
                    'ATMはこれですか。 (Ee-tii-emu wa kore desu ka.)',
                ],
                correctAnswerIndex: 1,
            }
        ],
        bonusPhrase: {
            japanese: 'ありがとうございます。',
            romaji: 'Arigatoo gozaimasu.',
            translation: 'Thank you very much.',
            explanation: "This expresses gratitude. If you're thanking someone close to you, like a friend or a family member, you can use the short version 'arigatoo'."
        },
        kanji: {
            character: '心',
            reading: 'Kokoro',
            meaning: 'Heart'
        },
        cultureNote: {
            title: 'The Sound of Japanese',
            explanation: 'Most syllables in Japanese are made up of one consonant and one vowel. The Japanese accent comes from the pitch, not strong or weak sounds. Each word has a set accent pattern. Some have a flat pitch; others have a set place where the pitch goes down.'
        },
    },
    {
        id: 2,
        title: 'Introducing yourself with name and occupation',
        japanese: 'タムです 学生です',
        romaji: 'Tamu desu. Gakusei desu.',
        translation: "I'm Tam. I'm a student.",
        audioSrc: '/audio/lesson_2.mp3',
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Introduce',
        skit: [
            { character: 'Mi Ya', japanese: 'はじめまして。', romaji: 'Hajimemashite.', translation: 'Nice to meet you.' },
            { character: 'Tam', japanese: 'はじめまして。タムです。', romaji: 'Hajimemashite. Tamu desu.', translation: 'Nice to meet you. I am Tam.' },
            { character: 'Mi Ya', japanese: '私はみやです。学生ですか。', romaji: 'Watashi wa Mi Ya desu. Gakusei desu ka.', translation: 'I am Mi Ya. Are you a student?' },
            { character: 'Tam', japanese: 'はい、学生です。', romaji: 'Hai, gakusei desu.', translation: 'Yes, I am a student.' }
        ],
        vocabulary: [
            { japanese: 'です', romaji: 'desu', translation: 'am / is / are' },
            { japanese: '学生', romaji: 'gakusei', translation: 'student' }
        ]
    },
    {
        id: 3,
        title: "Saying where you're from",
        japanese: 'ベトナムから来ました',
        romaji: 'Betonamu kara kimashita',
        translation: "I'm from Vietnam.",
        audioSrc: '/audio/lesson_3.mp3',
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=From',
        vocabulary: [
            { japanese: 'から来ました', romaji: 'kara kimashita', translation: 'came from / am from' },
            { japanese: 'ベトナム', romaji: 'Betonamu', translation: 'Vietnam' }
        ]
    },
    {
        id: 4,
        title: "Saying what you're going to do",
        japanese: '大学で日本語を勉強します',
        romaji: 'Daigaku de Nihongo o benkyō shimasu',
        translation: "I'm going to study Japanese at a university.",
        audioSrc: '/audio/lesson_4.mp3',
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Study',
        keyPhraseExplanation: {
            summary: 'Use the particle "で" to indicate where an action takes place. Use "を" to mark the direct object of the verb.',
            grammarPoint: 'The verb "勉強します" (benkyō shimasu) means "to study".'
        },
        skit: [
            { character: 'Sensei', japanese: 'タムさん、これから何をしますか。', romaji: 'Tamu-san, korekara nani o shimasu ka.', translation: 'Tam, what are you going to do from now on?' },
            { character: 'Tam', japanese: '大学で日本語を勉強します。', romaji: 'Daigaku de Nihongo o benkyō shimasu.', translation: 'I\'m going to study Japanese at a university.' }
        ],
        vocabulary: [
            { japanese: '大学', romaji: 'daigaku', translation: 'university' },
            { japanese: 'で', romaji: 'de', translation: 'at (particle indicating place of action)' },
            { japanese: '日本語', romaji: 'Nihongo', translation: 'Japanese language' },
            { japanese: 'を', romaji: 'o', translation: '(particle marking the direct object)' },
            { japanese: '勉強します', romaji: 'benkyō shimasu', translation: 'to study' }
        ]
    },
    {
        id: 5,
        title: 'Saying how you studied Japanese',
        japanese: 'ラジオで勉強しました',
        romaji: 'Rajio de benkyō shimashita',
        translation: 'I studied by listening to the radio.',
        audioSrc: '/audio/lesson_5.mp3',
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Radio',
        keyPhraseExplanation: {
            summary: 'The particle "で" can also indicate the means or method by which an action is performed.',
            grammarPoint: 'To make a verb past tense, change the "-masu" ending to "-mashita". "勉強します" (to study) becomes "勉強しました" (studied).'
        },
        skit: [
            { character: 'Yuki', japanese: 'タムさん、日本語が上手ですね。どうやって勉強しましたか。', romaji: 'Tamu-san, Nihongo ga jōzu desu ne. Dōyatte benkyō shimashita ka.', translation: 'Tam, your Japanese is very good. How did you study?' },
            { character: 'Tam', japanese: 'ラジオで勉強しました。', romaji: 'Rajio de benkyō shimashita.', translation: 'I studied by listening to the radio.' }
        ],
        vocabulary: [
            { japanese: 'ラジオ', romaji: 'rajio', translation: 'radio' },
            { japanese: 'で', romaji: 'de', translation: 'by means of (particle)' },
            { japanese: '勉強しました', romaji: 'benkyō shimashita', translation: 'studied' },
            { japanese: '上手', romaji: 'jōzu', translation: 'skilled / good at' },
            { japanese: 'どうやって', romaji: 'dōyatte', translation: 'how' }
        ]
    },
    {
        id: 6,
        title: 'Checking where public transportation is headed',
        japanese: 'この電車は池袋に行きますか',
        romaji: 'Kono densha wa Ikebukuro ni ikimasu ka',
        translation: 'Does this train go to Ikebukuro?',
        audioSrc: '/audio/lesson_6.mp3',
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Train',
        keyPhraseExplanation: {
            summary: 'To ask if a form of transport goes to a destination, use the pattern "[transport] は [destination] に行きますか" ([transport] wa [destination] ni ikimasu ka).',
            grammarPoint: 'The particle "に" (ni) indicates the destination or direction of movement.'
        },
        skit: [
            { character: 'Tourist', japanese: 'すみません、この電車は池袋に行きますか。', romaji: 'Sumimasen, kono densha wa Ikebukuro ni ikimasu ka.', translation: 'Excuse me, does this train go to Ikebukuro?' },
            { character: 'Staff', japanese: 'はい、行きますよ。', romaji: 'Hai, ikimasu yo.', translation: 'Yes, it does.' }
        ],
        vocabulary: [
            { japanese: 'この', romaji: 'kono', translation: 'this' },
            { japanese: '電車', romaji: 'densha', translation: 'train' },
            { japanese: 'は', romaji: 'wa', translation: '(topic marker particle)' },
            { japanese: '池袋', romaji: 'Ikebukuro', translation: 'Ikebukuro (place name)' },
            { japanese: 'に', romaji: 'ni', translation: 'to (destination particle)' },
            { japanese: '行きますか', romaji: 'ikimasu ka', translation: 'does it go?' }
        ]
    },
    { id: 7, title: 'Asking someone to speak more slowly', japanese: 'ゆっくり話してください', romaji: 'Yukkuri hanashite kudasai', translation: 'Please speak slowly.', audioSrc: '/audio/lesson_7.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Speak' },
    { id: 8, title: 'Introducing friends and others', japanese: '友達のあやかさんです', romaji: 'Tomodachi no Ayaka-san desu', translation: 'This is my friend, Ayaka-san.', audioSrc: '/audio/lesson_8.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Friends' },
    { id: 9, title: "Asking the names of things you don't know", japanese: 'これは何ですか', romaji: 'Kore wa nan desu ka', translation: 'What is this?', audioSrc: '/audio/lesson_9.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=What?' },
    { id: 10, title: 'Asking how much something costs', japanese: 'このドライヤーはいくらですか', romaji: 'Kono doraiyā wa ikura desu ka', translation: 'How much is this hair dryer?', audioSrc: '/audio/lesson_10.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Price' },
    { id: 11, title: 'Asking whether what you want is available', japanese: 'お守りはありますか', romaji: 'Omamori wa arimasu ka', translation: 'Do you have any lucky charms?', audioSrc: '/audio/lesson_11.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Available' },
    { id: 12, title: 'Expressing impressions and explaining things -- Part 1', japanese: 'かわいいお守りですね', romaji: 'Kawaii omamori desu ne', translation: "This is a cute amulet, isn't it?", audioSrc: '/audio/lesson_12.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Cute' },
    { id: 13, title: 'Saying what you want to do', japanese: '雪が見たいです', romaji: 'Yuki ga mitai desu', translation: 'I want to see the snow.', audioSrc: '/audio/lesson_13.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Want' },
    { id: 14, title: 'Saying what you want to try', japanese: '日本へ行ってみたいです', romaji: 'Nihon e itte mitai desu', translation: 'I want to go to Japan someday.', audioSrc: '/audio/lesson_14.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Try' },
    { id: 15, title: 'Telling the taxi driver your destination', japanese: '猿の温泉までお願いします', romaji: 'Saru no onsen made onegai shimasu', translation: 'To the monkey hot spring, please.', audioSrc: '/audio/lesson_15.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Taxi' },
    { id: 16, title: 'Expressing impressions and explaining things -- Part 2', japanese: '有名な温泉です', romaji: 'Yūmei na onsen desu', translation: 'This is a world-famous hot spring.', audioSrc: '/audio/lesson_16.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Famous' },
    { id: 17, title: 'Telling people what you’re doing now', japanese: '日本を旅行しています', romaji: 'Nihon o ryokō shite imasu', translation: "I've been traveling around Japan.", audioSrc: '/audio/lesson_17.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Traveling' },
    { id: 18, title: "Expressing impressions of what you've experienced", japanese: 'すごく楽しかったです', romaji: 'Sugoku tanoshikatta desu', translation: 'It was really fun.', audioSrc: '/audio/lesson_18.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Fun' },
    { id: 19, title: 'Saying what you want to buy', japanese: '手袋が欲しいんですが', romaji: 'Tebukuro ga hoshii n desu ga', translation: "I'd like a pair of gloves.", audioSrc: '/audio/lesson_19.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Buy' },
    { id: 20, title: 'Asking someone not to put something in your food', japanese: 'わさびは入れないでください', romaji: 'Wasabi wa irenaide kudasai', translation: "Please don't put wasabi in.", audioSrc: '/audio/lesson_20.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=No+Wasabi' },
    { id: 21, title: 'Describing where you are', japanese: '時計台の中にいます', romaji: 'Tokeidai no naka ni imasu', translation: "I'm in the clock tower.", audioSrc: '/audio/lesson_21.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Inside' },
    { id: 22, title: 'Inviting someone to do something together -- Part 1', japanese: '写真を撮りましょう', romaji: 'Shashin o torimashō', translation: "Let's take a photo.", audioSrc: '/audio/lesson_22.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Photo' },
    { id: 23, title: 'Saying what you like', japanese: '私はこのねこが好きです', romaji: 'Watashi wa kono neko ga suki desu', translation: 'I like this cat.', audioSrc: '/audio/lesson_23.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Like' },
    { id: 24, title: "Explaining what you can't eat", japanese: '生卵は食べられません', romaji: 'Namatamago wa taberaremasen', translation: "I can't eat raw eggs.", audioSrc: '/audio/lesson_24.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Cannot+Eat' },
    { id: 25, title: "Saying you're not feeling well", japanese: 'のどが痛いんです', romaji: 'Nodo ga itai n desu', translation: 'My throat hurts.', audioSrc: '/audio/lesson_25.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Sick' },
    { id: 26, title: 'Expressing multiple impressions -- Part 1', japanese: 'この卵焼き、甘くておいしいです', romaji: 'Kono tamagoyaki, amakute oishii desu', translation: 'This Japanese omelet is sweet and delicious.', audioSrc: '/audio/lesson_26.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Delicious' },
    { id: 27, title: 'Asking which one to choose', japanese: 'どれが一番おいしいですか', romaji: 'Dore ga ichiban oishii desu ka', translation: 'Which one is the most tasty?', audioSrc: '/audio/lesson_27.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Choose' },
    { id: 28, title: 'Asking for permission', japanese: '写真を撮ってもいいですか', romaji: 'Shashin o totte mo ii desu ka', translation: 'May I take photos here?', audioSrc: '/audio/lesson_28.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Permission' },
    { id: 29, title: "Saying what you've done", japanese: 'ピアノの演奏を聴きに行きました', romaji: 'Piano no ensō o kiki ni ikimashita', translation: 'I went to listen to a piano recital.', audioSrc: '/audio/lesson_29.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Done' },
    { id: 30, title: 'Expressing a variety of past and future actions', japanese: '一緒に歌ったり、おどったりしました', romaji: 'Issho ni utattari, odottari shimashita', translation: 'We sang songs and danced together.', audioSrc: '/audio/lesson_30.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Actions' },
    { id: 31, title: 'Inviting someone to do something together -- Part 2', japanese: '一緒に行きませんか', romaji: 'Issho ni ikimasen ka', translation: "Why don't we all go together?", audioSrc: '/audio/lesson_31.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Together' },
    { id: 32, title: 'Asking how to get to your destination', japanese: '忍者博物館まで、どう行ったらいいですか', romaji: 'Ninja hakubutsukan made, dō ittara ii desu ka', translation: 'How can I get to the Ninja Museum?', audioSrc: '/audio/lesson_32.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=How+to+Go' },
    { id: 33, title: 'Asking how long something will take', japanese: 'どのくらい待ちますか', romaji: 'Dono kurai machimasu ka', translation: 'How long does it take to get in?', audioSrc: '/audio/lesson_33.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=How+Long' },
    { id: 34, title: 'Saying what you’ve experienced', japanese: '読んだことあります', romaji: 'Yonda koto arimasu', translation: "I've read it.", audioSrc: '/audio/lesson_34.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Experienced' },
    { id: 35, title: 'Expressing past or future actions in sequence', japanese: '大涌谷に行って、黒たまごが食べたいです', romaji: 'Ōwakudani ni itte, kuro-tamago ga tabetai desu', translation: 'I want to go to Owakudani and then eat a black egg.', audioSrc: '/audio/lesson_35.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Sequence' },
    { id: 36, title: 'Asking about the time', japanese: 'お風呂は何時から何時までですか', romaji: 'Ofuro wa nan-ji kara nan-ji made desu ka', translation: 'From what time to what time can we use the bath?', audioSrc: '/audio/lesson_36.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Time' },
    { id: 37, title: 'Saying something is wrong', japanese: 'テレビがつかないんですが・・・', romaji: 'Terebi ga tsukanai n desu ga...', translation: "The TV won't turn on...", audioSrc: '/audio/lesson_37.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Wrong' },
    { id: 38, title: 'Comparing two things', japanese: '外のほうがいいです', romaji: 'Soto no hō ga ii desu', translation: 'I prefer outside.', audioSrc: '/audio/lesson_38.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Compare' },
    { id: 39, title: 'Describing a mistake you’ve made', japanese: '財布を落としてしまいました', romaji: 'Saifu o otoshite shimaimashita', translation: 'I lost my wallet.', audioSrc: '/audio/lesson_39.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Mistake' },
    { id: 40, title: 'Explaining the reason', japanese: '初めてだったから、びっくりしました', romaji: 'Hajimete datta kara, bikkuri shimashita', translation: 'Since it was my first earthquake, I was startled.', audioSrc: '/audio/lesson_40.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Reason' },
    { id: 41, title: 'Asking whether something you want to do is possible', japanese: 'チケットを買うことができますか', romaji: 'Chiketto o kau koto ga dekimasu ka', translation: 'Can we buy tickets?', audioSrc: '/audio/lesson_41.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Possible' },
    { id: 42, title: 'Expressing your intent or plans', japanese: '悠輝さんに渡すつもりです', romaji: 'Yūki-san ni watasu tsumori desu', translation: "I'm going to give them to Yuuki-san.", audioSrc: '/audio/lesson_42.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Plans' },
    { id: 43, title: 'Expressing impressions of what you see', japanese: '元気そうですね', romaji: 'Genki sō desu ne', translation: 'You look well.', audioSrc: '/audio/lesson_43.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Impressions' },
    { id: 44, title: "Telling someone what you've heard", japanese: 'またコンサートがあるそうです', romaji: 'Mata konsāto ga aru sō desu', translation: "I've heard he's giving another recital.", audioSrc: '/audio/lesson_44.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Heard' },
    { id: 45, title: 'Making a request politely', japanese: '日本語をチェックしてもらえませんか', romaji: 'Nihongo o chekku shite moraemasen ka', translation: 'Would you check the Japanese in my email?', audioSrc: '/audio/lesson_45.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Request' },
    { id: 46, title: 'Expressing multiple impressions -- Part 2', japanese: '小さいけどきれいですね', romaji: 'Chiisai kedo kirei desu ne', translation: "It's small but beautiful.", audioSrc: '/audio/lesson_46.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Beautiful' },
    { id: 47, title: 'Asking how to do something', japanese: 'どうやってするんですか', romaji: 'Dōyatte suru n desu ka', translation: 'How do you do it?', audioSrc: '/audio/lesson_47.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=How' },
    { id: 48, title: 'Saying what you want to do in the future', japanese: '卒業したら、日本で働きたいです', romaji: 'Sotsugyō shitara, Nihon de hatarakitai desu', translation: 'When I graduate, I want to work in Japan.', audioSrc: '/audio/lesson_48.mp3', imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Future' },
    {
        id: 49,
        title: "Expressing your feelings to someone",
        japanese: "あなたのことが好きです",
        romaji: 'Anata no koto ga suki desu',
        translation: "I like you.",
        audioSrc: "/audio/lesson_49.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Feelings',
        keyPhraseExplanation: {
            summary: "To express affection, you can say 'X のことが好きです' (X no koto ga suki desu). 'のこと' (no koto) softens the statement, making it sound more natural and thoughtful than just 'X が好きです'.",
            grammarPoint: "'好きです' (suki desu) is used for things or people you like. It's technically a 'na-adjective', not a verb, so it's often preceded by the particle 'が' (ga)."
        },
        skit: [
            { character: 'Yuki', japanese: '健太さん、あの。。。', romaji: 'Kenta-san, ano...', translation: 'Kenta, um...' },
            { character: 'Yuki', japanese: 'あなたのことが好きです。', romaji: 'Anata no koto ga suki desu.', translation: 'I like you.' },
            { character: 'Kenta', japanese: 'えっ？僕も、雪さんのことが好きです。', romaji: 'E? Boku mo, Yuki-san no koto ga suki desu.', translation: 'What? I like you too, Yuki.' },
        ],
        vocabulary: [
            { japanese: 'あなた', romaji: 'anata', translation: 'you' },
            { japanese: 'のこと', romaji: 'no koto', translation: '(softens the statement of liking)' },
            { japanese: '好きです', romaji: 'suki desu', translation: 'like' },
        ]
    },
    {
        id: 50,
        title: "Talking about your preferences",
        japanese: "猫のほうが犬より好きです",
        romaji: 'Neko no hō ga inu yori suki desu',
        translation: "I like cats more than dogs.",
        audioSrc: "/audio/lesson_50.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Preferences',
        keyPhraseExplanation: {
            summary: "To compare two things, use the pattern 'A のほうが B より [adjective] です' (A no hou ga B yori [adjective] desu). This means 'A is more [adjective] than B'.",
            grammarPoint: "'のほうが' (no hou ga) marks the preferred item, while 'より' (yori) marks the item it's being compared to."
        },
        skit: [
            { character: 'Maria', japanese: '犬と猫、どっちが好きですか。', romaji: 'Inu to neko, docchi ga suki desu ka.', translation: 'Which do you like, dogs or cats?' },
            { character: 'David', japanese: 'そうですね。。。猫のほうが犬より好きです。', romaji: 'Sou desu ne... Neko no hou ga inu yori suki desu.', translation: 'Let me see... I like cats more than dogs.' },
        ],
        vocabulary: [
            { japanese: '猫', romaji: 'neko', translation: 'cat' },
            { japanese: '犬', romaji: 'inu', translation: 'dog' },
            { japanese: 'のほうが', romaji: 'no hou ga', translation: 'more than (marks preferred item)' },
            { japanese: 'より', romaji: 'yori', translation: 'than' },
        ]
    },
    {
        id: 51,
        title: "Apologizing",
        japanese: "遅れてすみません",
        romaji: 'Okurete sumimasen',
        translation: "I'm sorry for being late.",
        audioSrc: "/audio/lesson_51.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Sorry',
        keyPhraseExplanation: {
            summary: "To apologize for an action, you can use the te-form of a verb followed by 'すみません' (sumimasen). '遅れて' (okurete) is the te-form of '遅れます' (okuremasu), which means 'to be late'.",
            grammarPoint: "'すみません' (sumimasen) is a versatile apology, also used to get someone's attention (like 'excuse me') or to say 'thank you' for a favor."
        },
        skit: [
            { character: 'Tanaka', japanese: '山田さん、遅れてすみません。', romaji: 'Yamada-san, okurete sumimasen.', translation: 'Mr. Yamada, I\'m sorry for being late.' },
            { character: 'Yamada', japanese: '大丈夫ですよ。さあ、始めましょう。', romaji: 'Daijoubu desu yo. Saa, hajimemashou.', translation: 'It\'s okay. Well then, let\'s begin.' },
        ],
        vocabulary: [
            { japanese: '遅れる', romaji: 'okureru', translation: 'to be late' },
            { japanese: 'すみません', romaji: 'sumimasen', translation: 'I\'m sorry / excuse me' },
            { japanese: '大丈夫', romaji: 'daijoubu', translation: 'okay / alright' },
        ]
    },
    {
        id: 52,
        title: "Asking for a favor",
        japanese: "手伝っていただけませんか",
        romaji: 'Tetsudatte itadakemasen ka',
        translation: "Could you please help me?",
        audioSrc: "/audio/lesson_52.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Favor',
        keyPhraseExplanation: {
            summary: "A very polite way to ask for a favor is to use the te-form of a verb followed by 'いただけませんか' (itadakemasen ka).",
            grammarPoint: "This phrase is the negative potential form of 'いただく' (itadaku), a humble verb for 'to receive'. It literally means 'Could I not receive the favor of you doing [verb]?' which is a very indirect and polite request."
        },
        skit: [
            { character: 'Tourist', japanese: 'すみません、この荷物、重くて。。。少し手伝っていただけませんか。', romaji: 'Sumimasen, kono nimotsu, omokute... sukoshi tetsudatte itadakemasen ka.', translation: 'Excuse me, this luggage is heavy... Could you please help me a little?' },
            { character: 'Passerby', japanese: 'はい、いいですよ。', romaji: 'Hai, ii desu yo.', translation: 'Yes, of course.' },
        ],
        vocabulary: [
            { japanese: '手伝う', romaji: 'tetsudau', translation: 'to help' },
            { japanese: 'いただけませんか', romaji: 'itadakemasen ka', translation: 'could you please...?' },
            { japanese: '荷物', romaji: 'nimotsu', translation: 'luggage' },
            { japanese: '重い', romaji: 'omoi', translation: 'heavy' },
        ]
    },
    {
        id: 53,
        title: "Telling someone what you can do",
        japanese: "私は漢字を読むことができます",
        romaji: 'Watashi wa kanji o yomu koto ga dekimasu',
        translation: "I can read Kanji.",
        audioSrc: "/audio/lesson_53.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Can+Do',
        keyPhraseExplanation: {
            summary: "To say you can do something, use the pattern '[dictionary form of verb] + ことができます' (koto ga dekimasu).",
            grammarPoint: "'こと' (koto) turns the verb into a noun phrase (e.g., 'the act of reading'), and 'ができます' (ga dekimasu) means 'am able to do'. So, literally, 'The act of reading Kanji is possible for me.'"
        },
        skit: [
            { character: 'Teacher', japanese: 'マリアさん、漢字は難しいですか。', romaji: 'Maria-san, kanji wa muzukashii desu ka.', translation: 'Maria, is Kanji difficult?' },
            { character: 'Maria', japanese: 'はい、でも、簡単な漢字を読むことができます。', romaji: 'Hai, demo, kantan na kanji o yomu koto ga dekimasu.', translation: 'Yes, but I can read simple Kanji.' },
        ],
        vocabulary: [
            { japanese: '漢字', romaji: 'kanji', translation: 'Kanji characters' },
            { japanese: '読む', romaji: 'yomu', translation: 'to read' },
            { japanese: 'ことができます', romaji: 'koto ga dekimasu', translation: 'can do' },
            { japanese: '簡単', romaji: 'kantan', translation: 'simple' },
        ]
    },
    {
        id: 54,
        title: "Describing a state or an action",
        japanese: "窓が開いています",
        romaji: 'Mado ga aite imasu',
        translation: "The window is open.",
        audioSrc: "/audio/lesson_54.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=State',
        keyPhraseExplanation: {
            summary: "The pattern '[verb in te-form] + います' (imasu) can describe an ongoing action (I am eating) or a state that resulted from a past action.",
            grammarPoint: "Here, '開いています' (aite imasu) means the window is in a state of being open because someone opened it earlier. '開きます' (akimasu) is an intransitive verb meaning 'to open (by itself)'."
        },
        skit: [
            { character: 'Mother', japanese: 'あれ、ちょっと寒いですね。', romaji: 'Are, chotto samui desu ne.', translation: 'Oh, it\'s a little cold.' },
            { character: 'Child', japanese: 'あっ、窓が開いていますよ。', romaji: 'A, mado ga aite imasu yo.', translation: 'Ah, the window is open.' },
        ],
        vocabulary: [
            { japanese: '窓', romaji: 'mado', translation: 'window' },
            { japanese: '開く', romaji: 'aku', translation: 'to open (intransitive)' },
            { japanese: '〜ています', romaji: '-te imasu', translation: '(indicates a state)' },
            { japanese: '寒い', romaji: 'samui', translation: 'cold' },
        ]
    },
    {
        id: 55,
        title: "Asking for an explanation",
        japanese: "これはどういう意味ですか",
        romaji: 'Kore wa dōiu imi desu ka',
        translation: "What does this mean?",
        audioSrc: "/audio/lesson_55.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Meaning',
        keyPhraseExplanation: {
            summary: "To ask for the meaning of a word, phrase, or sign, you can point to it and say 'これはどういう意味ですか' (Kore wa douiu imi desu ka).",
            grammarPoint: "'どういう' (douiu) means 'what kind of' or 'what sort of', so you are asking 'What kind of meaning is this?' '意味' (imi) means 'meaning'."
        },
        skit: [
            { character: 'Student', japanese: '先生、この漢字。。。これはどういう意味ですか。', romaji: 'Sensei, kono kanji... kore wa douiu imi desu ka.', translation: 'Teacher, this kanji... what does this mean?' },
            { character: 'Teacher', japanese: 'ああ、それは「愛」です。「Love」という意味ですよ。', romaji: 'Aa, sore wa "ai" desu. "Love" to iu imi desu yo.', translation: 'Ah, that is "ai". It means "love".' },
        ],
        vocabulary: [
            { japanese: 'これ', romaji: 'kore', translation: 'this' },
            { japanese: 'どういう', romaji: 'douiu', translation: 'what kind of' },
            { japanese: '意味', romaji: 'imi', translation: 'meaning' },
            { japanese: '先生', romaji: 'sensei', translation: 'teacher' },
        ]
    },
    {
        id: 56,
        title: "Explaining how to do something",
        japanese: "まず、このボタンを押します",
        romaji: 'Mazu, kono botan o oshimasu',
        translation: "First, you press this button.",
        audioSrc: "/audio/lesson_56.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=How+To',
        keyPhraseExplanation: {
            summary: "To explain a sequence of actions, you can start with 'まず' (mazu), which means 'first' or 'to begin with'. The verb is in its polite '-masu' form.",
            grammarPoint: "After 'まず', you can continue the sequence with words like '次に' (tsugi ni) for 'next', and '最後に' (saigo ni) for 'finally'."
        },
        skit: [
            { character: 'Clerk', japanese: '切符の買い方ですか。まず、このボタンを押します。', romaji: 'Kippu no kaikata desu ka. Mazu, kono botan o oshimasu.', translation: 'How to buy a ticket? First, you press this button.' },
            { character: 'Customer', japanese: 'はい、分かりました。', romaji: 'Hai, wakarimashita.', translation: 'Okay, I understand.' },
        ],
        vocabulary: [
            { japanese: 'まず', romaji: 'mazu', translation: 'first' },
            { japanese: 'この', romaji: 'kono', translation: 'this' },
            { japanese: 'ボタン', romaji: 'botan', translation: 'button' },
            { japanese: '押します', romaji: 'oshimasu', translation: 'to press' },
        ]
    },
    {
        id: 57,
        title: "Talking about your hopes for the future",
        japanese: "医者になりたいです",
        romaji: 'Isha ni naritai desu',
        translation: "I want to become a doctor.",
        audioSrc: "/audio/lesson_57.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Hopes',
        keyPhraseExplanation: {
            summary: "To say you want to become something, use the pattern '[Noun] に なりたいです' (ni naritai desu).",
            grammarPoint: "This combines the particle 'に' (ni) with the '-tai' form of the verb 'なります' (narimasu), which means 'to become'. The '-tai' form expresses desire ('want to do')."
        },
        skit: [
            { character: 'Father', japanese: '大きくなったら、何になりたいですか。', romaji: 'Ookiku nattara, nani ni naritai desu ka.', translation: 'What do you want to be when you grow up?' },
            { character: 'Child', japanese: '医者になりたいです！', romaji: 'Isha ni naritai desu!', translation: 'I want to become a doctor!' },
        ],
        vocabulary: [
            { japanese: '医者', romaji: 'isha', translation: 'doctor' },
            { japanese: 'になります', romaji: 'ni narimasu', translation: 'to become' },
            { japanese: '〜たいです', romaji: '-tai desu', translation: 'want to...' },
            { japanese: '大きい', romaji: 'ookii', translation: 'big' },
        ]
    },
    {
        id: 58,
        title: "Telling people what you've decided to do",
        japanese: "来年、日本に留学することにしました",
        romaji: 'Rainen, Nihon ni ryūgaku suru koto ni shimashita',
        translation: "I've decided to study abroad in Japan next year.",
        audioSrc: "/audio/lesson_58.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Decided',
        keyPhraseExplanation: {
            summary: "To state a decision you have made, use the pattern '[dictionary form of verb] + ことにしました' (koto ni shimashita).",
            grammarPoint: "This phrase indicates a conscious decision made by the speaker. 'ことにします' (koto ni shimasu) is used when you are making the decision at the moment of speaking."
        },
        skit: [
            { character: 'Yuki', japanese: '実は、来年、日本に留学することにしました。', romaji: 'Jitsu wa, rainen, Nihon ni ryuugaku suru koto ni shimashita.', translation: 'Actually, I\'ve decided to study abroad in Japan next year.' },
            { character: 'Ken', japanese: 'へえ、すごいですね！頑張ってください。', romaji: 'Hee, sugoi desu ne! Ganbatte kudasai.', translation: 'Wow, that\'s amazing! Good luck.' },
        ],
        vocabulary: [
            { japanese: '来年', romaji: 'rainen', translation: 'next year' },
            { japanese: '留学する', romaji: 'ryuugaku suru', translation: 'to study abroad' },
            { japanese: '〜ことにしました', romaji: '-koto ni shimashita', translation: 'decided to...' },
            { japanese: '頑張って', romaji: 'ganbatte', translation: 'good luck / do your best' },
        ]
    },
    {
        id: 59,
        title: "Saying what you think might happen",
        japanese: "明日は雨が降るかもしれません",
        romaji: 'Ashita wa ame ga furu kamoshiremasen',
        translation: "It might rain tomorrow.",
        audioSrc: "/audio/lesson_59.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Might+Happen',
        keyPhraseExplanation: {
            summary: "To express possibility or uncertainty, you can add 'かもしれません' (kamoshiremasen) to the plain form of a verb or adjective.",
            grammarPoint: "This phrase conveys a sense of 'maybe' or 'it might be'. It's a useful way to talk about the future, like weather forecasts or plans that aren't confirmed."
        },
        skit: [
            { character: 'Aki', japanese: '明日のピクニック、晴れるかな。', romaji: 'Ashita no pikunikku, hareru ka na.', translation: 'I wonder if it will be sunny for our picnic tomorrow.' },
            { character: 'Haru', japanese: 'うーん、天気予報では、雨が降るかもしれません。', romaji: 'Uun, tenki yohou de wa, ame ga furu kamoshiremasen.', translation: 'Hmm, the weather forecast says it might rain.' },
        ],
        vocabulary: [
            { japanese: '明日', romaji: 'ashita', translation: 'tomorrow' },
            { japanese: '雨が降る', romaji: 'ame ga furu', translation: 'to rain' },
            { japanese: '〜かもしれません', romaji: '-kamoshiremasen', translation: 'might / maybe' },
            { japanese: '天気予報', romaji: 'tenki yohou', translation: 'weather forecast' },
        ]
    },
    {
        id: 60,
        title: "Describing a change",
        japanese: "日本語が上手になりました",
        romaji: 'Nihongo ga jōzu ni narimashita',
        translation: "I have become good at Japanese.",
        audioSrc: "/audio/lesson_60.mp3",
        imageSrc: 'https://placehold.co/600x400/0f172a/e2e8f0?text=Change',
        keyPhraseExplanation: {
            summary: "To describe a change that has occurred, use the pattern '[Noun/Adjective] + になりました' (ni narimashita).",
            grammarPoint: "'なりました' (narimashita) is the past tense of 'なります' (narimasu), meaning 'to become'. For na-adjectives like '上手' (jouzu), you add 'に' (ni) before it. For i-adjectives, you change the final 'い' (i) to 'く' (ku) (e.g., 寒くなりました - samuku narimashita - it became cold)."
        },
        skit: [
            { character: 'Sato', japanese: 'トムさん、最近、日本語が上手になりましたね。', romaji: 'Tomu-san, saikin, Nihongo ga jouzu ni narimashita ne.', translation: 'Tom, your Japanese has become good recently.' },
            { character: 'Tom', japanese: '本当ですか？嬉しいです。', romaji: 'Hontou desu ka? Ureshii desu.', translation: 'Really? I\'m happy to hear that.' },
        ],
        vocabulary: [
            { japanese: '日本語', romaji: 'Nihongo', translation: 'Japanese language' },
            { japanese: '上手', romaji: 'jouzu', translation: 'good at / skilled' },
            { japanese: 'になりました', romaji: 'ni narimashita', translation: 'became / have become' },
            { japanese: '最近', romaji: 'saikin', translation: 'recently' },
        ]
    },
];
