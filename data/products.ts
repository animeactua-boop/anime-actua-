export interface Product {
    id: string;
    title: string;
    description: string;
    price: string;
    coverUrl: string;
    affiliateLink: string;
    category: 'Figure' | 'Apparel' | 'Accessory' | 'Home' | 'Collectible';
    keywords: string[];
    rating?: number;
    reviews?: number;
    asin?: string;
    slug: string;
}

export const createAffiliateLink = (asin: string) => {
    return `https://www.amazon.com/dp/${asin}?tag=lahcenaitbens-20`;
};

export const products: Product[] = [
    {
        "id": "prod-1",
        "title": "How to Draw Anime and Manga for Beginners: Learn to Draw Awesome Anime and Manga Characters - A Step",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.22",
        "coverUrl": "/images/products/how-to-draw-anime-and-manga-for-beginners-learn-to.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09ZCTWDH8?tag=lahcenaitbens-20",
        "asin": "B09ZCTWDH8",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "how to draw anime and manga for beginners learn to"
        ],
        "rating": 4.8,
        "reviews": 385,
        "slug": "how-to-draw-anime-and-manga-for-beginners-learn-to"
    },
    {
        "id": "prod-2",
        "title": "LEGO ONE Piece The Going Merry Pirate Ship Building Blocks - Pretend Play Adventure Toy for Boys &am",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$139.80",
        "coverUrl": "/images/products/lego-one-piece-the-going-merry-pirate-ship-buildin.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DRW5PCC3?tag=lahcenaitbens-20",
        "asin": "B0DRW5PCC3",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "lego one piece the going merry pirate ship buildin"
        ],
        "rating": 4.8,
        "reviews": 849,
        "slug": "lego-one-piece-the-going-merry-pirate-ship-buildin"
    },
    {
        "id": "prod-3",
        "title": "AIHYING Cat Night Light Cute Night Light - Anime Charater 16 Color Change Decor Kitty Lamp with Remo",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.99",
        "coverUrl": "/images/products/aihying-cat-night-light-cute-night-light-anime-cha.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CZ7ZP44X?tag=lahcenaitbens-20",
        "asin": "B0CZ7ZP44X",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "aihying cat night light cute night light anime cha"
        ],
        "rating": 4.8,
        "reviews": 993,
        "slug": "aihying-cat-night-light-cute-night-light-anime-cha"
    },
    {
        "id": "prod-4",
        "title": "Berserk Deluxe Volume 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$26.63",
        "coverUrl": "/images/products/berserk-deluxe-volume-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506711987?tag=lahcenaitbens-20",
        "asin": "1506711987",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk deluxe volume 1"
        ],
        "rating": 4.8,
        "reviews": 1044,
        "slug": "berserk-deluxe-volume-1"
    },
    {
        "id": "prod-5",
        "title": "Berserk Deluxe Volume 3",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.06",
        "coverUrl": "/images/products/berserk-deluxe-volume-3.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506712002?tag=lahcenaitbens-20",
        "asin": "1506712002",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk deluxe volume 3"
        ],
        "rating": 4.8,
        "reviews": 1089,
        "slug": "berserk-deluxe-volume-3"
    },
    {
        "id": "prod-6",
        "title": "The Master Guide to Drawing Anime: How to Draw Original Characters from Simple Templates – A How to ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$12.40",
        "coverUrl": "/images/products/the-master-guide-to-drawing-anime-how-to-draw-orig.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1936096862?tag=lahcenaitbens-20",
        "asin": "1936096862",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the master guide to drawing anime how to draw orig"
        ],
        "rating": 4.8,
        "reviews": 372,
        "slug": "the-master-guide-to-drawing-anime-how-to-draw-orig"
    },
    {
        "id": "prod-7",
        "title": "Berserk Deluxe Volume 4",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$24.76",
        "coverUrl": "/images/products/berserk-deluxe-volume-4.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506715214?tag=lahcenaitbens-20",
        "asin": "1506715214",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk deluxe volume 4"
        ],
        "rating": 4.8,
        "reviews": 901,
        "slug": "berserk-deluxe-volume-4"
    },
    {
        "id": "prod-8",
        "title": "Demon Slayer: Kimetsu no Yaiba, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$6.71",
        "coverUrl": "/images/products/demon-slayer-kimetsu-no-yaiba-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974700526?tag=lahcenaitbens-20",
        "asin": "1974700526",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "demon slayer kimetsu no yaiba vol 1"
        ],
        "rating": 4.8,
        "reviews": 783,
        "slug": "demon-slayer-kimetsu-no-yaiba-vol-1"
    },
    {
        "id": "prod-9",
        "title": "LEGO ONE Piece Windmill Village Hut Building Blocks - Pretend Play Building Toy for Boys &amp; Girls",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/lego-one-piece-windmill-village-hut-building-block.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DRW4WND2?tag=lahcenaitbens-20",
        "asin": "B0DRW4WND2",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "lego one piece windmill village hut building block"
        ],
        "rating": 4.8,
        "reviews": 924,
        "slug": "lego-one-piece-windmill-village-hut-building-block"
    },
    {
        "id": "prod-10",
        "title": "Tamagotchi Nano x Hello Kitty - Red",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.99",
        "coverUrl": "/images/products/tamagotchi-nano-x-hello-kitty-red.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CZYY7GYW?tag=lahcenaitbens-20",
        "asin": "B0CZYY7GYW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "tamagotchi nano x hello kitty red"
        ],
        "rating": 4.8,
        "reviews": 435,
        "slug": "tamagotchi-nano-x-hello-kitty-red"
    },
    {
        "id": "prod-11",
        "title": "One Piece: East Blue 1-2-3",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$11.31",
        "coverUrl": "/images/products/one-piece-east-blue-1-2-3.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421536250?tag=lahcenaitbens-20",
        "asin": "1421536250",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "one piece east blue 1 2 3"
        ],
        "rating": 4.8,
        "reviews": 1028,
        "slug": "one-piece-east-blue-1-2-3"
    },
    {
        "id": "prod-12",
        "title": "Funko Pop Animation: Jujutsu Kaisen - Satoru Gojo - Collectable Vinyl Figure - Gift Idea - Official ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-pop-animation-jujutsu-kaisen-satoru-gojo-col.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09HLBVD56?tag=lahcenaitbens-20",
        "asin": "B09HLBVD56",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation jujutsu kaisen satoru gojo col"
        ],
        "rating": 4.8,
        "reviews": 440,
        "slug": "funko-pop-animation-jujutsu-kaisen-satoru-gojo-col"
    },
    {
        "id": "prod-13",
        "title": "Berserk Deluxe Volume 5",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$34.49",
        "coverUrl": "/images/products/berserk-deluxe-volume-5.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506715222?tag=lahcenaitbens-20",
        "asin": "1506715222",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk deluxe volume 5"
        ],
        "rating": 4.8,
        "reviews": 1053,
        "slug": "berserk-deluxe-volume-5"
    },
    {
        "id": "prod-14",
        "title": "My Hero Academia, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$6.60",
        "coverUrl": "/images/products/my-hero-academia-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421582694?tag=lahcenaitbens-20",
        "asin": "1421582694",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia vol 1"
        ],
        "rating": 4.8,
        "reviews": 921,
        "slug": "my-hero-academia-vol-1"
    },
    {
        "id": "prod-15",
        "title": "One Piece: East Blue 4-5-6",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.01",
        "coverUrl": "/images/products/one-piece-east-blue-4-5-6.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421536269?tag=lahcenaitbens-20",
        "asin": "1421536269",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "one piece east blue 4 5 6"
        ],
        "rating": 4.8,
        "reviews": 658,
        "slug": "one-piece-east-blue-4-5-6"
    },
    {
        "id": "prod-16",
        "title": "Dark Knight Trilogy Collection (UHD/BD) (4K Ultra HD)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$29.49",
        "coverUrl": "/images/products/dark-knight-trilogy-collection-uhd-bd-4k-ultra-hd.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0774D6HBB?tag=lahcenaitbens-20",
        "asin": "B0774D6HBB",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "dark knight trilogy collection uhd bd 4k ultra hd"
        ],
        "rating": 4.8,
        "reviews": 375,
        "slug": "dark-knight-trilogy-collection-uhd-bd-4k-ultra-hd"
    },
    {
        "id": "prod-17",
        "title": "Wicked Collector’s Edition: The Life and Times of the Wicked Witch of the West (Wicked Years, 1)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$19.12",
        "coverUrl": "/images/products/wicked-collector-s-edition-the-life-and-times-of-t.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0063391082?tag=lahcenaitbens-20",
        "asin": "0063391082",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "wicked collector s edition the life and times of t"
        ],
        "rating": 4.8,
        "reviews": 221,
        "slug": "wicked-collector-s-edition-the-life-and-times-of-t"
    },
    {
        "id": "prod-18",
        "title": "Funko Bitty Pop! One Piece - Monkey D. Luffy, Roronoa Zoro, Axe Hand Morgan, and A Surprise Mystery ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-bitty-pop-one-piece-monkey-d-luffy-roronoa-z.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DSWDQX45?tag=lahcenaitbens-20",
        "asin": "B0DSWDQX45",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko bitty pop one piece monkey d luffy roronoa z"
        ],
        "rating": 4.8,
        "reviews": 718,
        "slug": "funko-bitty-pop-one-piece-monkey-d-luffy-roronoa-z"
    },
    {
        "id": "prod-19",
        "title": "Funko Pop Games: Pokemon - Charizard 3.75 Inches - Collectable Vinyl Figure - Gift Idea - Official M",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-pop-games-pokemon-charizard-3-75-inches-coll.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08XC6PKY8?tag=lahcenaitbens-20",
        "asin": "B08XC6PKY8",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop games pokemon charizard 3 75 inches coll"
        ],
        "rating": 4.8,
        "reviews": 1088,
        "slug": "funko-pop-games-pokemon-charizard-3-75-inches-coll"
    },
    {
        "id": "prod-20",
        "title": "Berserk Deluxe Volume 6",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$40.46",
        "coverUrl": "/images/products/berserk-deluxe-volume-6.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506715230?tag=lahcenaitbens-20",
        "asin": "1506715230",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk deluxe volume 6"
        ],
        "rating": 4.8,
        "reviews": 875,
        "slug": "berserk-deluxe-volume-6"
    },
    {
        "id": "prod-21",
        "title": "WANIDEA Cute Chibi Flame Lamp, Anime Cozy Lights, Retro Rechargeable Night Light, Decor, Cute Desk A",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.99",
        "coverUrl": "/images/products/wanidea-cute-chibi-flame-lamp-anime-cozy-lights-re.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CST6LXY7?tag=lahcenaitbens-20",
        "asin": "B0CST6LXY7",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "wanidea cute chibi flame lamp anime cozy lights re"
        ],
        "rating": 4.8,
        "reviews": 491,
        "slug": "wanidea-cute-chibi-flame-lamp-anime-cozy-lights-re"
    },
    {
        "id": "prod-22",
        "title": "Demon Slayer: Kimetsu no Yaiba: The Official Coloring Book",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/demon-slayer-kimetsu-no-yaiba-the-official-colorin.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974729117?tag=lahcenaitbens-20",
        "asin": "1974729117",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "demon slayer kimetsu no yaiba the official colorin"
        ],
        "rating": 4.8,
        "reviews": 906,
        "slug": "demon-slayer-kimetsu-no-yaiba-the-official-colorin"
    },
    {
        "id": "prod-23",
        "title": "Bandai Namco Ultimate Legends - Demon Slayer - Tanjiro 5\" Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$17.97",
        "coverUrl": "/images/products/bandai-namco-ultimate-legends-demon-slayer-tanjiro.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0B8NPVVC5?tag=lahcenaitbens-20",
        "asin": "B0B8NPVVC5",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai namco ultimate legends demon slayer tanjiro"
        ],
        "rating": 4.8,
        "reviews": 584,
        "slug": "bandai-namco-ultimate-legends-demon-slayer-tanjiro"
    },
    {
        "id": "prod-24",
        "title": "LEGO ONE PIECE Battle at Arlong Park Building Blocks - Pretend Play Building Toy for Boys &amp; Girl",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$79.80",
        "coverUrl": "/images/products/lego-one-piece-battle-at-arlong-park-building-bloc.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DRW4997B?tag=lahcenaitbens-20",
        "asin": "B0DRW4997B",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "lego one piece battle at arlong park building bloc"
        ],
        "rating": 4.8,
        "reviews": 159,
        "slug": "lego-one-piece-battle-at-arlong-park-building-bloc"
    },
    {
        "id": "prod-25",
        "title": "Bandai Namco - Dragon Ball Super - Goku Ultra Instinct, Dragon Ball Evolve 5\" Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/bandai-namco-dragon-ball-super-goku-ultra-instinct.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B088JPLPBT?tag=lahcenaitbens-20",
        "asin": "B088JPLPBT",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai namco dragon ball super goku ultra instinct"
        ],
        "rating": 4.8,
        "reviews": 647,
        "slug": "bandai-namco-dragon-ball-super-goku-ultra-instinct"
    },
    {
        "id": "prod-26",
        "title": "Attack on Titan Season 1 Part 1 Manga Box Set (Attack on Titan Manga Box Sets)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$30.77",
        "coverUrl": "/images/products/attack-on-titan-season-1-part-1-manga-box-set-atta.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1632366991?tag=lahcenaitbens-20",
        "asin": "1632366991",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "attack on titan season 1 part 1 manga box set atta"
        ],
        "rating": 4.8,
        "reviews": 430,
        "slug": "attack-on-titan-season-1-part-1-manga-box-set-atta"
    },
    {
        "id": "prod-27",
        "title": "Bandai Hobby - Gundam: Requiem for Vengeance - #255 Gundam EX (RFV) HG 1/144 Model Kit",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$22.00",
        "coverUrl": "/images/products/bandai-hobby-gundam-requiem-for-vengeance-255-gund.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D5XRF771?tag=lahcenaitbens-20",
        "asin": "B0D5XRF771",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai hobby gundam requiem for vengeance 255 gund"
        ],
        "rating": 4.8,
        "reviews": 193,
        "slug": "bandai-hobby-gundam-requiem-for-vengeance-255-gund"
    },
    {
        "id": "prod-28",
        "title": "Funko Pop! Animation: SPY X Family - Anya Forger - Collectable Vinyl Figure - Gift Idea - Official M",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$7.74",
        "coverUrl": "/images/products/funko-pop-animation-spy-x-family-anya-forger-colle.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DJRYJ2RV?tag=lahcenaitbens-20",
        "asin": "B0DJRYJ2RV",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation spy x family anya forger colle"
        ],
        "rating": 4.8,
        "reviews": 519,
        "slug": "funko-pop-animation-spy-x-family-anya-forger-colle"
    },
    {
        "id": "prod-29",
        "title": "The Jetsons: The Complete Series (DVD)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$7.99",
        "coverUrl": "/images/products/the-jetsons-the-complete-series-dvd.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08GB6Z98S?tag=lahcenaitbens-20",
        "asin": "B08GB6Z98S",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the jetsons the complete series dvd"
        ],
        "rating": 4.8,
        "reviews": 500,
        "slug": "the-jetsons-the-complete-series-dvd"
    },
    {
        "id": "prod-30",
        "title": "Funko Pop Animation: Demon Slayer - Muichiro - (Attack) - 1/6 Odds for Rare Chase Variant - Collecta",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-pop-animation-demon-slayer-muichiro-attack-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98V7WQ6?tag=lahcenaitbens-20",
        "asin": "B0D98V7WQ6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation demon slayer muichiro attack 1"
        ],
        "rating": 4.8,
        "reviews": 801,
        "slug": "funko-pop-animation-demon-slayer-muichiro-attack-1"
    },
    {
        "id": "prod-31",
        "title": "Teenage Mutant Ninja Turtles x Naruto",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/teenage-mutant-ninja-turtles-x-naruto.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DSHRB1CH?tag=lahcenaitbens-20",
        "asin": "B0DSHRB1CH",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "teenage mutant ninja turtles x naruto"
        ],
        "rating": 4.8,
        "reviews": 712,
        "slug": "teenage-mutant-ninja-turtles-x-naruto"
    },
    {
        "id": "prod-32",
        "title": "Total Anime Izuku Midoriya - 6.5-Inch Scale Figure with Swappable Faceplates, Alternate Hands, and E",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/total-anime-izuku-midoriya-6-5-inch-scale-figure-w.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CNKRXFFC?tag=lahcenaitbens-20",
        "asin": "B0CNKRXFFC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "total anime izuku midoriya 6 5 inch scale figure w"
        ],
        "rating": 4.8,
        "reviews": 488,
        "slug": "total-anime-izuku-midoriya-6-5-inch-scale-figure-w"
    },
    {
        "id": "prod-33",
        "title": "Funko POP! Animation: Demon Slayer - Tanjiro with Noodles - Collectable Vinyl Figure - Gift Idea - O",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-demon-slayer-tanjiro-with-nood.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09V85GSKW?tag=lahcenaitbens-20",
        "asin": "B09V85GSKW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation demon slayer tanjiro with nood"
        ],
        "rating": 4.8,
        "reviews": 124,
        "slug": "funko-pop-animation-demon-slayer-tanjiro-with-nood"
    },
    {
        "id": "prod-34",
        "title": "TeeTurtle One Piece Series Reversible Plushie Mystery Box - 3-Inch Mini Two-Sided Blind Box Anime Pl",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/teeturtle-one-piece-series-reversible-plushie-myst.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DPGQRY1S?tag=lahcenaitbens-20",
        "asin": "B0DPGQRY1S",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "teeturtle one piece series reversible plushie myst"
        ],
        "rating": 4.8,
        "reviews": 951,
        "slug": "teeturtle-one-piece-series-reversible-plushie-myst"
    },
    {
        "id": "prod-35",
        "title": "Pop Manga Cute and Creepy Coloring Book",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/pop-manga-cute-and-creepy-coloring-book.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1984858491?tag=lahcenaitbens-20",
        "asin": "1984858491",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "pop manga cute and creepy coloring book"
        ],
        "rating": 4.8,
        "reviews": 716,
        "slug": "pop-manga-cute-and-creepy-coloring-book"
    },
    {
        "id": "prod-36",
        "title": "Bandai Namco Ultimate Legends - Demon Slayer - Inosuke 5\" Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/bandai-namco-ultimate-legends-demon-slayer-inosuke.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0B8NPF89K?tag=lahcenaitbens-20",
        "asin": "B0B8NPF89K",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai namco ultimate legends demon slayer inosuke"
        ],
        "rating": 4.8,
        "reviews": 166,
        "slug": "bandai-namco-ultimate-legends-demon-slayer-inosuke"
    },
    {
        "id": "prod-37",
        "title": "Chainsaw Man Box Set",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/chainsaw-man-box-set.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974741427?tag=lahcenaitbens-20",
        "asin": "1974741427",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "chainsaw man box set"
        ],
        "rating": 4.8,
        "reviews": 653,
        "slug": "chainsaw-man-box-set"
    },
    {
        "id": "prod-38",
        "title": "Funko Pop &amp; Buddy: Jujutsu Kaisen - Megumi Fushiguro with Dogs - Collectable Vinyl Figure - Gift",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-amp-buddy-jujutsu-kaisen-megumi-fushigur.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09HN5JFW9?tag=lahcenaitbens-20",
        "asin": "B09HN5JFW9",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop amp buddy jujutsu kaisen megumi fushigur"
        ],
        "rating": 4.8,
        "reviews": 600,
        "slug": "funko-pop-amp-buddy-jujutsu-kaisen-megumi-fushigur"
    },
    {
        "id": "prod-39",
        "title": "Bandai Namco - Dragon Ball Super - Golden Frieza, Dragon Ball Evolve 5\" Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/bandai-namco-dragon-ball-super-golden-frieza-drago.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B088K2KJ3C?tag=lahcenaitbens-20",
        "asin": "B088K2KJ3C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai namco dragon ball super golden frieza drago"
        ],
        "rating": 4.8,
        "reviews": 625,
        "slug": "bandai-namco-dragon-ball-super-golden-frieza-drago"
    },
    {
        "id": "prod-40",
        "title": "Lash Clusters Kit 60D+80D+100D+200D Individual Spikes Lashes 456PCS 12-18mm Spiky Manga Eyelash Clus",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/lash-clusters-kit-60d-80d-100d-200d-individual-spi.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FD99WDJH?tag=lahcenaitbens-20",
        "asin": "B0FD99WDJH",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "lash clusters kit 60d 80d 100d 200d individual spi"
        ],
        "rating": 4.8,
        "reviews": 332,
        "slug": "lash-clusters-kit-60d-80d-100d-200d-individual-spi"
    },
    {
        "id": "prod-41",
        "title": "Funko Pop Premium: Demon Slayer - Rengoku 9th Form - Collectable Vinyl Figure - Gift Idea - Official",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-premium-demon-slayer-rengoku-9th-form-co.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98TZ8K6?tag=lahcenaitbens-20",
        "asin": "B0D98TZ8K6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop premium demon slayer rengoku 9th form co"
        ],
        "rating": 4.8,
        "reviews": 342,
        "slug": "funko-pop-premium-demon-slayer-rengoku-9th-form-co"
    },
    {
        "id": "prod-42",
        "title": "Funko Pop! Plus: Demon Slayer - Tanjiro Kamado (Dancing Flash) - Collectable Vinyl Figure - Gift Ide",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-pop-plus-demon-slayer-tanjiro-kamado-dancing.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DSWGHVZG?tag=lahcenaitbens-20",
        "asin": "B0DSWGHVZG",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop plus demon slayer tanjiro kamado dancing"
        ],
        "rating": 4.8,
        "reviews": 793,
        "slug": "funko-pop-plus-demon-slayer-tanjiro-kamado-dancing"
    },
    {
        "id": "prod-43",
        "title": "Bandai Namco - Dragon Ball Super - Super Saiyan Broly, Dragon Ball Evolve 5\" Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$12.18",
        "coverUrl": "/images/products/bandai-namco-dragon-ball-super-super-saiyan-broly-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B07W4MQ8TP?tag=lahcenaitbens-20",
        "asin": "B07W4MQ8TP",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai namco dragon ball super super saiyan broly "
        ],
        "rating": 4.8,
        "reviews": 487,
        "slug": "bandai-namco-dragon-ball-super-super-saiyan-broly-"
    },
    {
        "id": "prod-44",
        "title": "AllWenTo 5D Diamond Painting Kit for Kids with Wooden Frame Easy Small Anime Diamond Painting Full D",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.59",
        "coverUrl": "/images/products/allwento-5d-diamond-painting-kit-for-kids-with-woo.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B097ZNT4G2?tag=lahcenaitbens-20",
        "asin": "B097ZNT4G2",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "allwento 5d diamond painting kit for kids with woo"
        ],
        "rating": 4.8,
        "reviews": 460,
        "slug": "allwento-5d-diamond-painting-kit-for-kids-with-woo"
    },
    {
        "id": "prod-45",
        "title": "Princess Mononoke (English Language)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$3.99",
        "coverUrl": "/images/products/princess-mononoke-english-language.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B081F96FMC?tag=lahcenaitbens-20",
        "asin": "B081F96FMC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "princess mononoke english language"
        ],
        "rating": 4.8,
        "reviews": 644,
        "slug": "princess-mononoke-english-language"
    },
    {
        "id": "prod-46",
        "title": "Fullmetal Alchemist Complete Box Set",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$153.99",
        "coverUrl": "/images/products/fullmetal-alchemist-complete-box-set.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421541955?tag=lahcenaitbens-20",
        "asin": "1421541955",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "fullmetal alchemist complete box set"
        ],
        "rating": 4.8,
        "reviews": 232,
        "slug": "fullmetal-alchemist-complete-box-set"
    },
    {
        "id": "prod-47",
        "title": "The Unofficial Studio Ghibli Cookbook: 50+ Delicious Recipes Inspired by Your Favorite Japanese Anim",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.97",
        "coverUrl": "/images/products/the-unofficial-studio-ghibli-cookbook-50-delicious.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1646043294?tag=lahcenaitbens-20",
        "asin": "1646043294",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the unofficial studio ghibli cookbook 50 delicious"
        ],
        "rating": 4.8,
        "reviews": 1061,
        "slug": "the-unofficial-studio-ghibli-cookbook-50-delicious"
    },
    {
        "id": "prod-48",
        "title": "The Anime Chef Cookbook: 75 Iconic Dishes from Your Favorite Anime",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$15.41",
        "coverUrl": "/images/products/the-anime-chef-cookbook-75-iconic-dishes-from-your.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1631068660?tag=lahcenaitbens-20",
        "asin": "1631068660",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the anime chef cookbook 75 iconic dishes from your"
        ],
        "rating": 4.8,
        "reviews": 800,
        "slug": "the-anime-chef-cookbook-75-iconic-dishes-from-your"
    },
    {
        "id": "prod-49",
        "title": "Demon Anime Slayer‌ Stickers for Kids,55PCS Demon Anime Slayer‌ Stickers,Hot Cartoon Vinyl Sticker f",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$8.99",
        "coverUrl": "/images/products/demon-anime-slayer-stickers-for-kids-55pcs-demon-a.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FPKMY13Q?tag=lahcenaitbens-20",
        "asin": "B0FPKMY13Q",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "demon anime slayer stickers for kids 55pcs demon a"
        ],
        "rating": 4.8,
        "reviews": 713,
        "slug": "demon-anime-slayer-stickers-for-kids-55pcs-demon-a"
    },
    {
        "id": "prod-50",
        "title": "Studio Ghibli - Kiki's Delivery Service - 6.5\" Jiji Fluffy Beanbag, Studio Ghibli Plush",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.15",
        "coverUrl": "/images/products/studio-ghibli-kiki-s-delivery-service-6-5-quot-jij.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0BNK49J3Y?tag=lahcenaitbens-20",
        "asin": "B0BNK49J3Y",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "studio ghibli kiki s delivery service 6 5 quot jij"
        ],
        "rating": 4.8,
        "reviews": 1016,
        "slug": "studio-ghibli-kiki-s-delivery-service-6-5-quot-jij"
    },
    {
        "id": "prod-51",
        "title": "Northwest Pokemon Twin Sized Bed in a Bag Set, Pikachu Eevee Charmander Squirtle, Anime Bedding, Kan",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$41.98",
        "coverUrl": "/images/products/northwest-pokemon-twin-sized-bed-in-a-bag-set-pika.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B076YJKD87?tag=lahcenaitbens-20",
        "asin": "B076YJKD87",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "northwest pokemon twin sized bed in a bag set pika"
        ],
        "rating": 4.8,
        "reviews": 329,
        "slug": "northwest-pokemon-twin-sized-bed-in-a-bag-set-pika"
    },
    {
        "id": "prod-52",
        "title": "Funko Bitty POP! Dragon Ball Z, 4-Pack - Gohan, Raditz, Piccolo, and a Surprise Mystery Mini Figure ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$10.39",
        "coverUrl": "/images/products/funko-bitty-pop-dragon-ball-z-4-pack-gohan-raditz-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0BLT8Y5V6?tag=lahcenaitbens-20",
        "asin": "B0BLT8Y5V6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko bitty pop dragon ball z 4 pack gohan raditz "
        ],
        "rating": 4.8,
        "reviews": 1074,
        "slug": "funko-bitty-pop-dragon-ball-z-4-pack-gohan-raditz-"
    },
    {
        "id": "prod-53",
        "title": "How to Draw Cute Anime Stuff: Learn to Draw Adorable Manga Characters in Chibi and Kawaii Styles. Ex",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$15.99",
        "coverUrl": "/images/products/how-to-draw-cute-anime-stuff-learn-to-draw-adorabl.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CG8CQQ43?tag=lahcenaitbens-20",
        "asin": "B0CG8CQQ43",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "how to draw cute anime stuff learn to draw adorabl"
        ],
        "rating": 4.8,
        "reviews": 542,
        "slug": "how-to-draw-cute-anime-stuff-learn-to-draw-adorabl"
    },
    {
        "id": "prod-54",
        "title": "Naruto Advent Calendar 2025 for Kids, Teens, 24 Christmas Countdown Items with Leaf Village Headband",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$21.24",
        "coverUrl": "/images/products/naruto-advent-calendar-2025-for-kids-teens-24-chri.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CZ8ZCGWT?tag=lahcenaitbens-20",
        "asin": "B0CZ8ZCGWT",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "naruto advent calendar 2025 for kids teens 24 chri"
        ],
        "rating": 4.8,
        "reviews": 422,
        "slug": "naruto-advent-calendar-2025-for-kids-teens-24-chri"
    },
    {
        "id": "prod-55",
        "title": "Anime Pop Series 1 5\" Plush, Mystery Unbox Anime Characters, Naruto, Demon Slayer, Bleach and more b",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$6.08",
        "coverUrl": "/images/products/anime-pop-series-1-5-quot-plush-mystery-unbox-anim.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CD8RGJ7C?tag=lahcenaitbens-20",
        "asin": "B0CD8RGJ7C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "anime pop series 1 5 quot plush mystery unbox anim"
        ],
        "rating": 4.8,
        "reviews": 694,
        "slug": "anime-pop-series-1-5-quot-plush-mystery-unbox-anim"
    },
    {
        "id": "prod-56",
        "title": "ABYSTYLE Studio Death Note Detective L SFC Collectible PVC Figure 5.5\" Tall Statue Anime Manga Figur",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$24.79",
        "coverUrl": "/images/products/abystyle-studio-death-note-detective-l-sfc-collect.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B07ZDFD5LC?tag=lahcenaitbens-20",
        "asin": "B07ZDFD5LC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "abystyle studio death note detective l sfc collect"
        ],
        "rating": 4.8,
        "reviews": 303,
        "slug": "abystyle-studio-death-note-detective-l-sfc-collect"
    },
    {
        "id": "prod-57",
        "title": "Funko Pop! Animation: JoJo's Bizarre Adventure - Jotaro Kujo - Collectable Vinyl Figure - Gift Idea ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-pop-animation-jojo-s-bizarre-adventure-jotar.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08HGHPFJL?tag=lahcenaitbens-20",
        "asin": "B08HGHPFJL",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation jojo s bizarre adventure jotar"
        ],
        "rating": 4.8,
        "reviews": 138,
        "slug": "funko-pop-animation-jojo-s-bizarre-adventure-jotar"
    },
    {
        "id": "prod-58",
        "title": "masijssa T13 3D Action Figures Set Titan 13 Action Figure Dummy 3D Printed Robo Multi-Jointed Movabl",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.99",
        "coverUrl": "/images/products/masijssa-t13-3d-action-figures-set-titan-13-action.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DBG9SQX9?tag=lahcenaitbens-20",
        "asin": "B0DBG9SQX9",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "masijssa t13 3d action figures set titan 13 action"
        ],
        "rating": 4.8,
        "reviews": 140,
        "slug": "masijssa-t13-3d-action-figures-set-titan-13-action"
    },
    {
        "id": "prod-59",
        "title": "MCJSGSP Anime Hello Kit Mirror with Light Neon Signs for Wall Decor, Teen Girl Gift，Makeup Mirror ne",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$42.99",
        "coverUrl": "/images/products/mcjsgsp-anime-hello-kit-mirror-with-light-neon-sig.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CLZSSYT8?tag=lahcenaitbens-20",
        "asin": "B0CLZSSYT8",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "mcjsgsp anime hello kit mirror with light neon sig"
        ],
        "rating": 4.8,
        "reviews": 1027,
        "slug": "mcjsgsp-anime-hello-kit-mirror-with-light-neon-sig"
    },
    {
        "id": "prod-60",
        "title": "Berserk Volume 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$2.99",
        "coverUrl": "/images/products/berserk-volume-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B073ZJV2VG?tag=lahcenaitbens-20",
        "asin": "B073ZJV2VG",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk volume 1"
        ],
        "rating": 4.8,
        "reviews": 371,
        "slug": "berserk-volume-1"
    },
    {
        "id": "prod-61",
        "title": "Funko Pop Animation: JJK - Gojo - (Hidden Inv) - Jujutsu Kaisen - Collectable Vinyl Figure - Gift Id",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-jjk-gojo-hidden-inv-jujutsu-ka.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98SMFVS?tag=lahcenaitbens-20",
        "asin": "B0D98SMFVS",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation jjk gojo hidden inv jujutsu ka"
        ],
        "rating": 4.8,
        "reviews": 974,
        "slug": "funko-pop-animation-jjk-gojo-hidden-inv-jujutsu-ka"
    },
    {
        "id": "prod-62",
        "title": "NARUTO SHIPPUDEN: The Official Coloring Book",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$11.21",
        "coverUrl": "/images/products/naruto-shippuden-the-official-coloring-book.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974740935?tag=lahcenaitbens-20",
        "asin": "1974740935",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "naruto shippuden the official coloring book"
        ],
        "rating": 4.8,
        "reviews": 456,
        "slug": "naruto-shippuden-the-official-coloring-book"
    },
    {
        "id": "prod-63",
        "title": "Howl's Moving Castle",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$0.00",
        "coverUrl": "/images/products/howl-s-moving-castle.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B001LFBO1C?tag=lahcenaitbens-20",
        "asin": "B001LFBO1C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "howl s moving castle"
        ],
        "rating": 4.8,
        "reviews": 240,
        "slug": "howl-s-moving-castle"
    },
    {
        "id": "prod-64",
        "title": "How to Draw Anime Manga: The Ultimate Beginner's Simple Guide (Includes Characters, Heads, Eyes, Ana",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$17.25",
        "coverUrl": "/images/products/how-to-draw-anime-manga-the-ultimate-beginner-s-si.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DD7Z3X5N?tag=lahcenaitbens-20",
        "asin": "B0DD7Z3X5N",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "how to draw anime manga the ultimate beginner s si"
        ],
        "rating": 4.8,
        "reviews": 502,
        "slug": "how-to-draw-anime-manga-the-ultimate-beginner-s-si"
    },
    {
        "id": "prod-65",
        "title": "Funko POP Animation: DS - Nezuko Kamado - (Demon Form) - Demon Slayer - Collectable Vinyl Figure - G",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-ds-nezuko-kamado-demon-form-de.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CSVCPQZG?tag=lahcenaitbens-20",
        "asin": "B0CSVCPQZG",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation ds nezuko kamado demon form de"
        ],
        "rating": 4.8,
        "reviews": 880,
        "slug": "funko-pop-animation-ds-nezuko-kamado-demon-form-de"
    },
    {
        "id": "prod-66",
        "title": "Transformers Collaborative Naruto Shippuden, Kurama &amp; Gamakichi, Anime Toys, Action Figures, 8+",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$52.24",
        "coverUrl": "/images/products/transformers-collaborative-naruto-shippuden-kurama.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CSH7L529?tag=lahcenaitbens-20",
        "asin": "B0CSH7L529",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "transformers collaborative naruto shippuden kurama"
        ],
        "rating": 4.8,
        "reviews": 324,
        "slug": "transformers-collaborative-naruto-shippuden-kurama"
    },
    {
        "id": "prod-67",
        "title": "Funko POP! Animation: Demon Slayer - Tengen Uzui - 1/6 Odds for Rare Chase Variant - Metallic - Coll",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-demon-slayer-tengen-uzui-1-6-o.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CDJWTQ36?tag=lahcenaitbens-20",
        "asin": "B0CDJWTQ36",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation demon slayer tengen uzui 1 6 o"
        ],
        "rating": 4.8,
        "reviews": 675,
        "slug": "funko-pop-animation-demon-slayer-tengen-uzui-1-6-o"
    },
    {
        "id": "prod-68",
        "title": "Total Anime Jujutsu Kaisen 2-Inch Scale Chibi 3-Pack - Three 2-Inch Scale Mini-Figures with Display ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.00",
        "coverUrl": "/images/products/total-anime-jujutsu-kaisen-2-inch-scale-chibi-3-pa.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CNKQ4W8Y?tag=lahcenaitbens-20",
        "asin": "B0CNKQ4W8Y",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "total anime jujutsu kaisen 2 inch scale chibi 3 pa"
        ],
        "rating": 4.8,
        "reviews": 622,
        "slug": "total-anime-jujutsu-kaisen-2-inch-scale-chibi-3-pa"
    },
    {
        "id": "prod-69",
        "title": "Dyale 8PCS Super Speed Hedgehog Action Figures, 5.2-5.7-Inch PVC Figures, Perfect for Kids and Anime",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$36.99",
        "coverUrl": "/images/products/dyale-8pcs-super-speed-hedgehog-action-figures-5-2.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FQ3NR81C?tag=lahcenaitbens-20",
        "asin": "B0FQ3NR81C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "dyale 8pcs super speed hedgehog action figures 5 2"
        ],
        "rating": 4.8,
        "reviews": 528,
        "slug": "dyale-8pcs-super-speed-hedgehog-action-figures-5-2"
    },
    {
        "id": "prod-70",
        "title": "Funko POP! Animation: Naruto - Shisui Uchiha with Kunai - Glow in The Dark - Collectable Vinyl Figur",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-naruto-shisui-uchiha-with-kuna.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CLTG3BZ4?tag=lahcenaitbens-20",
        "asin": "B0CLTG3BZ4",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation naruto shisui uchiha with kuna"
        ],
        "rating": 4.8,
        "reviews": 1067,
        "slug": "funko-pop-animation-naruto-shisui-uchiha-with-kuna"
    },
    {
        "id": "prod-71",
        "title": "Demon Anime Building Blocks Set, Tanjiro Zenitsu &amp; Inosuke Figures 786pcs, Compatible with Lego ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/demon-anime-building-blocks-set-tanjiro-zenitsu-am.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FN7QS7WV?tag=lahcenaitbens-20",
        "asin": "B0FN7QS7WV",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "demon anime building blocks set tanjiro zenitsu am"
        ],
        "rating": 4.8,
        "reviews": 860,
        "slug": "demon-anime-building-blocks-set-tanjiro-zenitsu-am"
    },
    {
        "id": "prod-72",
        "title": "Fairy Lash Clusters Kit Manga Lash Extension Kit Invisible Band Anime Spiky Lash Clusters Eyelash Cl",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/fairy-lash-clusters-kit-manga-lash-extension-kit-i.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FJM6HPZX?tag=lahcenaitbens-20",
        "asin": "B0FJM6HPZX",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "fairy lash clusters kit manga lash extension kit i"
        ],
        "rating": 4.8,
        "reviews": 245,
        "slug": "fairy-lash-clusters-kit-manga-lash-extension-kit-i"
    },
    {
        "id": "prod-73",
        "title": "Master Guide to Drawing Anime: Amazing Girls: How to Draw Essential Character Types from Simple Temp",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/master-guide-to-drawing-anime-amazing-girls-how-to.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1942021844?tag=lahcenaitbens-20",
        "asin": "1942021844",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "master guide to drawing anime amazing girls how to"
        ],
        "rating": 4.8,
        "reviews": 1080,
        "slug": "master-guide-to-drawing-anime-amazing-girls-how-to"
    },
    {
        "id": "prod-74",
        "title": "Funko Pop Animation: Dragon Ball Z - SS Goku with Kamehameha Wave Multicolor, 3.75 Inches - Collecta",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-dragon-ball-z-ss-goku-with-kam.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08LQ591C3?tag=lahcenaitbens-20",
        "asin": "B08LQ591C3",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation dragon ball z ss goku with kam"
        ],
        "rating": 4.8,
        "reviews": 402,
        "slug": "funko-pop-animation-dragon-ball-z-ss-goku-with-kam"
    },
    {
        "id": "prod-75",
        "title": "ABYSTYLE Studio Death Note Misa SFC Collectible PVC Figure Statue Anime Manga Figurine Home Room Off",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/abystyle-studio-death-note-misa-sfc-collectible-pv.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0BJL3JL4M?tag=lahcenaitbens-20",
        "asin": "B0BJL3JL4M",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "abystyle studio death note misa sfc collectible pv"
        ],
        "rating": 4.8,
        "reviews": 638,
        "slug": "abystyle-studio-death-note-misa-sfc-collectible-pv"
    },
    {
        "id": "prod-76",
        "title": "Cook Anime: Eat Like Your Favorite Character―From Bento to Yakisoba: A Cookbook",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/cook-anime-eat-like-your-favorite-character-from-b.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1982143916?tag=lahcenaitbens-20",
        "asin": "1982143916",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "cook anime eat like your favorite character from b"
        ],
        "rating": 4.8,
        "reviews": 306,
        "slug": "cook-anime-eat-like-your-favorite-character-from-b"
    },
    {
        "id": "prod-77",
        "title": "Funko Pop! Animation: Kaiju No.8 - Kaiju No. 8-1/6 Odds for Rare Chase Variant - Collectable Vinyl F",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-kaiju-no-8-kaiju-no-8-1-6-odds.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DP7B22PL?tag=lahcenaitbens-20",
        "asin": "B0DP7B22PL",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation kaiju no 8 kaiju no 8 1 6 odds"
        ],
        "rating": 4.8,
        "reviews": 830,
        "slug": "funko-pop-animation-kaiju-no-8-kaiju-no-8-1-6-odds"
    },
    {
        "id": "prod-78",
        "title": "Ghibli Best Stories Piano Book - Original Edition | Studio Ghibli Sheet Music Collection for Piano S",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/ghibli-best-stories-piano-book-original-edition-st.jpg",
        "affiliateLink": "https://www.amazon.com/dp/4111790178?tag=lahcenaitbens-20",
        "asin": "4111790178",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ghibli best stories piano book original edition st"
        ],
        "rating": 4.8,
        "reviews": 806,
        "slug": "ghibli-best-stories-piano-book-original-edition-st"
    },
    {
        "id": "prod-79",
        "title": "Sonic The Hedgehog, Anime, Bath/Pool/Beach Soft Cotton Terry Hooded Towel Wrap, 24 in x 50 in, By Fr",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/sonic-the-hedgehog-anime-bath-pool-beach-soft-cott.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08T611H97?tag=lahcenaitbens-20",
        "asin": "B08T611H97",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "sonic the hedgehog anime bath pool beach soft cott"
        ],
        "rating": 4.8,
        "reviews": 220,
        "slug": "sonic-the-hedgehog-anime-bath-pool-beach-soft-cott"
    },
    {
        "id": "prod-80",
        "title": "Funko Pop! Animation: Naruto Classic - Zabuza Momochi - Collectable Vinyl Figure - Gift Idea - Offic",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-naruto-classic-zabuza-momochi-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DJRXN73X?tag=lahcenaitbens-20",
        "asin": "B0DJRXN73X",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation naruto classic zabuza momochi "
        ],
        "rating": 4.8,
        "reviews": 325,
        "slug": "funko-pop-animation-naruto-classic-zabuza-momochi-"
    },
    {
        "id": "prod-81",
        "title": "Funko Pop&amp;Buddy: JJK - Megumi - (Rabbit) - Jujutsu Kaisen - Collectable Vinyl Figure - Gift Idea",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-amp-buddy-jjk-megumi-rabbit-jujutsu-kais.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98SHVXW?tag=lahcenaitbens-20",
        "asin": "B0D98SHVXW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop amp buddy jjk megumi rabbit jujutsu kais"
        ],
        "rating": 4.8,
        "reviews": 822,
        "slug": "funko-pop-amp-buddy-jjk-megumi-rabbit-jujutsu-kais"
    },
    {
        "id": "prod-82",
        "title": "WOONKIT Anime Posters Pack - 50PCS 4X6 INCH MHA Anime Wall Collage Kit for Bedroom Wall, Dorm Decor,",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/woonkit-anime-posters-pack-50pcs-4x6-inch-mha-anim.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09CG7H5T3?tag=lahcenaitbens-20",
        "asin": "B09CG7H5T3",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "woonkit anime posters pack 50pcs 4x6 inch mha anim"
        ],
        "rating": 4.8,
        "reviews": 704,
        "slug": "woonkit-anime-posters-pack-50pcs-4x6-inch-mha-anim"
    },
    {
        "id": "prod-83",
        "title": "Ultimate Legends - Naruto 5\" Kakashi Hatake Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/ultimate-legends-naruto-5-quot-kakashi-hatake-acti.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09Y9KZT3J?tag=lahcenaitbens-20",
        "asin": "B09Y9KZT3J",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ultimate legends naruto 5 quot kakashi hatake acti"
        ],
        "rating": 4.8,
        "reviews": 965,
        "slug": "ultimate-legends-naruto-5-quot-kakashi-hatake-acti"
    },
    {
        "id": "prod-84",
        "title": "EYDEVRO Manga Lash Clusters Wispy Eyelash Clusters Anime Cluster Eyelash Extensions Natural DIY Lash",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/eydevro-manga-lash-clusters-wispy-eyelash-clusters.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DNZ2996C?tag=lahcenaitbens-20",
        "asin": "B0DNZ2996C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "eydevro manga lash clusters wispy eyelash clusters"
        ],
        "rating": 4.8,
        "reviews": 239,
        "slug": "eydevro-manga-lash-clusters-wispy-eyelash-clusters"
    },
    {
        "id": "prod-85",
        "title": "Luffy Gear 5 Figure, Luffy Action Figure 11 inch PVC Character Model Toys Collection Anime Figurine ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/luffy-gear-5-figure-luffy-action-figure-11-inch-pv.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F1LR5X4Q?tag=lahcenaitbens-20",
        "asin": "B0F1LR5X4Q",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "luffy gear 5 figure luffy action figure 11 inch pv"
        ],
        "rating": 4.8,
        "reviews": 612,
        "slug": "luffy-gear-5-figure-luffy-action-figure-11-inch-pv"
    },
    {
        "id": "prod-86",
        "title": "ABYSTYLE Demon Slayer Kimetsu No Yaiba Group Unframed Mini Poster 15\" x 20.5\" Features Tanjiro, Nezu",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/abystyle-demon-slayer-kimetsu-no-yaiba-group-unfra.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B07VQW131P?tag=lahcenaitbens-20",
        "asin": "B07VQW131P",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "abystyle demon slayer kimetsu no yaiba group unfra"
        ],
        "rating": 4.8,
        "reviews": 352,
        "slug": "abystyle-demon-slayer-kimetsu-no-yaiba-group-unfra"
    },
    {
        "id": "prod-87",
        "title": "Funko POP! Animation: My Hero Academia (MHA) - 2 - Dabi - (Flames) - Collectable Vinyl Figure - Gift",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-my-hero-academia-mha-2-dabi-fl.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CDJWV3HB?tag=lahcenaitbens-20",
        "asin": "B0CDJWV3HB",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation my hero academia mha 2 dabi fl"
        ],
        "rating": 4.8,
        "reviews": 857,
        "slug": "funko-pop-animation-my-hero-academia-mha-2-dabi-fl"
    },
    {
        "id": "prod-88",
        "title": "Funko Pop Animation: Demon Slayer - Mitsuri Kanroji - (Attack) - Collectable Vinyl Figure - Gift Ide",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-demon-slayer-mitsuri-kanroji-a.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98V1RF5?tag=lahcenaitbens-20",
        "asin": "B0D98V1RF5",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation demon slayer mitsuri kanroji a"
        ],
        "rating": 4.8,
        "reviews": 986,
        "slug": "funko-pop-animation-demon-slayer-mitsuri-kanroji-a"
    },
    {
        "id": "prod-89",
        "title": "Sonic The Hedgehog Anime Knuckles The Echidna Kids Bedding Super Soft Plush Cuddle Pillow Buddy, One",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/sonic-the-hedgehog-anime-knuckles-the-echidna-kids.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DZYKMXKQ?tag=lahcenaitbens-20",
        "asin": "B0DZYKMXKQ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "sonic the hedgehog anime knuckles the echidna kids"
        ],
        "rating": 4.8,
        "reviews": 869,
        "slug": "sonic-the-hedgehog-anime-knuckles-the-echidna-kids"
    },
    {
        "id": "prod-90",
        "title": "Funko Pop! Plus: My Hero Academia - Himiko Toga - Collectable Vinyl Figure - Gift Idea - Official Me",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.24",
        "coverUrl": "/images/products/funko-pop-plus-my-hero-academia-himiko-toga-collec.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DZXW3W3B?tag=lahcenaitbens-20",
        "asin": "B0DZXW3W3B",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop plus my hero academia himiko toga collec"
        ],
        "rating": 4.8,
        "reviews": 821,
        "slug": "funko-pop-plus-my-hero-academia-himiko-toga-collec"
    },
    {
        "id": "prod-91",
        "title": "How to Draw Anime Faces: Lessons From Your Favorite Anime Characters | Perfect for All Ages!",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$7.29",
        "coverUrl": "/images/products/how-to-draw-anime-faces-lessons-from-your-favorite.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B091F3J896?tag=lahcenaitbens-20",
        "asin": "B091F3J896",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "how to draw anime faces lessons from your favorite"
        ],
        "rating": 4.8,
        "reviews": 106,
        "slug": "how-to-draw-anime-faces-lessons-from-your-favorite"
    },
    {
        "id": "prod-92",
        "title": "BeneU One Piece Luffy Changing Coffee Mug Heat-Sensitive Reactive Ceramic Cup Coffee Mug",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$15.29",
        "coverUrl": "/images/products/beneu-one-piece-luffy-changing-coffee-mug-heat-sen.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B019QA4QTK?tag=lahcenaitbens-20",
        "asin": "B019QA4QTK",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "beneu one piece luffy changing coffee mug heat sen"
        ],
        "rating": 4.8,
        "reviews": 1069,
        "slug": "beneu-one-piece-luffy-changing-coffee-mug-heat-sen"
    },
    {
        "id": "prod-93",
        "title": "Funko Pop Animation: Naruto - Naruto Uzumaki Running - Collectable Vinyl Figure - Gift Idea - Offici",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$12.95",
        "coverUrl": "/images/products/funko-pop-animation-naruto-naruto-uzumaki-running-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B07XB241MQ?tag=lahcenaitbens-20",
        "asin": "B07XB241MQ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation naruto naruto uzumaki running "
        ],
        "rating": 4.8,
        "reviews": 557,
        "slug": "funko-pop-animation-naruto-naruto-uzumaki-running-"
    },
    {
        "id": "prod-94",
        "title": "BayJew 12 oz Vacuum Insulated Tumblers with Lid and Straw, Double-Walled Stainless Steel Coffee Mug ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$15.10",
        "coverUrl": "/images/products/bayjew-12-oz-vacuum-insulated-tumblers-with-lid-an.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C5R7DD3S?tag=lahcenaitbens-20",
        "asin": "B0C5R7DD3S",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bayjew 12 oz vacuum insulated tumblers with lid an"
        ],
        "rating": 4.8,
        "reviews": 358,
        "slug": "bayjew-12-oz-vacuum-insulated-tumblers-with-lid-an"
    },
    {
        "id": "prod-95",
        "title": "集英社 My Hero Academia Poster Set - Room Decor Bundle with 14 My Hero Academia Wall Art Posters 8\" x 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.99",
        "coverUrl": "/images/products/my-hero-academia-poster-set-room-decor-bundle-with.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CDJX23KK?tag=lahcenaitbens-20",
        "asin": "B0CDJX23KK",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia poster set room decor bundle with"
        ],
        "rating": 4.8,
        "reviews": 1078,
        "slug": "my-hero-academia-poster-set-room-decor-bundle-with"
    },
    {
        "id": "prod-96",
        "title": "TAMASHII NATIONS - Dragon Ball Z - Super Saiyan Son Goku (The Games Begin) S.H.Figuarts Action Figur",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$37.99",
        "coverUrl": "/images/products/tamashii-nations-dragon-ball-z-super-saiyan-son-go.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DX8GTJKB?tag=lahcenaitbens-20",
        "asin": "B0DX8GTJKB",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "tamashii nations dragon ball z super saiyan son go"
        ],
        "rating": 4.8,
        "reviews": 216,
        "slug": "tamashii-nations-dragon-ball-z-super-saiyan-son-go"
    },
    {
        "id": "prod-97",
        "title": "Just A Girl Who Loves Anime Sketchbook: A Cute Anime Sketchbook For Drawing And Sketching",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$6.99",
        "coverUrl": "/images/products/just-a-girl-who-loves-anime-sketchbook-a-cute-anim.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0B42DVVJ4?tag=lahcenaitbens-20",
        "asin": "B0B42DVVJ4",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "just a girl who loves anime sketchbook a cute anim"
        ],
        "rating": 4.8,
        "reviews": 475,
        "slug": "just-a-girl-who-loves-anime-sketchbook-a-cute-anim"
    },
    {
        "id": "prod-98",
        "title": "PROLASHBEAUTY Manga Lash Clusters Kit Anime Lash Clusters Volume Fairy Ultra-Thin Band Spike Lashes ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.49",
        "coverUrl": "/images/products/prolashbeauty-manga-lash-clusters-kit-anime-lash-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FJD9D87W?tag=lahcenaitbens-20",
        "asin": "B0FJD9D87W",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "prolashbeauty manga lash clusters kit anime lash c"
        ],
        "rating": 4.8,
        "reviews": 562,
        "slug": "prolashbeauty-manga-lash-clusters-kit-anime-lash-c"
    },
    {
        "id": "prod-99",
        "title": "Lime Crime Unicorn Hair Dye Full Coverage, Anime (Candy Blue) - Vegan and Cruelty Free Semi-Permanen",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/lime-crime-unicorn-hair-dye-full-coverage-anime-ca.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B06Y1M954S?tag=lahcenaitbens-20",
        "asin": "B06Y1M954S",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "lime crime unicorn hair dye full coverage anime ca"
        ],
        "rating": 4.8,
        "reviews": 617,
        "slug": "lime-crime-unicorn-hair-dye-full-coverage-anime-ca"
    },
    {
        "id": "prod-100",
        "title": "Bandai America - Dragon Ball Evolve 5 Action Figure Super Saiyan Blue Gogeta",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/bandai-america-dragon-ball-evolve-5-action-figure-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08XWPZ6F8?tag=lahcenaitbens-20",
        "asin": "B08XWPZ6F8",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bandai america dragon ball evolve 5 action figure "
        ],
        "rating": 4.8,
        "reviews": 317,
        "slug": "bandai-america-dragon-ball-evolve-5-action-figure-"
    },
    {
        "id": "prod-101",
        "title": "Funko POP Animation: Bleach - Aizen Sousuke - Bleach - Collectable Vinyl Figure - Gift Idea - Offici",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-bleach-aizen-sousuke-bleach-co.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C4RRK7ML?tag=lahcenaitbens-20",
        "asin": "B0C4RRK7ML",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation bleach aizen sousuke bleach co"
        ],
        "rating": 4.8,
        "reviews": 1070,
        "slug": "funko-pop-animation-bleach-aizen-sousuke-bleach-co"
    },
    {
        "id": "prod-102",
        "title": "Funko Pop! Animation: Frieren Beyond Journeys End - Fern - Collectable Vinyl Figure - Gift Idea - Of",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-frieren-beyond-journeys-end-fe.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DNRSPWS7?tag=lahcenaitbens-20",
        "asin": "B0DNRSPWS7",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation frieren beyond journeys end fe"
        ],
        "rating": 4.8,
        "reviews": 535,
        "slug": "funko-pop-animation-frieren-beyond-journeys-end-fe"
    },
    {
        "id": "prod-103",
        "title": "Pokemon Art Set for Boys Girls Drawing Painting Kit Markers Crayons Colored Pencils School Supplies ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/pokemon-art-set-for-boys-girls-drawing-painting-ki.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09XR5WBFC?tag=lahcenaitbens-20",
        "asin": "B09XR5WBFC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "pokemon art set for boys girls drawing painting ki"
        ],
        "rating": 4.8,
        "reviews": 825,
        "slug": "pokemon-art-set-for-boys-girls-drawing-painting-ki"
    },
    {
        "id": "prod-104",
        "title": "Funko Pop! Moment: Chainsaw Man - AKI Hayakawa - (Fox Devil) - Collectable Vinyl Figure - Gift Idea ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-moment-chainsaw-man-aki-hayakawa-fox-dev.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DNRSHS5Q?tag=lahcenaitbens-20",
        "asin": "B0DNRSHS5Q",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop moment chainsaw man aki hayakawa fox dev"
        ],
        "rating": 4.8,
        "reviews": 365,
        "slug": "funko-pop-moment-chainsaw-man-aki-hayakawa-fox-dev"
    },
    {
        "id": "prod-105",
        "title": "Funko Pop! Animation: Hunter x Hunter - Hisoka, Multicolor",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-hunter-x-hunter-hisoka-multico.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B07Y1ZKFLF?tag=lahcenaitbens-20",
        "asin": "B07Y1ZKFLF",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation hunter x hunter hisoka multico"
        ],
        "rating": 4.8,
        "reviews": 421,
        "slug": "funko-pop-animation-hunter-x-hunter-hisoka-multico"
    },
    {
        "id": "prod-106",
        "title": "Funko Pop Plus: One Piece - King - Collectable Vinyl Figure - Gift Idea - Official Merchandise - Toy",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-plus-one-piece-king-collectable-vinyl-fi.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98V4K7K?tag=lahcenaitbens-20",
        "asin": "B0D98V4K7K",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop plus one piece king collectable vinyl fi"
        ],
        "rating": 4.8,
        "reviews": 820,
        "slug": "funko-pop-plus-one-piece-king-collectable-vinyl-fi"
    },
    {
        "id": "prod-107",
        "title": "Funko Pop Animation: One Piece - Kid with Awakening - Collectable Vinyl Figure - Gift Idea - Officia",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-one-piece-kid-with-awakening-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98TRMV6?tag=lahcenaitbens-20",
        "asin": "B0D98TRMV6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation one piece kid with awakening c"
        ],
        "rating": 4.8,
        "reviews": 560,
        "slug": "funko-pop-animation-one-piece-kid-with-awakening-c"
    },
    {
        "id": "prod-108",
        "title": "Funko Pop Animation: Bleach - Hiyori Sarugaki - Collectable Vinyl Figure - Gift Idea - Official Merc",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-bleach-hiyori-sarugaki-collect.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D425JK7F?tag=lahcenaitbens-20",
        "asin": "B0D425JK7F",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation bleach hiyori sarugaki collect"
        ],
        "rating": 4.8,
        "reviews": 1040,
        "slug": "funko-pop-animation-bleach-hiyori-sarugaki-collect"
    },
    {
        "id": "prod-109",
        "title": "Funko POP! Keychain: JJK - Satoru Gojo - Jujutsu Kaisen Novelty Keyring - Collectable Mini Figure - ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-keychain-jjk-satoru-gojo-jujutsu-kaisen-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0BNM1NTD8?tag=lahcenaitbens-20",
        "asin": "B0BNM1NTD8",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop keychain jjk satoru gojo jujutsu kaisen "
        ],
        "rating": 4.8,
        "reviews": 212,
        "slug": "funko-pop-keychain-jjk-satoru-gojo-jujutsu-kaisen-"
    },
    {
        "id": "prod-110",
        "title": "Weeb Keychains One Piece Anime Gifts, Premium One Piece Gifts, Lightweight Merch, Durable Anime Keyc",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/weeb-keychains-one-piece-anime-gifts-premium-one-p.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CJFNVFF3?tag=lahcenaitbens-20",
        "asin": "B0CJFNVFF3",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "weeb keychains one piece anime gifts premium one p"
        ],
        "rating": 4.8,
        "reviews": 940,
        "slug": "weeb-keychains-one-piece-anime-gifts-premium-one-p"
    },
    {
        "id": "prod-111",
        "title": "100PCS Anime Miyazaki Hayao Stickers for Laptop, Cartoon Vinyl Studio Ghibli Movie Stickers for Wate",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/100pcs-anime-miyazaki-hayao-stickers-for-laptop-ca.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F2TB9XWZ?tag=lahcenaitbens-20",
        "asin": "B0F2TB9XWZ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "100pcs anime miyazaki hayao stickers for laptop ca"
        ],
        "rating": 4.8,
        "reviews": 534,
        "slug": "100pcs-anime-miyazaki-hayao-stickers-for-laptop-ca"
    },
    {
        "id": "prod-112",
        "title": "That Time I Got Reincarnated As A Slime - Season 03 Part 01",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/that-time-i-got-reincarnated-as-a-slime-season-03-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F3NPP3QN?tag=lahcenaitbens-20",
        "asin": "B0F3NPP3QN",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "that time i got reincarnated as a slime season 03 "
        ],
        "rating": 4.8,
        "reviews": 1069,
        "slug": "that-time-i-got-reincarnated-as-a-slime-season-03-"
    },
    {
        "id": "prod-113",
        "title": "TAMASHII NATIONS - Demon Slayer: Kimetsu no Yaiba - Kyojuro Rengoku S.H.Figuarts Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/tamashii-nations-demon-slayer-kimetsu-no-yaiba-kyo.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DPGY7H46?tag=lahcenaitbens-20",
        "asin": "B0DPGY7H46",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "tamashii nations demon slayer kimetsu no yaiba kyo"
        ],
        "rating": 4.8,
        "reviews": 658,
        "slug": "tamashii-nations-demon-slayer-kimetsu-no-yaiba-kyo"
    },
    {
        "id": "prod-114",
        "title": "Funko POP Anime: One Piece Luffy Action Figure,Multicolor",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-anime-one-piece-luffy-action-figure-mult.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0198KU5PW?tag=lahcenaitbens-20",
        "asin": "B0198KU5PW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop anime one piece luffy action figure mult"
        ],
        "rating": 4.8,
        "reviews": 362,
        "slug": "funko-pop-anime-one-piece-luffy-action-figure-mult"
    },
    {
        "id": "prod-115",
        "title": "Zenin Decor | LED Gojo Wall Art Light - Handmade - Decorations - Japanese Display Backgrounds - Juju",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/zenin-decor-led-gojo-wall-art-light-handmade-decor.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CSX4X142?tag=lahcenaitbens-20",
        "asin": "B0CSX4X142",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "zenin decor led gojo wall art light handmade decor"
        ],
        "rating": 4.8,
        "reviews": 1059,
        "slug": "zenin-decor-led-gojo-wall-art-light-handmade-decor"
    },
    {
        "id": "prod-116",
        "title": "Funko Pop Plus: Demon Slayer - Gyokko - Collectable Vinyl Figure - Gift Idea - Official Merchandise ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-plus-demon-slayer-gyokko-collectable-vin.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D98VGKWW?tag=lahcenaitbens-20",
        "asin": "B0D98VGKWW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop plus demon slayer gyokko collectable vin"
        ],
        "rating": 4.8,
        "reviews": 915,
        "slug": "funko-pop-plus-demon-slayer-gyokko-collectable-vin"
    },
    {
        "id": "prod-117",
        "title": "KILA MILA Anime Allien Stage Plush Keychain, Officially Mizi Sua Till Ivan Luka Blind Box Mini Plush",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/kila-mila-anime-allien-stage-plush-keychain-offici.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DZWX8GM4?tag=lahcenaitbens-20",
        "asin": "B0DZWX8GM4",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "kila mila anime allien stage plush keychain offici"
        ],
        "rating": 4.8,
        "reviews": 355,
        "slug": "kila-mila-anime-allien-stage-plush-keychain-offici"
    },
    {
        "id": "prod-118",
        "title": "Funko Pop! Animation: Frieren Beyond Journeys End - Stark - Collectable Vinyl Figure - Gift Idea - O",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$10.31",
        "coverUrl": "/images/products/funko-pop-animation-frieren-beyond-journeys-end-st.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DNRTTXMC?tag=lahcenaitbens-20",
        "asin": "B0DNRTTXMC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation frieren beyond journeys end st"
        ],
        "rating": 4.8,
        "reviews": 180,
        "slug": "funko-pop-animation-frieren-beyond-journeys-end-st"
    },
    {
        "id": "prod-119",
        "title": "Funko Pop! Animation: Chainsaw Man - Power - Blood Mallet - Collectable Vinyl Figure - Gift Idea - O",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$23.89",
        "coverUrl": "/images/products/funko-pop-animation-chainsaw-man-power-blood-malle.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DNRTQM9Q?tag=lahcenaitbens-20",
        "asin": "B0DNRTQM9Q",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation chainsaw man power blood malle"
        ],
        "rating": 4.8,
        "reviews": 274,
        "slug": "funko-pop-animation-chainsaw-man-power-blood-malle"
    },
    {
        "id": "prod-120",
        "title": "How to Draw Coolest Things Anime Manga for Kids: Step-by-Step Children's Guide Teach Sketching - Unl",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.99",
        "coverUrl": "/images/products/how-to-draw-coolest-things-anime-manga-for-kids-st.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C87VKKHZ?tag=lahcenaitbens-20",
        "asin": "B0C87VKKHZ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "how to draw coolest things anime manga for kids st"
        ],
        "rating": 4.8,
        "reviews": 1024,
        "slug": "how-to-draw-coolest-things-anime-manga-for-kids-st"
    },
    {
        "id": "prod-121",
        "title": "Bahomu Anime Blind Box, Cute Alien Stage Series Anime Blind Box Figure, Kawaii Collectable PVC Figur",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$19.99",
        "coverUrl": "/images/products/bahomu-anime-blind-box-cute-alien-stage-series-ani.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F58TB2P9?tag=lahcenaitbens-20",
        "asin": "B0F58TB2P9",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "bahomu anime blind box cute alien stage series ani"
        ],
        "rating": 4.8,
        "reviews": 704,
        "slug": "bahomu-anime-blind-box-cute-alien-stage-series-ani"
    },
    {
        "id": "prod-122",
        "title": "Pokemon Insulated Tumbler Travel Mug 33oz Stainless Steel Pikachu Anime Water Bottle with Handle and",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$27.39",
        "coverUrl": "/images/products/pokemon-insulated-tumbler-travel-mug-33oz-stainles.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CWTPN64X?tag=lahcenaitbens-20",
        "asin": "B0CWTPN64X",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "pokemon insulated tumbler travel mug 33oz stainles"
        ],
        "rating": 4.8,
        "reviews": 1074,
        "slug": "pokemon-insulated-tumbler-travel-mug-33oz-stainles"
    },
    {
        "id": "prod-123",
        "title": "Things Every Anime Fan Should Know: Discover the Fascinating Origins, Genres, Iconic Series, Fandom ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$12.86",
        "coverUrl": "/images/products/things-every-anime-fan-should-know-discover-the-fa.jpg",
        "affiliateLink": "https://www.amazon.com/dp/196249618X?tag=lahcenaitbens-20",
        "asin": "196249618X",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "things every anime fan should know discover the fa"
        ],
        "rating": 4.8,
        "reviews": 652,
        "slug": "things-every-anime-fan-should-know-discover-the-fa"
    },
    {
        "id": "prod-124",
        "title": "AHlove Anime Neon Sign，Freddy Neon Signs for Wall Decor，LED Neon Lights for Bedroom，Birthday、Christm",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$29.99",
        "coverUrl": "/images/products/ahlove-anime-neon-sign-freddy-neon-signs-for-wall-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CZR1QYTW?tag=lahcenaitbens-20",
        "asin": "B0CZR1QYTW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ahlove anime neon sign freddy neon signs for wall "
        ],
        "rating": 4.8,
        "reviews": 875,
        "slug": "ahlove-anime-neon-sign-freddy-neon-signs-for-wall-"
    },
    {
        "id": "prod-125",
        "title": "Disney Manga: Tim Burton's The Nightmare Before Christmas - Mirror Moon",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.99",
        "coverUrl": "/images/products/disney-manga-tim-burton-s-the-nightmare-before-chr.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1427868190?tag=lahcenaitbens-20",
        "asin": "1427868190",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "disney manga tim burton s the nightmare before chr"
        ],
        "rating": 4.8,
        "reviews": 964,
        "slug": "disney-manga-tim-burton-s-the-nightmare-before-chr"
    },
    {
        "id": "prod-126",
        "title": "Funko Pop! Premium: SPY x Family - Anya Forger Sleeping on Bond - Amazon Exclusive - Collectable Vin",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$19.99",
        "coverUrl": "/images/products/funko-pop-premium-spy-x-family-anya-forger-sleepin.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F9YV4YBZ?tag=lahcenaitbens-20",
        "asin": "B0F9YV4YBZ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop premium spy x family anya forger sleepin"
        ],
        "rating": 4.8,
        "reviews": 994,
        "slug": "funko-pop-premium-spy-x-family-anya-forger-sleepin"
    },
    {
        "id": "prod-127",
        "title": "That Time I Got Reincarnated as a Slime, Vol. 2",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$0.00",
        "coverUrl": "/images/products/that-time-i-got-reincarnated-as-a-slime-vol-2.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DK9SHT65?tag=lahcenaitbens-20",
        "asin": "B0DK9SHT65",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "that time i got reincarnated as a slime vol 2"
        ],
        "rating": 4.8,
        "reviews": 383,
        "slug": "that-time-i-got-reincarnated-as-a-slime-vol-2"
    },
    {
        "id": "prod-128",
        "title": "AILIFE 99 Nights Action Figures Set of 10 – 4.5 Inch Anime-Inspired Collectible Figurines – Forest M",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/ailife-99-nights-action-figures-set-of-10-4-5-inch.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FY5YB8QW?tag=lahcenaitbens-20",
        "asin": "B0FY5YB8QW",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ailife 99 nights action figures set of 10 4 5 inch"
        ],
        "rating": 4.8,
        "reviews": 632,
        "slug": "ailife-99-nights-action-figures-set-of-10-4-5-inch"
    },
    {
        "id": "prod-129",
        "title": "Total Anime Jinwoo - 9-Inch Collector Statue with Environmental Base and Premium",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/total-anime-jinwoo-9-inch-collector-statue-with-en.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DLLMT5F9?tag=lahcenaitbens-20",
        "asin": "B0DLLMT5F9",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "total anime jinwoo 9 inch collector statue with en"
        ],
        "rating": 4.8,
        "reviews": 480,
        "slug": "total-anime-jinwoo-9-inch-collector-statue-with-en"
    },
    {
        "id": "prod-130",
        "title": "The Village Beyond the Mist",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/the-village-beyond-the-mist.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1632063921?tag=lahcenaitbens-20",
        "asin": "1632063921",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the village beyond the mist"
        ],
        "rating": 4.8,
        "reviews": 750,
        "slug": "the-village-beyond-the-mist"
    },
    {
        "id": "prod-131",
        "title": "QYGGFBAI Anime Straw Hat Ramen Bowl Set with Spoons Chopsticks and Holder for Soup Pho Udon Asian No",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/qyggfbai-anime-straw-hat-ramen-bowl-set-with-spoon.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DFM96TLT?tag=lahcenaitbens-20",
        "asin": "B0DFM96TLT",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "qyggfbai anime straw hat ramen bowl set with spoon"
        ],
        "rating": 4.8,
        "reviews": 662,
        "slug": "qyggfbai-anime-straw-hat-ramen-bowl-set-with-spoon"
    },
    {
        "id": "prod-132",
        "title": "Funko Pop! Anime: Naruto Shippuden - Kakashi - Collectable Vinyl Figure - Gift Idea - Official Merch",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-anime-naruto-shippuden-kakashi-collectab.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B01M5KD9Y6?tag=lahcenaitbens-20",
        "asin": "B01M5KD9Y6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop anime naruto shippuden kakashi collectab"
        ],
        "rating": 4.8,
        "reviews": 940,
        "slug": "funko-pop-anime-naruto-shippuden-kakashi-collectab"
    },
    {
        "id": "prod-133",
        "title": "Made By Me Anime Figurines, Arts &amp; Crafts Painting Kit, Small, Multi, 2 Piece",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/made-by-me-anime-figurines-arts-amp-crafts-paintin.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C6FZPJ61?tag=lahcenaitbens-20",
        "asin": "B0C6FZPJ61",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "made by me anime figurines arts amp crafts paintin"
        ],
        "rating": 4.8,
        "reviews": 194,
        "slug": "made-by-me-anime-figurines-arts-amp-crafts-paintin"
    },
    {
        "id": "prod-134",
        "title": "Funko Pop! Animation: Chainsaw Man - Makima - Collectable Vinyl Figure - Gift Idea - Official Mercha",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-chainsaw-man-makima-collectabl.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DQ5JQWZS?tag=lahcenaitbens-20",
        "asin": "B0DQ5JQWZS",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation chainsaw man makima collectabl"
        ],
        "rating": 4.8,
        "reviews": 799,
        "slug": "funko-pop-animation-chainsaw-man-makima-collectabl"
    },
    {
        "id": "prod-135",
        "title": "Ultimate Legends HD - Demon Slayer - Tanjiro Kamado Hinokami Kagura 5\" Action Figure",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/ultimate-legends-hd-demon-slayer-tanjiro-kamado-hi.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F8KLYYF7?tag=lahcenaitbens-20",
        "asin": "B0F8KLYYF7",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ultimate legends hd demon slayer tanjiro kamado hi"
        ],
        "rating": 4.8,
        "reviews": 569,
        "slug": "ultimate-legends-hd-demon-slayer-tanjiro-kamado-hi"
    },
    {
        "id": "prod-136",
        "title": "Sailor Moon Crystal Set 1 Limited Edition (BD/DVD combo pack) [Blu-ray]",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/sailor-moon-crystal-set-1-limited-edition-bd-dvd-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0186O8R1U?tag=lahcenaitbens-20",
        "asin": "B0186O8R1U",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "sailor moon crystal set 1 limited edition bd dvd c"
        ],
        "rating": 4.8,
        "reviews": 848,
        "slug": "sailor-moon-crystal-set-1-limited-edition-bd-dvd-c"
    },
    {
        "id": "prod-137",
        "title": "Arme Anime Stickers Mixed Pack,300Pcs Mixed with Classic Anime Theme Sticker Pack,Vinyl Waterproof S",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/arme-anime-stickers-mixed-pack-300pcs-mixed-with-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D25W7C87?tag=lahcenaitbens-20",
        "asin": "B0D25W7C87",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "arme anime stickers mixed pack 300pcs mixed with c"
        ],
        "rating": 4.8,
        "reviews": 637,
        "slug": "arme-anime-stickers-mixed-pack-300pcs-mixed-with-c"
    },
    {
        "id": "prod-138",
        "title": "Full Metal Panic! - The Complete Series [Blu-ray]",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/full-metal-panic-the-complete-series-blu-ray.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0102AL65K?tag=lahcenaitbens-20",
        "asin": "B0102AL65K",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "full metal panic the complete series blu ray"
        ],
        "rating": 4.8,
        "reviews": 917,
        "slug": "full-metal-panic-the-complete-series-blu-ray"
    },
    {
        "id": "prod-139",
        "title": "Secaden Cosplay Fairy Pixie Elf Ears Soft Pointed Ears Tips Anime Party Dress Up Costume Accessories",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/secaden-cosplay-fairy-pixie-elf-ears-soft-pointed-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B06Y47B2MZ?tag=lahcenaitbens-20",
        "asin": "B06Y47B2MZ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "secaden cosplay fairy pixie elf ears soft pointed "
        ],
        "rating": 4.8,
        "reviews": 461,
        "slug": "secaden-cosplay-fairy-pixie-elf-ears-soft-pointed-"
    },
    {
        "id": "prod-140",
        "title": "Studio Anime Merch Car Accessories Set - 1 Faceless Male Car Pendant and 40 Soot Sprites Car Rearvie",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/studio-anime-merch-car-accessories-set-1-faceless-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CRB6CMX6?tag=lahcenaitbens-20",
        "asin": "B0CRB6CMX6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "studio anime merch car accessories set 1 faceless "
        ],
        "rating": 4.8,
        "reviews": 175,
        "slug": "studio-anime-merch-car-accessories-set-1-faceless-"
    },
    {
        "id": "prod-141",
        "title": "Air Awakens: The Complete Series",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/air-awakens-the-complete-series.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09ZN8T67R?tag=lahcenaitbens-20",
        "asin": "B09ZN8T67R",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "air awakens the complete series"
        ],
        "rating": 4.8,
        "reviews": 378,
        "slug": "air-awakens-the-complete-series"
    },
    {
        "id": "prod-142",
        "title": "Lucky Star - The Complete Series And Ova - Blu-ray &amp; DVD",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/lucky-star-the-complete-series-and-ova-blu-ray-amp.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B01EIW2RMO?tag=lahcenaitbens-20",
        "asin": "B01EIW2RMO",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "lucky star the complete series and ova blu ray amp"
        ],
        "rating": 4.8,
        "reviews": 701,
        "slug": "lucky-star-the-complete-series-and-ova-blu-ray-amp"
    },
    {
        "id": "prod-143",
        "title": "Hatsune Miku Sakura Miku 6” Plush Toy – Pink Cherry Blossom Hatsune Miku Doll – Kawaii Anime Collect",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/hatsune-miku-sakura-miku-6-plush-toy-pink-cherry-b.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CPGNMJW4?tag=lahcenaitbens-20",
        "asin": "B0CPGNMJW4",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "hatsune miku sakura miku 6 plush toy pink cherry b"
        ],
        "rating": 4.8,
        "reviews": 909,
        "slug": "hatsune-miku-sakura-miku-6-plush-toy-pink-cherry-b"
    },
    {
        "id": "prod-144",
        "title": "Disney Manga: Tim Burton's The Nightmare Before Christmas",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/disney-manga-tim-burton-s-the-nightmare-before-chr.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1427857245?tag=lahcenaitbens-20",
        "asin": "1427857245",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "disney manga tim burton s the nightmare before chr"
        ],
        "rating": 4.8,
        "reviews": 1097,
        "slug": "disney-manga-tim-burton-s-the-nightmare-before-chr"
    },
    {
        "id": "prod-145",
        "title": "Funko Pop! Premium: My Hero Academia - Deku - Collectable Vinyl Figure - Gift Idea - Official Mercha",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-premium-my-hero-academia-deku-collectabl.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DZXR8Q33?tag=lahcenaitbens-20",
        "asin": "B0DZXR8Q33",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop premium my hero academia deku collectabl"
        ],
        "rating": 4.8,
        "reviews": 1076,
        "slug": "funko-pop-premium-my-hero-academia-deku-collectabl"
    },
    {
        "id": "prod-146",
        "title": "WLFRHD Manga Lash Clusters Kit DIY 144Pcs Fairy Eyelash Clusters Natural Lashes Kit with Anime Lash ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/wlfrhd-manga-lash-clusters-kit-diy-144pcs-fairy-ey.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FC6JX48L?tag=lahcenaitbens-20",
        "asin": "B0FC6JX48L",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "wlfrhd manga lash clusters kit diy 144pcs fairy ey"
        ],
        "rating": 4.8,
        "reviews": 755,
        "slug": "wlfrhd-manga-lash-clusters-kit-diy-144pcs-fairy-ey"
    },
    {
        "id": "prod-147",
        "title": "Anime Tapestry 3x5Feet Funny Flag Banner Wall Hanging Wall Décor for Dorm Bedroom Home Décor",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/anime-tapestry-3x5feet-funny-flag-banner-wall-hang.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CM5BL9PY?tag=lahcenaitbens-20",
        "asin": "B0CM5BL9PY",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "anime tapestry 3x5feet funny flag banner wall hang"
        ],
        "rating": 4.8,
        "reviews": 258,
        "slug": "anime-tapestry-3x5feet-funny-flag-banner-wall-hang"
    },
    {
        "id": "prod-148",
        "title": "Shin Chan Complete English Series SDBD",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/shin-chan-complete-english-series-sdbd.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FMJD9C6C?tag=lahcenaitbens-20",
        "asin": "B0FMJD9C6C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "shin chan complete english series sdbd"
        ],
        "rating": 4.8,
        "reviews": 365,
        "slug": "shin-chan-complete-english-series-sdbd"
    },
    {
        "id": "prod-149",
        "title": "Demon Slayer (Kimetsu no Yaiba): The Movie - Mugen Train [Blu-ray]",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/demon-slayer-kimetsu-no-yaiba-the-movie-mugen-trai.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09G7X4GM8?tag=lahcenaitbens-20",
        "asin": "B09G7X4GM8",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "demon slayer kimetsu no yaiba the movie mugen trai"
        ],
        "rating": 4.8,
        "reviews": 488,
        "slug": "demon-slayer-kimetsu-no-yaiba-the-movie-mugen-trai"
    },
    {
        "id": "prod-150",
        "title": "KEYCHIN No Face &amp; Chihiro Tote Bag Japanese Anime Lovers Gift Animated Movie Themed Shoulder Bag",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/keychin-no-face-amp-chihiro-tote-bag-japanese-anim.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DXFKYBXY?tag=lahcenaitbens-20",
        "asin": "B0DXFKYBXY",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "keychin no face amp chihiro tote bag japanese anim"
        ],
        "rating": 4.8,
        "reviews": 176,
        "slug": "keychin-no-face-amp-chihiro-tote-bag-japanese-anim"
    },
    {
        "id": "prod-151",
        "title": "Ouroboros Art &amp; Design - Studio Ghibli Anime Posters - Hayao Miyazaki - Wall Decoration - Pack o",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/ouroboros-art-amp-design-studio-ghibli-anime-poste.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CM6NZP5Y?tag=lahcenaitbens-20",
        "asin": "B0CM6NZP5Y",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ouroboros art amp design studio ghibli anime poste"
        ],
        "rating": 4.8,
        "reviews": 568,
        "slug": "ouroboros-art-amp-design-studio-ghibli-anime-poste"
    },
    {
        "id": "prod-152",
        "title": "Funko Pop! Animation: Kaiju No.8 - Kikoru Shinomiya - Collectable Vinyl Figure - Gift Idea - Officia",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-kaiju-no-8-kikoru-shinomiya-co.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DP79SGDS?tag=lahcenaitbens-20",
        "asin": "B0DP79SGDS",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation kaiju no 8 kikoru shinomiya co"
        ],
        "rating": 4.8,
        "reviews": 788,
        "slug": "funko-pop-animation-kaiju-no-8-kikoru-shinomiya-co"
    },
    {
        "id": "prod-153",
        "title": "P.M.I. Naruto Shippuden Collectible Mini Figures 12 Pack Deluxe Box | Anime Toy Set Featuring Team 7",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/p-m-i-naruto-shippuden-collectible-mini-figures-12.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FNRYSLJH?tag=lahcenaitbens-20",
        "asin": "B0FNRYSLJH",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "p m i naruto shippuden collectible mini figures 12"
        ],
        "rating": 4.8,
        "reviews": 220,
        "slug": "p-m-i-naruto-shippuden-collectible-mini-figures-12"
    },
    {
        "id": "prod-154",
        "title": "Berserk Volume 8",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/berserk-volume-8.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B073ZJY7H6?tag=lahcenaitbens-20",
        "asin": "B073ZJY7H6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk volume 8"
        ],
        "rating": 4.8,
        "reviews": 383,
        "slug": "berserk-volume-8"
    },
    {
        "id": "prod-155",
        "title": "Attack on Titan 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/attack-on-titan-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1612620248?tag=lahcenaitbens-20",
        "asin": "1612620248",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "attack on titan 1"
        ],
        "rating": 4.8,
        "reviews": 781,
        "slug": "attack-on-titan-1"
    },
    {
        "id": "prod-156",
        "title": "AcowSpt Anime Lover Gifts for Girls Two Sided Throw Pillow Cover - Just A Girl Who Really Loves Anim",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/acowspt-anime-lover-gifts-for-girls-two-sided-thro.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09NR88DN6?tag=lahcenaitbens-20",
        "asin": "B09NR88DN6",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "acowspt anime lover gifts for girls two sided thro"
        ],
        "rating": 4.8,
        "reviews": 301,
        "slug": "acowspt-anime-lover-gifts-for-girls-two-sided-thro"
    },
    {
        "id": "prod-157",
        "title": "ABYSTYLE One Piece Luffy and Sabo Magic Heat Change Ceramic Coffee Tea Mug 16 Oz. Anime Manga Drinkw",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/abystyle-one-piece-luffy-and-sabo-magic-heat-chang.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CW3JHSY2?tag=lahcenaitbens-20",
        "asin": "B0CW3JHSY2",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "abystyle one piece luffy and sabo magic heat chang"
        ],
        "rating": 4.8,
        "reviews": 851,
        "slug": "abystyle-one-piece-luffy-and-sabo-magic-heat-chang"
    },
    {
        "id": "prod-158",
        "title": "Berserk Volume 7",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$4.99",
        "coverUrl": "/images/products/berserk-volume-7.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B073ZJWGBB?tag=lahcenaitbens-20",
        "asin": "B073ZJWGBB",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk volume 7"
        ],
        "rating": 4.8,
        "reviews": 535,
        "slug": "berserk-volume-7"
    },
    {
        "id": "prod-159",
        "title": "Funko POP Animation: Bleach - Uryu Ishida - 1/6 Odds for Rare Chase Variant - Bleach - Collectable V",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$6.00",
        "coverUrl": "/images/products/funko-pop-animation-bleach-uryu-ishida-1-6-odds-fo.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C4RGZPCH?tag=lahcenaitbens-20",
        "asin": "B0C4RGZPCH",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation bleach uryu ishida 1 6 odds fo"
        ],
        "rating": 4.8,
        "reviews": 980,
        "slug": "funko-pop-animation-bleach-uryu-ishida-1-6-odds-fo"
    },
    {
        "id": "prod-160",
        "title": "Funko Pop Animation: Dragon Ball Super: Broly - Goku - (Kid) - Dragon Ball Super Broly - Collectable",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$11.55",
        "coverUrl": "/images/products/funko-pop-animation-dragon-ball-super-broly-goku-k.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D6DBPTJZ?tag=lahcenaitbens-20",
        "asin": "B0D6DBPTJZ",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation dragon ball super broly goku k"
        ],
        "rating": 4.8,
        "reviews": 1044,
        "slug": "funko-pop-animation-dragon-ball-super-broly-goku-k"
    },
    {
        "id": "prod-161",
        "title": "Funko Pop! Animation: Naruto Classic - Sakura Haruno - Collectable Vinyl Figure - Gift Idea - Offici",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$10.00",
        "coverUrl": "/images/products/funko-pop-animation-naruto-classic-sakura-haruno-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DJRXW1SG?tag=lahcenaitbens-20",
        "asin": "B0DJRXW1SG",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation naruto classic sakura haruno c"
        ],
        "rating": 4.8,
        "reviews": 103,
        "slug": "funko-pop-animation-naruto-classic-sakura-haruno-c"
    },
    {
        "id": "prod-162",
        "title": "Funko Pop! Plus: One Piece - Shanks - Collectable Vinyl Figure - Gift Idea - Official Merchandise - ",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.99",
        "coverUrl": "/images/products/funko-pop-plus-one-piece-shanks-collectable-vinyl-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DZXSZ51T?tag=lahcenaitbens-20",
        "asin": "B0DZXSZ51T",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop plus one piece shanks collectable vinyl "
        ],
        "rating": 4.8,
        "reviews": 180,
        "slug": "funko-pop-plus-one-piece-shanks-collectable-vinyl-"
    },
    {
        "id": "prod-163",
        "title": "KILA MILA Anime Cat Plush Stuffed Animal Cute Soft Stuff plushie Gift",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$18.98",
        "coverUrl": "/images/products/kila-mila-anime-cat-plush-stuffed-animal-cute-soft.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0BTVTVSP2?tag=lahcenaitbens-20",
        "asin": "B0BTVTVSP2",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "kila mila anime cat plush stuffed animal cute soft"
        ],
        "rating": 4.8,
        "reviews": 748,
        "slug": "kila-mila-anime-cat-plush-stuffed-animal-cute-soft"
    },
    {
        "id": "prod-164",
        "title": "Funko POP! Keychain: One Piece - Roronoa Zoro Novelty Keyring - Collectable Mini Figure - Stocking F",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$12.20",
        "coverUrl": "/images/products/funko-pop-keychain-one-piece-roronoa-zoro-novelty-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09YT3L4BF?tag=lahcenaitbens-20",
        "asin": "B09YT3L4BF",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop keychain one piece roronoa zoro novelty "
        ],
        "rating": 4.8,
        "reviews": 988,
        "slug": "funko-pop-keychain-one-piece-roronoa-zoro-novelty-"
    },
    {
        "id": "prod-165",
        "title": "Pokemon Beanie, Gloves, and Scarf Set for Boys, 2 or 3 Pcs Winter Accessories, Winter Hat, Knit Gear",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$30.99",
        "coverUrl": "/images/products/pokemon-beanie-gloves-and-scarf-set-for-boys-2-or-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CD2PKZW5?tag=lahcenaitbens-20",
        "asin": "B0CD2PKZW5",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "pokemon beanie gloves and scarf set for boys 2 or "
        ],
        "rating": 4.8,
        "reviews": 144,
        "slug": "pokemon-beanie-gloves-and-scarf-set-for-boys-2-or-"
    },
    {
        "id": "prod-166",
        "title": "Howl's Moving Castle (Japanese Language Version)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/howl-s-moving-castle-japanese-language-version.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B081S792KN?tag=lahcenaitbens-20",
        "asin": "B081S792KN",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "howl s moving castle japanese language version"
        ],
        "rating": 4.8,
        "reviews": 193,
        "slug": "howl-s-moving-castle-japanese-language-version"
    },
    {
        "id": "prod-167",
        "title": "Gvhntk Short Curly Old Man Bald Cap Wig Mad Gray Scientist Synthetic Balding Halloween Anime Cosplay",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/gvhntk-short-curly-old-man-bald-cap-wig-mad-gray-s.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D5QCQBW2?tag=lahcenaitbens-20",
        "asin": "B0D5QCQBW2",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "gvhntk short curly old man bald cap wig mad gray s"
        ],
        "rating": 4.8,
        "reviews": 718,
        "slug": "gvhntk-short-curly-old-man-bald-cap-wig-mad-gray-s"
    },
    {
        "id": "prod-168",
        "title": "ABYSTYLE Studio My Hero Academia Deku One for All SFC Collectible PVC Figure 6.5\" Tall Statue MHA An",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/abystyle-studio-my-hero-academia-deku-one-for-all-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B09MZR38P3?tag=lahcenaitbens-20",
        "asin": "B09MZR38P3",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "abystyle studio my hero academia deku one for all "
        ],
        "rating": 4.8,
        "reviews": 622,
        "slug": "abystyle-studio-my-hero-academia-deku-one-for-all-"
    },
    {
        "id": "prod-169",
        "title": "Alita: Battle Angel",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/alita-battle-angel.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B08GS8STTT?tag=lahcenaitbens-20",
        "asin": "B08GS8STTT",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "alita battle angel"
        ],
        "rating": 4.8,
        "reviews": 885,
        "slug": "alita-battle-angel"
    },
    {
        "id": "prod-170",
        "title": "Funko Pop! Plus: My Hero Academia - Shoto Todoroki - Collectable Vinyl Figure - Gift Idea - Official",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-plus-my-hero-academia-shoto-todoroki-col.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DZXRZGG2?tag=lahcenaitbens-20",
        "asin": "B0DZXRZGG2",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop plus my hero academia shoto todoroki col"
        ],
        "rating": 4.8,
        "reviews": 1060,
        "slug": "funko-pop-plus-my-hero-academia-shoto-todoroki-col"
    },
    {
        "id": "prod-171",
        "title": "Funko Pop Animation: Chainsaw Man - Kobeni - Collectable Vinyl Figure - Gift Idea - Official Merchan",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/funko-pop-animation-chainsaw-man-kobeni-collectabl.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D19LPZJG?tag=lahcenaitbens-20",
        "asin": "B0D19LPZJG",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "funko pop animation chainsaw man kobeni collectabl"
        ],
        "rating": 4.8,
        "reviews": 834,
        "slug": "funko-pop-animation-chainsaw-man-kobeni-collectabl"
    },
    {
        "id": "prod-172",
        "title": "The Anime Café: 50 Iconic Treats, Snacks, and Drinks from Your Favorite Anime",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/the-anime-caf-50-iconic-treats-snacks-and-drinks-f.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1631069918?tag=lahcenaitbens-20",
        "asin": "1631069918",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the anime caf 50 iconic treats snacks and drinks f"
        ],
        "rating": 4.8,
        "reviews": 726,
        "slug": "the-anime-caf-50-iconic-treats-snacks-and-drinks-f"
    },
    {
        "id": "prod-173",
        "title": "JoJo's Bizarre Adventure: Part 6--Stone Ocean, Vol. 7",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/jojo-s-bizarre-adventure-part-6-stone-ocean-vol-7.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974749304?tag=lahcenaitbens-20",
        "asin": "1974749304",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jojo s bizarre adventure part 6 stone ocean vol 7"
        ],
        "rating": 4.8,
        "reviews": 490,
        "slug": "jojo-s-bizarre-adventure-part-6-stone-ocean-vol-7"
    },
    {
        "id": "prod-174",
        "title": "Anime Blanket Gifts for Girls Kawaii Anime Decor for Women Anime Ramen Boba Sketching Flannel Blanke",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/anime-blanket-gifts-for-girls-kawaii-anime-decor-f.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C5X4FN5H?tag=lahcenaitbens-20",
        "asin": "B0C5X4FN5H",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "anime blanket gifts for girls kawaii anime decor f"
        ],
        "rating": 4.8,
        "reviews": 1044,
        "slug": "anime-blanket-gifts-for-girls-kawaii-anime-decor-f"
    },
    {
        "id": "prod-175",
        "title": "Berserk Volume 14",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/berserk-volume-14.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B073ZKR8WC?tag=lahcenaitbens-20",
        "asin": "B073ZKR8WC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk volume 14"
        ],
        "rating": 4.8,
        "reviews": 707,
        "slug": "berserk-volume-14"
    },
    {
        "id": "prod-176",
        "title": "JILANI HANDICRAFT Kid-by Beanie Cute Anime Hat Kawaii Accessories Beanie Slouchy Embroided Face Knit",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/jilani-handicraft-kid-by-beanie-cute-anime-hat-kaw.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CYLFYP78?tag=lahcenaitbens-20",
        "asin": "B0CYLFYP78",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jilani handicraft kid by beanie cute anime hat kaw"
        ],
        "rating": 4.8,
        "reviews": 442,
        "slug": "jilani-handicraft-kid-by-beanie-cute-anime-hat-kaw"
    },
    {
        "id": "prod-177",
        "title": "Tokyo Ghoul Complete Box Set",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$104.99",
        "coverUrl": "/images/products/tokyo-ghoul-complete-box-set.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974703185?tag=lahcenaitbens-20",
        "asin": "1974703185",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "tokyo ghoul complete box set"
        ],
        "rating": 4.8,
        "reviews": 421,
        "slug": "tokyo-ghoul-complete-box-set"
    },
    {
        "id": "prod-178",
        "title": "Death Note (All-in-One Edition)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$39.95",
        "coverUrl": "/images/products/death-note-all-in-one-edition.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421597713?tag=lahcenaitbens-20",
        "asin": "1421597713",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "death note all in one edition"
        ],
        "rating": 4.8,
        "reviews": 579,
        "slug": "death-note-all-in-one-edition"
    },
    {
        "id": "prod-179",
        "title": "Berserk Deluxe Volume 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$26.63",
        "coverUrl": "/images/products/berserk-deluxe-volume-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506711987?tag=lahcenaitbens-20",
        "asin": "1506711987",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk deluxe volume 1"
        ],
        "rating": 4.8,
        "reviews": 456,
        "slug": "berserk-deluxe-volume-1"
    },
    {
        "id": "prod-180",
        "title": "Fullmetal Alchemist Complete Box Set",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$153.99",
        "coverUrl": "/images/products/fullmetal-alchemist-complete-box-set.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421541955?tag=lahcenaitbens-20",
        "asin": "1421541955",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "fullmetal alchemist complete box set"
        ],
        "rating": 4.8,
        "reviews": 1018,
        "slug": "fullmetal-alchemist-complete-box-set"
    },
    {
        "id": "prod-181",
        "title": "FOLREBAS A Libray of Damon Slay Manga Toy Reading 1-23 Complete Box Set Volumes",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$159.80",
        "coverUrl": "/images/products/folrebas-a-libray-of-damon-slay-manga-toy-reading-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FGTLPKY7?tag=lahcenaitbens-20",
        "asin": "B0FGTLPKY7",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "folrebas a libray of damon slay manga toy reading "
        ],
        "rating": 4.8,
        "reviews": 404,
        "slug": "folrebas-a-libray-of-damon-slay-manga-toy-reading-"
    },
    {
        "id": "prod-182",
        "title": "Attack on Titan Season 1 Part 1 Manga Box Set (Attack on Titan Manga Box Sets)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$30.77",
        "coverUrl": "/images/products/attack-on-titan-season-1-part-1-manga-box-set-atta.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1632366991?tag=lahcenaitbens-20",
        "asin": "1632366991",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "attack on titan season 1 part 1 manga box set atta"
        ],
        "rating": 4.8,
        "reviews": 190,
        "slug": "attack-on-titan-season-1-part-1-manga-box-set-atta"
    },
    {
        "id": "prod-183",
        "title": "Trigun Deluxe Edition",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$18.23",
        "coverUrl": "/images/products/trigun-deluxe-edition.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506738710?tag=lahcenaitbens-20",
        "asin": "1506738710",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "trigun deluxe edition"
        ],
        "rating": 4.8,
        "reviews": 1012,
        "slug": "trigun-deluxe-edition"
    },
    {
        "id": "prod-184",
        "title": "A Silent Voice Complete Series Box Set",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$62.91",
        "coverUrl": "/images/products/a-silent-voice-complete-series-box-set.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1632366436?tag=lahcenaitbens-20",
        "asin": "1632366436",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "a silent voice complete series box set"
        ],
        "rating": 4.8,
        "reviews": 847,
        "slug": "a-silent-voice-complete-series-box-set"
    },
    {
        "id": "prod-185",
        "title": "Chainsaw Man, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/chainsaw-man-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974709930?tag=lahcenaitbens-20",
        "asin": "1974709930",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "chainsaw man vol 1"
        ],
        "rating": 4.8,
        "reviews": 293,
        "slug": "chainsaw-man-vol-1"
    },
    {
        "id": "prod-186",
        "title": "Blue Lock Season 1 Part 1 Manga Box Set (Blue Lock Manga Box Set)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$49.34",
        "coverUrl": "/images/products/blue-lock-season-1-part-1-manga-box-set-blue-lock-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CZQ5GD57?tag=lahcenaitbens-20",
        "asin": "B0CZQ5GD57",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "blue lock season 1 part 1 manga box set blue lock "
        ],
        "rating": 4.8,
        "reviews": 458,
        "slug": "blue-lock-season-1-part-1-manga-box-set-blue-lock-"
    },
    {
        "id": "prod-187",
        "title": "My Hero Academia, Vol. 42",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/my-hero-academia-vol-42.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974759180?tag=lahcenaitbens-20",
        "asin": "1974759180",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia vol 42"
        ],
        "rating": 4.8,
        "reviews": 145,
        "slug": "my-hero-academia-vol-42"
    },
    {
        "id": "prod-188",
        "title": "Nana 25th Anniversary Edition, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/nana-25th-anniversary-edition-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974758281?tag=lahcenaitbens-20",
        "asin": "1974758281",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "nana 25th anniversary edition vol 1"
        ],
        "rating": 4.8,
        "reviews": 923,
        "slug": "nana-25th-anniversary-edition-vol-1"
    },
    {
        "id": "prod-189",
        "title": "Phantom Busters, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/phantom-busters-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974757838?tag=lahcenaitbens-20",
        "asin": "1974757838",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "phantom busters vol 1"
        ],
        "rating": 4.8,
        "reviews": 265,
        "slug": "phantom-busters-vol-1"
    },
    {
        "id": "prod-190",
        "title": "Homunculus (Omnibus) Vol. 1-2",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/homunculus-omnibus-vol-1-2.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1685797296?tag=lahcenaitbens-20",
        "asin": "1685797296",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "homunculus omnibus vol 1 2"
        ],
        "rating": 4.8,
        "reviews": 361,
        "slug": "homunculus-omnibus-vol-1-2"
    },
    {
        "id": "prod-191",
        "title": "Haruki Murakami Manga Stories 3: Scheherezade; Sleep",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/haruki-murakami-manga-stories-3-scheherezade-sleep.jpg",
        "affiliateLink": "https://www.amazon.com/dp/480531768X?tag=lahcenaitbens-20",
        "asin": "480531768X",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "haruki murakami manga stories 3 scheherezade sleep"
        ],
        "rating": 4.8,
        "reviews": 747,
        "slug": "haruki-murakami-manga-stories-3-scheherezade-sleep"
    },
    {
        "id": "prod-192",
        "title": "Jujutsu Kaisen Manga Series (Volume 0-18) 19 Books Collection Set by Gege Akutami &amp; Juliet Music",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/jujutsu-kaisen-manga-series-volume-0-18-19-books-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0BX13J824?tag=lahcenaitbens-20",
        "asin": "B0BX13J824",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jujutsu kaisen manga series volume 0 18 19 books c"
        ],
        "rating": 4.8,
        "reviews": 950,
        "slug": "jujutsu-kaisen-manga-series-volume-0-18-19-books-c"
    },
    {
        "id": "prod-193",
        "title": "Tower Dungeon 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/tower-dungeon-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1647294541?tag=lahcenaitbens-20",
        "asin": "1647294541",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "tower dungeon 1"
        ],
        "rating": 4.8,
        "reviews": 1056,
        "slug": "tower-dungeon-1"
    },
    {
        "id": "prod-194",
        "title": "Trigun Maximum Deluxe Edition Volume 3",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/trigun-maximum-deluxe-edition-volume-3.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506738745?tag=lahcenaitbens-20",
        "asin": "1506738745",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "trigun maximum deluxe edition volume 3"
        ],
        "rating": 4.8,
        "reviews": 395,
        "slug": "trigun-maximum-deluxe-edition-volume-3"
    },
    {
        "id": "prod-195",
        "title": "Sakura Pigma Manga Basic Set (005, 01, 05, 08, FB, White)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/sakura-pigma-manga-basic-set-005-01-05-08-fb-white.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B01MR00RI3?tag=lahcenaitbens-20",
        "asin": "B01MR00RI3",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "sakura pigma manga basic set 005 01 05 08 fb white"
        ],
        "rating": 4.8,
        "reviews": 237,
        "slug": "sakura-pigma-manga-basic-set-005-01-05-08-fb-white"
    },
    {
        "id": "prod-196",
        "title": "Monsters We Make, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/monsters-we-make-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FDPXB2XP?tag=lahcenaitbens-20",
        "asin": "B0FDPXB2XP",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "monsters we make vol 1"
        ],
        "rating": 4.8,
        "reviews": 565,
        "slug": "monsters-we-make-vol-1"
    },
    {
        "id": "prod-197",
        "title": "Adabana Volume 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/adabana-volume-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506749291?tag=lahcenaitbens-20",
        "asin": "1506749291",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "adabana volume 1"
        ],
        "rating": 4.8,
        "reviews": 915,
        "slug": "adabana-volume-1"
    },
    {
        "id": "prod-198",
        "title": "Smoking Behind the Supermarket with You 01",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/smoking-behind-the-supermarket-with-you-01.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1646092864?tag=lahcenaitbens-20",
        "asin": "1646092864",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "smoking behind the supermarket with you 01"
        ],
        "rating": 4.8,
        "reviews": 566,
        "slug": "smoking-behind-the-supermarket-with-you-01"
    },
    {
        "id": "prod-199",
        "title": "Jujutsu Kaisen 0",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/jujutsu-kaisen-0.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974720144?tag=lahcenaitbens-20",
        "asin": "1974720144",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jujutsu kaisen 0"
        ],
        "rating": 4.8,
        "reviews": 585,
        "slug": "jujutsu-kaisen-0"
    },
    {
        "id": "prod-200",
        "title": "Unknown Title",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$18.10",
        "coverUrl": "/images/products/unknown-title.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0062976583?tag=lahcenaitbens-20",
        "asin": "0062976583",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "unknown title"
        ],
        "rating": 4.8,
        "reviews": 684,
        "slug": "unknown-title"
    },
    {
        "id": "prod-201",
        "title": "",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$11.08",
        "coverUrl": "/images/products/.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0063256193?tag=lahcenaitbens-20",
        "asin": "0063256193",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            ""
        ],
        "rating": 4.8,
        "reviews": 465,
        "slug": ""
    },
    {
        "id": "prod-202",
        "title": "Canson Graduate Manga Paper, Hard Cover Art Journal, 5.5x8.5 inches, 40 Sheets — Artist Paper for Il",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/canson-graduate-manga-paper-hard-cover-art-journal.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CGXBZVLL?tag=lahcenaitbens-20",
        "asin": "B0CGXBZVLL",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "canson graduate manga paper hard cover art journal"
        ],
        "rating": 4.8,
        "reviews": 619,
        "slug": "canson-graduate-manga-paper-hard-cover-art-journal"
    },
    {
        "id": "prod-203",
        "title": "Jujutsu Kaisen, Vol. 3",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/jujutsu-kaisen-vol-3.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974710041?tag=lahcenaitbens-20",
        "asin": "1974710041",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jujutsu kaisen vol 3"
        ],
        "rating": 4.8,
        "reviews": 184,
        "slug": "jujutsu-kaisen-vol-3"
    },
    {
        "id": "prod-204",
        "title": "Blue Lock 24",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/blue-lock-24.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DXPJVJLH?tag=lahcenaitbens-20",
        "asin": "B0DXPJVJLH",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "blue lock 24"
        ],
        "rating": 4.8,
        "reviews": 645,
        "slug": "blue-lock-24"
    },
    {
        "id": "prod-205",
        "title": "Gachiakuta 8",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/gachiakuta-8.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DTPDN4VC?tag=lahcenaitbens-20",
        "asin": "B0DTPDN4VC",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "gachiakuta 8"
        ],
        "rating": 4.8,
        "reviews": 992,
        "slug": "gachiakuta-8"
    },
    {
        "id": "prod-206",
        "title": "Tower Dungeon 3",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/tower-dungeon-3.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1647294703?tag=lahcenaitbens-20",
        "asin": "1647294703",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "tower dungeon 3"
        ],
        "rating": 4.8,
        "reviews": 136,
        "slug": "tower-dungeon-3"
    },
    {
        "id": "prod-207",
        "title": "H.P. Lovecraft's At the Mountains of Madness Deluxe Edition (Manga) (H.P. Lovecraft Manga)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/h-p-lovecraft-s-at-the-mountains-of-madness-deluxe.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1506740693?tag=lahcenaitbens-20",
        "asin": "1506740693",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "h p lovecraft s at the mountains of madness deluxe"
        ],
        "rating": 4.8,
        "reviews": 658,
        "slug": "h-p-lovecraft-s-at-the-mountains-of-madness-deluxe"
    },
    {
        "id": "prod-208",
        "title": "Monster: The Perfect Edition, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/monster-the-perfect-edition-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/142156906X?tag=lahcenaitbens-20",
        "asin": "142156906X",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "monster the perfect edition vol 1"
        ],
        "rating": 4.8,
        "reviews": 436,
        "slug": "monster-the-perfect-edition-vol-1"
    },
    {
        "id": "prod-209",
        "title": "Leviathan Volume 2",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/leviathan-volume-2.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1419778315?tag=lahcenaitbens-20",
        "asin": "1419778315",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "leviathan volume 2"
        ],
        "rating": 4.8,
        "reviews": 863,
        "slug": "leviathan-volume-2"
    },
    {
        "id": "prod-210",
        "title": "My Hero Academia, Vol. 38",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/my-hero-academia-vol-38.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974745848?tag=lahcenaitbens-20",
        "asin": "1974745848",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia vol 38"
        ],
        "rating": 4.8,
        "reviews": 616,
        "slug": "my-hero-academia-vol-38"
    },
    {
        "id": "prod-211",
        "title": "Dragon Ball Z, Vol. 1 (VIZBIG Edition)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/dragon-ball-z-vol-1-vizbig-edition.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421520648?tag=lahcenaitbens-20",
        "asin": "1421520648",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "dragon ball z vol 1 vizbig edition"
        ],
        "rating": 4.8,
        "reviews": 589,
        "slug": "dragon-ball-z-vol-1-vizbig-edition"
    },
    {
        "id": "prod-212",
        "title": "Gleipnir Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/gleipnir-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B07P6DWM83?tag=lahcenaitbens-20",
        "asin": "B07P6DWM83",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "gleipnir vol 1"
        ],
        "rating": 4.8,
        "reviews": 1051,
        "slug": "gleipnir-vol-1"
    },
    {
        "id": "prod-213",
        "title": "Kagurabachi, Vol. 2",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/kagurabachi-vol-2.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974752712?tag=lahcenaitbens-20",
        "asin": "1974752712",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "kagurabachi vol 2"
        ],
        "rating": 4.8,
        "reviews": 314,
        "slug": "kagurabachi-vol-2"
    },
    {
        "id": "prod-214",
        "title": "BLAME! 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/blame-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1942993773?tag=lahcenaitbens-20",
        "asin": "1942993773",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "blame 1"
        ],
        "rating": 4.8,
        "reviews": 484,
        "slug": "blame-1"
    },
    {
        "id": "prod-215",
        "title": "My Hero Academia, Vol. 40",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/my-hero-academia-vol-40.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974752739?tag=lahcenaitbens-20",
        "asin": "1974752739",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia vol 40"
        ],
        "rating": 4.8,
        "reviews": 854,
        "slug": "my-hero-academia-vol-40"
    },
    {
        "id": "prod-216",
        "title": "Jujutsu Kaisen, Vol. 29",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$10.19",
        "coverUrl": "/images/products/jujutsu-kaisen-vol-29.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974762017?tag=lahcenaitbens-20",
        "asin": "1974762017",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jujutsu kaisen vol 29"
        ],
        "rating": 4.8,
        "reviews": 181,
        "slug": "jujutsu-kaisen-vol-29"
    },
    {
        "id": "prod-217",
        "title": "Gachiakuta 7",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$11.04",
        "coverUrl": "/images/products/gachiakuta-7.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DKND4K22?tag=lahcenaitbens-20",
        "asin": "B0DKND4K22",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "gachiakuta 7"
        ],
        "rating": 4.8,
        "reviews": 989,
        "slug": "gachiakuta-7"
    },
    {
        "id": "prod-218",
        "title": "Ask and You Will Receive, Vol. 3 (Yaoi Manga)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$6.99",
        "coverUrl": "/images/products/ask-and-you-will-receive-vol-3-yaoi-manga.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FT66DF8Y?tag=lahcenaitbens-20",
        "asin": "B0FT66DF8Y",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "ask and you will receive vol 3 yaoi manga"
        ],
        "rating": 4.8,
        "reviews": 274,
        "slug": "ask-and-you-will-receive-vol-3-yaoi-manga"
    },
    {
        "id": "prod-219",
        "title": "My Hero Academia, Vol. 12",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$7.05",
        "coverUrl": "/images/products/my-hero-academia-vol-12.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1421597012?tag=lahcenaitbens-20",
        "asin": "1421597012",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia vol 12"
        ],
        "rating": 4.8,
        "reviews": 683,
        "slug": "my-hero-academia-vol-12"
    },
    {
        "id": "prod-220",
        "title": "The Guy She Was Interested In Wasn't a Guy at All, Vol. 3 (Volume 3)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$17.00",
        "coverUrl": "/images/products/the-guy-she-was-interested-in-wasn-t-a-guy-at-all-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F6ML3XT9?tag=lahcenaitbens-20",
        "asin": "B0F6ML3XT9",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the guy she was interested in wasn t a guy at all "
        ],
        "rating": 4.8,
        "reviews": 754,
        "slug": "the-guy-she-was-interested-in-wasn-t-a-guy-at-all-"
    },
    {
        "id": "prod-221",
        "title": "My Hero Academia, Vol. 41",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/my-hero-academia-vol-41.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974755886?tag=lahcenaitbens-20",
        "asin": "1974755886",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "my hero academia vol 41"
        ],
        "rating": 4.8,
        "reviews": 385,
        "slug": "my-hero-academia-vol-41"
    },
    {
        "id": "prod-222",
        "title": "Dai Dark - Vol. 1-4 Box Set",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$38.49",
        "coverUrl": "/images/products/dai-dark-vol-1-4-box-set.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C7R8HQPS?tag=lahcenaitbens-20",
        "asin": "B0C7R8HQPS",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "dai dark vol 1 4 box set"
        ],
        "rating": 4.8,
        "reviews": 395,
        "slug": "dai-dark-vol-1-4-box-set"
    },
    {
        "id": "prod-223",
        "title": "Plus-Sized Misadventures in Love!, Volume 1: A Manga Series for Fans of Workplace Romance, Body Posi",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$7.14",
        "coverUrl": "/images/products/plus-sized-misadventures-in-love-volume-1-a-manga-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0063458144?tag=lahcenaitbens-20",
        "asin": "0063458144",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "plus sized misadventures in love volume 1 a manga "
        ],
        "rating": 4.8,
        "reviews": 172,
        "slug": "plus-sized-misadventures-in-love-volume-1-a-manga-"
    },
    {
        "id": "prod-224",
        "title": "JoJo's Bizarre Adventure: Part 7--Steel Ball Run, Vol. 2",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$21.94",
        "coverUrl": "/images/products/jojo-s-bizarre-adventure-part-7-steel-ball-run-vol.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974755177?tag=lahcenaitbens-20",
        "asin": "1974755177",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "jojo s bizarre adventure part 7 steel ball run vol"
        ],
        "rating": 4.8,
        "reviews": 780,
        "slug": "jojo-s-bizarre-adventure-part-7-steel-ball-run-vol"
    },
    {
        "id": "prod-225",
        "title": "Backstabbed in a Backwater Dungeon: My Party Tried to Kill Me, But Thanks to an Infinite Gacha I Got",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.99",
        "coverUrl": "/images/products/backstabbed-in-a-backwater-dungeon-my-party-tried-.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DXM838GM?tag=lahcenaitbens-20",
        "asin": "B0DXM838GM",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "backstabbed in a backwater dungeon my party tried "
        ],
        "rating": 4.8,
        "reviews": 215,
        "slug": "backstabbed-in-a-backwater-dungeon-my-party-tried-"
    },
    {
        "id": "prod-226",
        "title": "Demon Slayer: Kimetsu no Yaiba, Vol. 3",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.77",
        "coverUrl": "/images/products/demon-slayer-kimetsu-no-yaiba-vol-3.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1974700542?tag=lahcenaitbens-20",
        "asin": "1974700542",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "demon slayer kimetsu no yaiba vol 3"
        ],
        "rating": 4.8,
        "reviews": 980,
        "slug": "demon-slayer-kimetsu-no-yaiba-vol-3"
    },
    {
        "id": "prod-227",
        "title": "Berserk Volume 11",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$4.99",
        "coverUrl": "/images/products/berserk-volume-11.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B073ZJSN4C?tag=lahcenaitbens-20",
        "asin": "B073ZJSN4C",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "berserk volume 11"
        ],
        "rating": 4.8,
        "reviews": 822,
        "slug": "berserk-volume-11"
    },
    {
        "id": "prod-228",
        "title": "Villains Are Destined to Die, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$10.62",
        "coverUrl": "/images/products/villains-are-destined-to-die-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0B5JTTG2N?tag=lahcenaitbens-20",
        "asin": "B0B5JTTG2N",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "villains are destined to die vol 1"
        ],
        "rating": 4.8,
        "reviews": 530,
        "slug": "villains-are-destined-to-die-vol-1"
    },
    {
        "id": "prod-229",
        "title": "Solo Leveling, Vol. 1 (comic) (Volume 1) (Solo Leveling (comic), 1)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/solo-leveling-vol-1-comic-volume-1-solo-leveling-c.jpg",
        "affiliateLink": "https://www.amazon.com/dp/1975319435?tag=lahcenaitbens-20",
        "asin": "1975319435",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "solo leveling vol 1 comic volume 1 solo leveling c"
        ],
        "rating": 4.8,
        "reviews": 503,
        "slug": "solo-leveling-vol-1-comic-volume-1-solo-leveling-c"
    },
    {
        "id": "prod-230",
        "title": "Omniscient Reader's Viewpoint, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$14.03",
        "coverUrl": "/images/products/omniscient-reader-s-viewpoint-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0CCNFHFZD?tag=lahcenaitbens-20",
        "asin": "B0CCNFHFZD",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "omniscient reader s viewpoint vol 1"
        ],
        "rating": 4.8,
        "reviews": 391,
        "slug": "omniscient-reader-s-viewpoint-vol-1"
    },
    {
        "id": "prod-231",
        "title": "Painter of the Night Vol. 1 (Painter of the Night (Manhwa))",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$22.94",
        "coverUrl": "/images/products/painter-of-the-night-vol-1-painter-of-the-night-ma.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F211KM9T?tag=lahcenaitbens-20",
        "asin": "B0F211KM9T",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "painter of the night vol 1 painter of the night ma"
        ],
        "rating": 4.8,
        "reviews": 945,
        "slug": "painter-of-the-night-vol-1-painter-of-the-night-ma"
    },
    {
        "id": "prod-232",
        "title": "Kill the Villainess, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.99",
        "coverUrl": "/images/products/kill-the-villainess-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0DF75B2QX?tag=lahcenaitbens-20",
        "asin": "B0DF75B2QX",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "kill the villainess vol 1"
        ],
        "rating": 4.8,
        "reviews": 1059,
        "slug": "kill-the-villainess-vol-1"
    },
    {
        "id": "prod-233",
        "title": "Wet Sand, Volume 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$10.05",
        "coverUrl": "/images/products/wet-sand-volume-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0593874633?tag=lahcenaitbens-20",
        "asin": "0593874633",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "wet sand volume 1"
        ],
        "rating": 4.8,
        "reviews": 821,
        "slug": "wet-sand-volume-1"
    },
    {
        "id": "prod-234",
        "title": "The Broken Ring, Volume 1: This Marriage Will Fail Anyway",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$16.99",
        "coverUrl": "/images/products/the-broken-ring-volume-1-this-marriage-will-fail-a.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0593972635?tag=lahcenaitbens-20",
        "asin": "0593972635",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the broken ring volume 1 this marriage will fail a"
        ],
        "rating": 4.8,
        "reviews": 570,
        "slug": "the-broken-ring-volume-1-this-marriage-will-fail-a"
    },
    {
        "id": "prod-235",
        "title": "Marriage of Convenience, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$9.99",
        "coverUrl": "/images/products/marriage-of-convenience-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F3WYD2MK?tag=lahcenaitbens-20",
        "asin": "B0F3WYD2MK",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "marriage of convenience vol 1"
        ],
        "rating": 4.8,
        "reviews": 301,
        "slug": "marriage-of-convenience-vol-1"
    },
    {
        "id": "prod-236",
        "title": "Villains Are Destined to Die, Vol. 8",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$18.64",
        "coverUrl": "/images/products/villains-are-destined-to-die-vol-8.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0F9W7GK56?tag=lahcenaitbens-20",
        "asin": "B0F9W7GK56",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "villains are destined to die vol 8"
        ],
        "rating": 4.8,
        "reviews": 504,
        "slug": "villains-are-destined-to-die-vol-8"
    },
    {
        "id": "prod-237",
        "title": "Under the Oak Tree: Volume 1 (The Comic) (Under the Oak Tree - Comic)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$19.79",
        "coverUrl": "/images/products/under-the-oak-tree-volume-1-the-comic-under-the-oa.jpg",
        "affiliateLink": "https://www.amazon.com/dp/0593871286?tag=lahcenaitbens-20",
        "asin": "0593871286",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "under the oak tree volume 1 the comic under the oa"
        ],
        "rating": 4.8,
        "reviews": 754,
        "slug": "under-the-oak-tree-volume-1-the-comic-under-the-oa"
    },
    {
        "id": "prod-238",
        "title": "Solo Leveling, Vol. 10 (comic) (Solo Leveling (comic), 10)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/solo-leveling-vol-10-comic-solo-leveling-comic-10.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0D78GTBND?tag=lahcenaitbens-20",
        "asin": "B0D78GTBND",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "solo leveling vol 10 comic solo leveling comic 10"
        ],
        "rating": 4.8,
        "reviews": 293,
        "slug": "solo-leveling-vol-10-comic-solo-leveling-comic-10"
    },
    {
        "id": "prod-239",
        "title": "Solo Leveling, Vol. 14 (comic): Side Stories 1 (Solo Leveling (comic), 14)",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/solo-leveling-vol-14-comic-side-stories-1-solo-lev.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FGX77BMM?tag=lahcenaitbens-20",
        "asin": "B0FGX77BMM",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "solo leveling vol 14 comic side stories 1 solo lev"
        ],
        "rating": 4.8,
        "reviews": 278,
        "slug": "solo-leveling-vol-14-comic-side-stories-1-solo-lev"
    },
    {
        "id": "prod-240",
        "title": "The Remarried Empress, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/the-remarried-empress-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0B5JSZTTB?tag=lahcenaitbens-20",
        "asin": "B0B5JSZTTB",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "the remarried empress vol 1"
        ],
        "rating": 4.8,
        "reviews": 339,
        "slug": "the-remarried-empress-vol-1"
    },
    {
        "id": "prod-241",
        "title": "Unknown Title",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/unknown-title.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0FT9Y7TFM?tag=lahcenaitbens-20",
        "asin": "B0FT9Y7TFM",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "unknown title"
        ],
        "rating": 4.8,
        "reviews": 228,
        "slug": "unknown-title"
    },
    {
        "id": "prod-242",
        "title": "Overgeared, Vol. 1",
        "description": "Official authentic anime merchandise. High quality and verified.",
        "price": "$25.00",
        "coverUrl": "/images/products/overgeared-vol-1.jpg",
        "affiliateLink": "https://www.amazon.com/dp/B0C4KHGDSD?tag=lahcenaitbens-20",
        "asin": "B0C4KHGDSD",
        "category": "Collectible",
        "keywords": [
            "anime",
            "merch",
            "collectible",
            "overgeared vol 1"
        ],
        "rating": 4.8,
        "reviews": 632,
        "slug": "overgeared-vol-1"
    }
];
