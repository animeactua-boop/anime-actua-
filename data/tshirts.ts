export interface TShirt {
    id: string;
    title: string;
    description: string;
    price: string;
    coverUrl: string;
    affiliateLink: string;
    category: 'T-Shirt';
    keywords: string[];
    rating?: number;
    reviews?: number;
    asin?: string;
    slug: string;
}

export const createAffiliateLink = (asin: string) => {
    return `https://www.amazon.com/dp/${asin}?tag=lahcenaitbens-20`;
};

export const tshirts: TShirt[] = [
    {
    "id": "tshirt-1",
    "title": "THE PIRATE KING Anime Pirate Captain Tee Tuxedo T-Shirt Funny Cosplay Costume Tee Crewneck Short Sle",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$14.99",
    "coverUrl": "/images/tshirts/the-pirate-king-anime-pirate-captain-tee-tuxedo-t-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DDC4C7JT?tag=lahcenaitbens-20",
    "asin": "B0DDC4C7JT",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "the pirate king anime pirate captain tee tuxedo t "
    ],
    "rating": 4.8,
    "reviews": 315,
    "slug": "the-pirate-king-anime-pirate-captain-tee-tuxedo-t-"
},
    {
    "id": "tshirt-2",
    "title": "Y2k Aesthetic Detachable Sleeve T-Shirt Women Kawaii Cat Girl Anime Print Cute Sweatshirts Fairycore",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$14.99",
    "coverUrl": "/images/tshirts/y2k-aesthetic-detachable-sleeve-t-shirt-women-kawa.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CLKP47RL?tag=lahcenaitbens-20",
    "asin": "B0CLKP47RL",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "y2k aesthetic detachable sleeve t shirt women kawa"
    ],
    "rating": 4.8,
    "reviews": 80,
    "slug": "y2k-aesthetic-detachable-sleeve-t-shirt-women-kawa"
},
    {
    "id": "tshirt-3",
    "title": "One Piece Pajama Set 2-Piece T shirt and Shorts Set Boys Summer PJ Set Loungewear Kids Clothing Matc",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$30.39",
    "coverUrl": "/images/tshirts/one-piece-pajama-set-2-piece-t-shirt-and-shorts-se.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CS6WNTZT?tag=lahcenaitbens-20",
    "asin": "B0CS6WNTZT",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "one piece pajama set 2 piece t shirt and shorts se"
    ],
    "rating": 4.8,
    "reviews": 188,
    "slug": "one-piece-pajama-set-2-piece-t-shirt-and-shorts-se"
},
    {
    "id": "tshirt-4",
    "title": "Kawaii Oversized T-Shirt Cute Pink Anime Shirt Japanese Harajuku Patchwork Tee Cartoon Print Loose T",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$17.99",
    "coverUrl": "/images/tshirts/kawaii-oversized-t-shirt-cute-pink-anime-shirt-jap.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CZJ3G79Q?tag=lahcenaitbens-20",
    "asin": "B0CZJ3G79Q",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "kawaii oversized t shirt cute pink anime shirt jap"
    ],
    "rating": 4.8,
    "reviews": 443,
    "slug": "kawaii-oversized-t-shirt-cute-pink-anime-shirt-jap"
},
    {
    "id": "tshirt-5",
    "title": "Dragonball Z Goku Character Men's Pyjamas Short OR Long Leg Options",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/dragonball-z-goku-character-men-s-pyjamas-short-or.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B08KTR4H15?tag=lahcenaitbens-20",
    "asin": "B08KTR4H15",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "dragonball z goku character men s pyjamas short or"
    ],
    "rating": 4.8,
    "reviews": 489,
    "slug": "dragonball-z-goku-character-men-s-pyjamas-short-or"
},
    {
    "id": "tshirt-6",
    "title": "MISS POPULAR Girls 2-Pack Anime Japanese Art Print Super Soft Short Sleeve T-Shirts Cute Design| Siz",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$16.99",
    "coverUrl": "/images/tshirts/miss-popular-girls-2-pack-anime-japanese-art-print.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09XJHBXC8?tag=lahcenaitbens-20",
    "asin": "B09XJHBXC8",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "miss popular girls 2 pack anime japanese art print"
    ],
    "rating": 4.8,
    "reviews": 482,
    "slug": "miss-popular-girls-2-pack-anime-japanese-art-print"
},
    {
    "id": "tshirt-7",
    "title": "Get Trend Pajama Set for Boys, Long Sleeve T Shirt and Elastic Waist PJ Pants, Anime Character Sleep",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$30.19",
    "coverUrl": "/images/tshirts/get-trend-pajama-set-for-boys-long-sleeve-t-shirt-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FC94V1D9?tag=lahcenaitbens-20",
    "asin": "B0FC94V1D9",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "get trend pajama set for boys long sleeve t shirt "
    ],
    "rating": 4.8,
    "reviews": 512,
    "slug": "get-trend-pajama-set-for-boys-long-sleeve-t-shirt-"
},
    {
    "id": "tshirt-8",
    "title": "Women Goth T Shirt Y2K Harajuku Graphic Tops Cotton Anime Clothes",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$15.19",
    "coverUrl": "/images/tshirts/women-goth-t-shirt-y2k-harajuku-graphic-tops-cotto.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09B3N3Y9N?tag=lahcenaitbens-20",
    "asin": "B09B3N3Y9N",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "women goth t shirt y2k harajuku graphic tops cotto"
    ],
    "rating": 4.8,
    "reviews": 469,
    "slug": "women-goth-t-shirt-y2k-harajuku-graphic-tops-cotto"
},
    {
    "id": "tshirt-9",
    "title": "Nintendo Men's Anime Slice T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$14.99",
    "coverUrl": "/images/tshirts/nintendo-men-s-anime-slice-t-shirt.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0991WSRS4?tag=lahcenaitbens-20",
    "asin": "B0991WSRS4",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "nintendo men s anime slice t shirt"
    ],
    "rating": 4.8,
    "reviews": 198,
    "slug": "nintendo-men-s-anime-slice-t-shirt"
},
    {
    "id": "tshirt-10",
    "title": "Women Summer Gothic T-Shirt Anime Aesthetic Print Harajuku Fashion Casual Tops",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$17.99",
    "coverUrl": "/images/tshirts/women-summer-gothic-t-shirt-anime-aesthetic-print-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B096ZYNBHV?tag=lahcenaitbens-20",
    "asin": "B096ZYNBHV",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "women summer gothic t shirt anime aesthetic print "
    ],
    "rating": 4.8,
    "reviews": 391,
    "slug": "women-summer-gothic-t-shirt-anime-aesthetic-print-"
},
    {
    "id": "tshirt-11",
    "title": "Breast Cancer Shirt - in October We Wear Pink T-Shirt - The 4th of July Shirts for Women",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/breast-cancer-shirt-in-october-we-wear-pink-t-shir.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FKH7HS8Z?tag=lahcenaitbens-20",
    "asin": "B0FKH7HS8Z",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "breast cancer shirt in october we wear pink t shir"
    ],
    "rating": 4.8,
    "reviews": 80,
    "slug": "breast-cancer-shirt-in-october-we-wear-pink-t-shir"
},
    {
    "id": "tshirt-12",
    "title": "JoJo's Bizarre Adventure Shirt Anime Fashion Trend t-Shirt Unisex Short-Sleeved Tops Teen Fans Gifts",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/jojo-s-bizarre-adventure-shirt-anime-fashion-trend.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0D9V913BL?tag=lahcenaitbens-20",
    "asin": "B0D9V913BL",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "jojo s bizarre adventure shirt anime fashion trend"
    ],
    "rating": 4.8,
    "reviews": 475,
    "slug": "jojo-s-bizarre-adventure-shirt-anime-fashion-trend"
},
    {
    "id": "tshirt-13",
    "title": "LAOLIUSN Traditional Chinese Dragon T-Shirt Funny Anime Graphic Tee Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/laoliusn-traditional-chinese-dragon-t-shirt-funny-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DFT4Y9P3?tag=lahcenaitbens-20",
    "asin": "B0DFT4Y9P3",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "laoliusn traditional chinese dragon t shirt funny "
    ],
    "rating": 4.8,
    "reviews": 204,
    "slug": "laoliusn-traditional-chinese-dragon-t-shirt-funny-"
},
    {
    "id": "tshirt-14",
    "title": "XYXIONGMAO Shirt Techwear Shirts Streetwear Men Tactical Japanese Hip Hop Anime Mens Graphic Gothic ",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/xyxiongmao-shirt-techwear-shirts-streetwear-men-ta.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B08ZD3TYW8?tag=lahcenaitbens-20",
    "asin": "B08ZD3TYW8",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "xyxiongmao shirt techwear shirts streetwear men ta"
    ],
    "rating": 4.8,
    "reviews": 102,
    "slug": "xyxiongmao-shirt-techwear-shirts-streetwear-men-ta"
},
    {
    "id": "tshirt-15",
    "title": "JoJo's Bizarre Adventure Shirt Anime Fashion Trend t-Shirt Unisex Short-Sleeved Tops Teen Fans Gifts",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/jojo-s-bizarre-adventure-shirt-anime-fashion-trend.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0C1S9L436?tag=lahcenaitbens-20",
    "asin": "B0C1S9L436",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "jojo s bizarre adventure shirt anime fashion trend"
    ],
    "rating": 4.8,
    "reviews": 413,
    "slug": "jojo-s-bizarre-adventure-shirt-anime-fashion-trend"
},
    {
    "id": "tshirt-16",
    "title": "Mother Day Shirt for Women - Dad Shirts On Father's Day - Tshirt for Daddy Gifts for Dads from Daugh",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/mother-day-shirt-for-women-dad-shirts-on-father-s-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FKLXVJRJ?tag=lahcenaitbens-20",
    "asin": "B0FKLXVJRJ",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "mother day shirt for women dad shirts on father s "
    ],
    "rating": 4.8,
    "reviews": 211,
    "slug": "mother-day-shirt-for-women-dad-shirts-on-father-s-"
},
    {
    "id": "tshirt-17",
    "title": "Mens Bleach Manga Anime T-Shirt - Bleach Ichigo Kurosaki Mens Fashion Shirt - Bleach Tee",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/mens-bleach-manga-anime-t-shirt-bleach-ichigo-kuro.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B00U0HE99G?tag=lahcenaitbens-20",
    "asin": "B00U0HE99G",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "mens bleach manga anime t shirt bleach ichigo kuro"
    ],
    "rating": 4.8,
    "reviews": 375,
    "slug": "mens-bleach-manga-anime-t-shirt-bleach-ichigo-kuro"
},
    {
    "id": "tshirt-18",
    "title": "Mobile Suit Gundam Anime Ms Gundam and Mecha Japanese Men's Short Sleeve T Shirt Graphic Tees",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/mobile-suit-gundam-anime-ms-gundam-and-mecha-japan.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0BVGS1MW5?tag=lahcenaitbens-20",
    "asin": "B0BVGS1MW5",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "mobile suit gundam anime ms gundam and mecha japan"
    ],
    "rating": 4.8,
    "reviews": 317,
    "slug": "mobile-suit-gundam-anime-ms-gundam-and-mecha-japan"
},
    {
    "id": "tshirt-19",
    "title": "Dont Worry I Have A Plan Shirt for Men - Board Game Shirts - Dungeon Daddy Tshirt - RPG Graphic Tee",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/dont-worry-i-have-a-plan-shirt-for-men-board-game-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FKM5FSHP?tag=lahcenaitbens-20",
    "asin": "B0FKM5FSHP",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "dont worry i have a plan shirt for men board game "
    ],
    "rating": 4.8,
    "reviews": 96,
    "slug": "dont-worry-i-have-a-plan-shirt-for-men-board-game-"
},
    {
    "id": "tshirt-20",
    "title": "Men's 90s Vintage Anime Graphic Shirts Summer Casual Hip Hop Tee Streetwear Harajuku Top Tshirt Y2K ",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/men-s-90s-vintage-anime-graphic-shirts-summer-casu.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CVMZ6W9M?tag=lahcenaitbens-20",
    "asin": "B0CVMZ6W9M",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "men s 90s vintage anime graphic shirts summer casu"
    ],
    "rating": 4.8,
    "reviews": 396,
    "slug": "men-s-90s-vintage-anime-graphic-shirts-summer-casu"
},
    {
    "id": "tshirt-21",
    "title": "Demon Hunter Shirt – Anime Warrior Graphic Tee – Dark Fantasy Aesthetic Unisex T-Shirt – Handmade An",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/demon-hunter-shirt-anime-warrior-graphic-tee-dark-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0G4FHX29T?tag=lahcenaitbens-20",
    "asin": "B0G4FHX29T",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "demon hunter shirt anime warrior graphic tee dark "
    ],
    "rating": 4.8,
    "reviews": 452,
    "slug": "demon-hunter-shirt-anime-warrior-graphic-tee-dark-"
},
    {
    "id": "tshirt-22",
    "title": "Kindcall Lightweight Mock Turtleneck Crop Tops Long Sleeve Casual Base Layer for Women",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$8.49",
    "coverUrl": "/images/tshirts/kindcall-lightweight-mock-turtleneck-crop-tops-lon.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09CW5L6BH?tag=lahcenaitbens-20",
    "asin": "B09CW5L6BH",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "kindcall lightweight mock turtleneck crop tops lon"
    ],
    "rating": 4.8,
    "reviews": 267,
    "slug": "kindcall-lightweight-mock-turtleneck-crop-tops-lon"
},
    {
    "id": "tshirt-23",
    "title": "Eat Sleep Anime Gaming Repeat Shirt – Japanese Otaku Women",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$16.99",
    "coverUrl": "/images/tshirts/eat-sleep-anime-gaming-repeat-shirt-japanese-otaku.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FY2Y9C17?tag=lahcenaitbens-20",
    "asin": "B0FY2Y9C17",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "eat sleep anime gaming repeat shirt japanese otaku"
    ],
    "rating": 4.8,
    "reviews": 273,
    "slug": "eat-sleep-anime-gaming-repeat-shirt-japanese-otaku"
},
    {
    "id": "tshirt-24",
    "title": "JoJo's Bizarre Adventure Shirt Anime Fashion Trend t-Shirt Unisex Short-Sleeved Tops Teen Fans Gifts",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$21.99",
    "coverUrl": "/images/tshirts/jojo-s-bizarre-adventure-shirt-anime-fashion-trend.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0C1SCZJVM?tag=lahcenaitbens-20",
    "asin": "B0C1SCZJVM",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "jojo s bizarre adventure shirt anime fashion trend"
    ],
    "rating": 4.8,
    "reviews": 521,
    "slug": "jojo-s-bizarre-adventure-shirt-anime-fashion-trend"
},
    {
    "id": "tshirt-25",
    "title": "Skateboard Frog Summer Women Short Sleeve T-Shirt Cartoon Printing Pattern Kawaii Korean Tops",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$15.19",
    "coverUrl": "/images/tshirts/skateboard-frog-summer-women-short-sleeve-t-shirt-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B091T9Z4DZ?tag=lahcenaitbens-20",
    "asin": "B091T9Z4DZ",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "skateboard frog summer women short sleeve t shirt "
    ],
    "rating": 4.8,
    "reviews": 239,
    "slug": "skateboard-frog-summer-women-short-sleeve-t-shirt-"
},
    {
    "id": "tshirt-26",
    "title": "Calibear Prints Fujiwara Tofu Shop Initial D GT86 Trueno Corolla AE86 Hachi-ROKU Drift Car Anime T-S",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/calibear-prints-fujiwara-tofu-shop-initial-d-gt86-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0BHFBRFLY?tag=lahcenaitbens-20",
    "asin": "B0BHFBRFLY",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "calibear prints fujiwara tofu shop initial d gt86 "
    ],
    "rating": 4.8,
    "reviews": 425,
    "slug": "calibear-prints-fujiwara-tofu-shop-initial-d-gt86-"
},
    {
    "id": "tshirt-27",
    "title": "Naruto T-Shirt Men's Shadow Clone Hand Seal Short Sleeve Graphic Top",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/naruto-t-shirt-men-s-shadow-clone-hand-seal-short-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FDH1Y743?tag=lahcenaitbens-20",
    "asin": "B0FDH1Y743",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "naruto t shirt men s shadow clone hand seal short "
    ],
    "rating": 4.8,
    "reviews": 519,
    "slug": "naruto-t-shirt-men-s-shadow-clone-hand-seal-short-"
},
    {
    "id": "tshirt-28",
    "title": "Kawaii Harajuku Fashion Pastel Goth Loose Crewneck Soft Japanese Style Cute Anime Girl Print T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/kawaii-harajuku-fashion-pastel-goth-loose-crewneck.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0964Y17WP?tag=lahcenaitbens-20",
    "asin": "B0964Y17WP",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "kawaii harajuku fashion pastel goth loose crewneck"
    ],
    "rating": 4.8,
    "reviews": 324,
    "slug": "kawaii-harajuku-fashion-pastel-goth-loose-crewneck"
},
    {
    "id": "tshirt-29",
    "title": "Anime Shippuden, Itachi Uchiha, Anime Ninja Silhouette Tee, Unisex Vintage Y2K Oversized Graphic T-S",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/anime-shippuden-itachi-uchiha-anime-ninja-silhouet.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DPZGNP2N?tag=lahcenaitbens-20",
    "asin": "B0DPZGNP2N",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "anime shippuden itachi uchiha anime ninja silhouet"
    ],
    "rating": 4.8,
    "reviews": 186,
    "slug": "anime-shippuden-itachi-uchiha-anime-ninja-silhouet"
},
    {
    "id": "tshirt-30",
    "title": "Slayer Demon Anime Graphic Art Men's Long Sleeve T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/slayer-demon-anime-graphic-art-men-s-long-sleeve-t.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CWDMJ1FK?tag=lahcenaitbens-20",
    "asin": "B0CWDMJ1FK",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "slayer demon anime graphic art men s long sleeve t"
    ],
    "rating": 4.8,
    "reviews": 340,
    "slug": "slayer-demon-anime-graphic-art-men-s-long-sleeve-t"
},
    {
    "id": "tshirt-31",
    "title": "One Piece Shirt, Short Sleeve Boys Shirt, Kids Tshirt, Anime T-Shirt for Summer, Cotton Boys T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/one-piece-shirt-short-sleeve-boys-shirt-kids-tshir.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FD3Y78LP?tag=lahcenaitbens-20",
    "asin": "B0FD3Y78LP",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "one piece shirt short sleeve boys shirt kids tshir"
    ],
    "rating": 4.8,
    "reviews": 340,
    "slug": "one-piece-shirt-short-sleeve-boys-shirt-kids-tshir"
},
    {
    "id": "tshirt-32",
    "title": "Funko Boxed Tee: Naruto - Naruto Uzumaki vs Pain Tendo - Medium - (M) - T-Shirt - Clothes - Gift Ide",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/funko-boxed-tee-naruto-naruto-uzumaki-vs-pain-tend.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0BVZSCBGZ?tag=lahcenaitbens-20",
    "asin": "B0BVZSCBGZ",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "funko boxed tee naruto naruto uzumaki vs pain tend"
    ],
    "rating": 4.8,
    "reviews": 484,
    "slug": "funko-boxed-tee-naruto-naruto-uzumaki-vs-pain-tend"
},
    {
    "id": "tshirt-33",
    "title": "Men's 90s Vintage Anime Y2K Tops Graphic Shirts Summer Casual Tee Streetwear Harajuku Top Tshirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.88",
    "coverUrl": "/images/tshirts/men-s-90s-vintage-anime-y2k-tops-graphic-shirts-su.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0D2NBXP5X?tag=lahcenaitbens-20",
    "asin": "B0D2NBXP5X",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "men s 90s vintage anime y2k tops graphic shirts su"
    ],
    "rating": 4.8,
    "reviews": 428,
    "slug": "men-s-90s-vintage-anime-y2k-tops-graphic-shirts-su"
},
    {
    "id": "tshirt-34",
    "title": "500 LEVEL Shohei Ohtani Toddler Shirt - Shohei Ohtani Los Angeles D Anime",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/500-level-shohei-ohtani-toddler-shirt-shohei-ohtan.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0F46JY3NH?tag=lahcenaitbens-20",
    "asin": "B0F46JY3NH",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "500 level shohei ohtani toddler shirt shohei ohtan"
    ],
    "rating": 4.8,
    "reviews": 379,
    "slug": "500-level-shohei-ohtani-toddler-shirt-shohei-ohtan"
},
    {
    "id": "tshirt-35",
    "title": "One Piece Roronoa Zoro Bounty T-Shirt - Officially Licensed",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/one-piece-roronoa-zoro-bounty-t-shirt-officially-l.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B07SJMVXM3?tag=lahcenaitbens-20",
    "asin": "B07SJMVXM3",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "one piece roronoa zoro bounty t shirt officially l"
    ],
    "rating": 4.8,
    "reviews": 135,
    "slug": "one-piece-roronoa-zoro-bounty-t-shirt-officially-l"
},
    {
    "id": "tshirt-36",
    "title": "Calibear Prints Amuro Ray Unicorn Mobile Suit Char's Counterattack Anime Graphic Art T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/calibear-prints-amuro-ray-unicorn-mobile-suit-char.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0B3KTFHN5?tag=lahcenaitbens-20",
    "asin": "B0B3KTFHN5",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "calibear prints amuro ray unicorn mobile suit char"
    ],
    "rating": 4.8,
    "reviews": 494,
    "slug": "calibear-prints-amuro-ray-unicorn-mobile-suit-char"
},
    {
    "id": "tshirt-37",
    "title": "Xhuibop Kids Tshirts Girls Boys 3-16 Years Summer Clothes for Teens Loose Fitting Tops",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$11.99",
    "coverUrl": "/images/tshirts/xhuibop-kids-tshirts-girls-boys-3-16-years-summer-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DYDT27SH?tag=lahcenaitbens-20",
    "asin": "B0DYDT27SH",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "xhuibop kids tshirts girls boys 3 16 years summer "
    ],
    "rating": 4.8,
    "reviews": 398,
    "slug": "xhuibop-kids-tshirts-girls-boys-3-16-years-summer-"
},
    {
    "id": "tshirt-38",
    "title": "GSOU SNOW Men Oversized T Shirt Cotton Casual Unisex Short Sleeve Vintage Baggy Tee Shirts Washed Me",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/gsou-snow-men-oversized-t-shirt-cotton-casual-unis.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0F9DR63PD?tag=lahcenaitbens-20",
    "asin": "B0F9DR63PD",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "gsou snow men oversized t shirt cotton casual unis"
    ],
    "rating": 4.8,
    "reviews": 301,
    "slug": "gsou-snow-men-oversized-t-shirt-cotton-casual-unis"
},
    {
    "id": "tshirt-39",
    "title": "C-ZOFEK US Size Men's Cosplay Costume Black Coat T-shirt Pants Full Set Outfit Halloween",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$46.99",
    "coverUrl": "/images/tshirts/c-zofek-us-size-men-s-cosplay-costume-black-coat-t.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B096B6KZWL?tag=lahcenaitbens-20",
    "asin": "B096B6KZWL",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "c zofek us size men s cosplay costume black coat t"
    ],
    "rating": 4.8,
    "reviews": 84,
    "slug": "c-zofek-us-size-men-s-cosplay-costume-black-coat-t"
},
    {
    "id": "tshirt-40",
    "title": "Dragon Ball Z T-Shirt Men's Goku Super Saiyan Anime Two-Sided Adult Top",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/dragon-ball-z-t-shirt-men-s-goku-super-saiyan-anim.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FFTPD75K?tag=lahcenaitbens-20",
    "asin": "B0FFTPD75K",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "dragon ball z t shirt men s goku super saiyan anim"
    ],
    "rating": 4.8,
    "reviews": 454,
    "slug": "dragon-ball-z-t-shirt-men-s-goku-super-saiyan-anim"
},
    {
    "id": "tshirt-41",
    "title": "Slayers Anime Manga Demon Characters Unisex Long Sleeve T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/slayers-anime-manga-demon-characters-unisex-long-s.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CWDMFYR3?tag=lahcenaitbens-20",
    "asin": "B0CWDMFYR3",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "slayers anime manga demon characters unisex long s"
    ],
    "rating": 4.8,
    "reviews": 229,
    "slug": "slayers-anime-manga-demon-characters-unisex-long-s"
},
    {
    "id": "tshirt-42",
    "title": "Powered by Ramen - Food Japanese Anime College - Unisex T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/powered-by-ramen-food-japanese-anime-college-unise.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09LFBLQXM?tag=lahcenaitbens-20",
    "asin": "B09LFBLQXM",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "powered by ramen food japanese anime college unise"
    ],
    "rating": 4.8,
    "reviews": 549,
    "slug": "powered-by-ramen-food-japanese-anime-college-unise"
},
    {
    "id": "tshirt-43",
    "title": "Slayers Anime Manga Demon Characters Youth Long Sleeve T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/slayers-anime-manga-demon-characters-youth-long-sl.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CWDM51PT?tag=lahcenaitbens-20",
    "asin": "B0CWDM51PT",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "slayers anime manga demon characters youth long sl"
    ],
    "rating": 4.8,
    "reviews": 461,
    "slug": "slayers-anime-manga-demon-characters-youth-long-sl"
},
    {
    "id": "tshirt-44",
    "title": "Funko Pop! &amp; Tee: Demon Slayer - Tanjiro - (BL) - Extra Large - (XL) - T-Shirt - Clothes with Co",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/funko-pop-amp-tee-demon-slayer-tanjiro-bl-extra-la.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0B4K6HXVW?tag=lahcenaitbens-20",
    "asin": "B0B4K6HXVW",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "funko pop amp tee demon slayer tanjiro bl extra la"
    ],
    "rating": 4.8,
    "reviews": 239,
    "slug": "funko-pop-amp-tee-demon-slayer-tanjiro-bl-extra-la"
},
    {
    "id": "tshirt-45",
    "title": "Rulercosplay Anime Movie Novelty T-Shirt Digital Printing Quicky Dry Compression Cosplay Shirt for M",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$21.99",
    "coverUrl": "/images/tshirts/rulercosplay-anime-movie-novelty-t-shirt-digital-p.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DBQF8LX7?tag=lahcenaitbens-20",
    "asin": "B0DBQF8LX7",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "rulercosplay anime movie novelty t shirt digital p"
    ],
    "rating": 4.8,
    "reviews": 110,
    "slug": "rulercosplay-anime-movie-novelty-t-shirt-digital-p"
},
    {
    "id": "tshirt-46",
    "title": "Funko Boxed Tee: Naruto - 8 Gates Guy - Large - (L) - T-Shirt - Clothes - Gift Idea - Short Sleeve T",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/funko-boxed-tee-naruto-8-gates-guy-large-l-t-shirt.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09SBHQ2SC?tag=lahcenaitbens-20",
    "asin": "B09SBHQ2SC",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "funko boxed tee naruto 8 gates guy large l t shirt"
    ],
    "rating": 4.8,
    "reviews": 88,
    "slug": "funko-boxed-tee-naruto-8-gates-guy-large-l-t-shirt"
},
    {
    "id": "tshirt-47",
    "title": "Okizul Vintage Graphic Oversized T-Shirt for Men and Women Cotton Casual Tee Crew Neck Streetwear Ae",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$29.98",
    "coverUrl": "/images/tshirts/okizul-vintage-graphic-oversized-t-shirt-for-men-a.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FQPDZFVL?tag=lahcenaitbens-20",
    "asin": "B0FQPDZFVL",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "okizul vintage graphic oversized t shirt for men a"
    ],
    "rating": 4.8,
    "reviews": 219,
    "slug": "okizul-vintage-graphic-oversized-t-shirt-for-men-a"
},
    {
    "id": "tshirt-48",
    "title": "Harry Potter unisex-child Anime Hedwig Mail",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$17.86",
    "coverUrl": "/images/tshirts/harry-potter-unisex-child-anime-hedwig-mail.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09WW3KBMS?tag=lahcenaitbens-20",
    "asin": "B09WW3KBMS",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "harry potter unisex child anime hedwig mail"
    ],
    "rating": 4.8,
    "reviews": 529,
    "slug": "harry-potter-unisex-child-anime-hedwig-mail"
},
    {
    "id": "tshirt-49",
    "title": "RILGOU Y2K Gothic Harajuku Kawaii Clothes Casual Loose Soft Crewneck Cartoon Anime Doughnut Girl Pri",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/rilgou-y2k-gothic-harajuku-kawaii-clothes-casual-l.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0D8J7Y1X8?tag=lahcenaitbens-20",
    "asin": "B0D8J7Y1X8",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "rilgou y2k gothic harajuku kawaii clothes casual l"
    ],
    "rating": 4.8,
    "reviews": 435,
    "slug": "rilgou-y2k-gothic-harajuku-kawaii-clothes-casual-l"
},
    {
    "id": "tshirt-50",
    "title": "Tstars Kawaii Cat Ramen Shirt - Anime Food Graphic Tee - Japanese Manga Style Oversized Unisex Gift ",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$21.95",
    "coverUrl": "/images/tshirts/tstars-kawaii-cat-ramen-shirt-anime-food-graphic-t.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DHCWVGY7?tag=lahcenaitbens-20",
    "asin": "B0DHCWVGY7",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "tstars kawaii cat ramen shirt anime food graphic t"
    ],
    "rating": 4.8,
    "reviews": 104,
    "slug": "tstars-kawaii-cat-ramen-shirt-anime-food-graphic-t"
},
    {
    "id": "tshirt-51",
    "title": "Naruto Shippuden Men's Red Dragon Character Collage Graphic Print Adult Anime T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/naruto-shippuden-men-s-red-dragon-character-collag.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CTJ62S4P?tag=lahcenaitbens-20",
    "asin": "B0CTJ62S4P",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "naruto shippuden men s red dragon character collag"
    ],
    "rating": 4.8,
    "reviews": 293,
    "slug": "naruto-shippuden-men-s-red-dragon-character-collag"
},
    {
    "id": "tshirt-52",
    "title": "Cosplay Life My Hero MHA T-Shirt - 3D Print Sublimation Crew Neck Tshirts - Anime and Manga Hallowee",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/cosplay-life-my-hero-mha-t-shirt-3d-print-sublimat.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B099X6C3BF?tag=lahcenaitbens-20",
    "asin": "B099X6C3BF",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "cosplay life my hero mha t shirt 3d print sublimat"
    ],
    "rating": 4.8,
    "reviews": 454,
    "slug": "cosplay-life-my-hero-mha-t-shirt-3d-print-sublimat"
},
    {
    "id": "tshirt-53",
    "title": "Death Note Men's L VS Light Character Design Graphic Print Adult Anime T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/death-note-men-s-l-vs-light-character-design-graph.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0D2Y94TGK?tag=lahcenaitbens-20",
    "asin": "B0D2Y94TGK",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "death note men s l vs light character design graph"
    ],
    "rating": 4.8,
    "reviews": 194,
    "slug": "death-note-men-s-l-vs-light-character-design-graph"
},
    {
    "id": "tshirt-54",
    "title": "Harry Potter Girl's Anime Hedwig Mail",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.64",
    "coverUrl": "/images/tshirts/harry-potter-girl-s-anime-hedwig-mail.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09WW6N1GF?tag=lahcenaitbens-20",
    "asin": "B09WW6N1GF",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "harry potter girl s anime hedwig mail"
    ],
    "rating": 4.8,
    "reviews": 184,
    "slug": "harry-potter-girl-s-anime-hedwig-mail"
},
    {
    "id": "tshirt-55",
    "title": "Calibear Prints MS-07B-3 Gouf Custom Anime Mecha Graphic Art T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/calibear-prints-ms-07b-3-gouf-custom-anime-mecha-g.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0F2GVG3RB?tag=lahcenaitbens-20",
    "asin": "B0F2GVG3RB",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "calibear prints ms 07b 3 gouf custom anime mecha g"
    ],
    "rating": 4.8,
    "reviews": 491,
    "slug": "calibear-prints-ms-07b-3-gouf-custom-anime-mecha-g"
},
    {
    "id": "tshirt-56",
    "title": "Great Eastern Entertainment JoJo's Bizarre Adventure-Jonathan Feathers Sublimation Men T-Shirt, Mult",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/great-eastern-entertainment-jojo-s-bizarre-adventu.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0886512LV?tag=lahcenaitbens-20",
    "asin": "B0886512LV",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "great eastern entertainment jojo s bizarre adventu"
    ],
    "rating": 4.8,
    "reviews": 517,
    "slug": "great-eastern-entertainment-jojo-s-bizarre-adventu"
},
    {
    "id": "tshirt-57",
    "title": "CRB Fashion Womens Teens Animal Anime Cosplay Cartoon Sweatshirt Shirt Hoodie Hoody Top Jumper Sweat",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$24.06",
    "coverUrl": "/images/tshirts/crb-fashion-womens-teens-animal-anime-cosplay-cart.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B015ZK1260?tag=lahcenaitbens-20",
    "asin": "B015ZK1260",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "crb fashion womens teens animal anime cosplay cart"
    ],
    "rating": 4.8,
    "reviews": 155,
    "slug": "crb-fashion-womens-teens-animal-anime-cosplay-cart"
},
    {
    "id": "tshirt-58",
    "title": "Ace Attorney Phoenix Wright Objection! Gaming Adult Royal Tee Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/ace-attorney-phoenix-wright-objection-gaming-adult.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B01HQQFKNW?tag=lahcenaitbens-20",
    "asin": "B01HQQFKNW",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "ace attorney phoenix wright objection gaming adult"
    ],
    "rating": 4.8,
    "reviews": 71,
    "slug": "ace-attorney-phoenix-wright-objection-gaming-adult"
},
    {
    "id": "tshirt-59",
    "title": "VIPWOLF Men's Cartoon Graphic Tee Shirts Y2K Short Sleeve Crew Neck Summer T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$19.99",
    "coverUrl": "/images/tshirts/vipwolf-men-s-cartoon-graphic-tee-shirts-y2k-short.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0DRBL2ZMK?tag=lahcenaitbens-20",
    "asin": "B0DRBL2ZMK",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "vipwolf men s cartoon graphic tee shirts y2k short"
    ],
    "rating": 4.8,
    "reviews": 156,
    "slug": "vipwolf-men-s-cartoon-graphic-tee-shirts-y2k-short"
},
    {
    "id": "tshirt-60",
    "title": "Ripple Junction One Piece Straw Hat Crew Athletic Type Anime Adult Long Sleeve T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/ripple-junction-one-piece-straw-hat-crew-athletic-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B08T6BMHSF?tag=lahcenaitbens-20",
    "asin": "B08T6BMHSF",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "ripple junction one piece straw hat crew athletic "
    ],
    "rating": 4.8,
    "reviews": 166,
    "slug": "ripple-junction-one-piece-straw-hat-crew-athletic-"
},
    {
    "id": "tshirt-61",
    "title": "Anime Turbo Granny Graphic Tee, Unisex Softstyle T-Shirt - Dandadan Design, Funny Japanese Shirt, Co",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/anime-turbo-granny-graphic-tee-unisex-softstyle-t-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0FMH6PF3C?tag=lahcenaitbens-20",
    "asin": "B0FMH6PF3C",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "anime turbo granny graphic tee unisex softstyle t "
    ],
    "rating": 4.8,
    "reviews": 437,
    "slug": "anime-turbo-granny-graphic-tee-unisex-softstyle-t-"
},
    {
    "id": "tshirt-62",
    "title": "Great Eastern Entertainment Kakegurui-Yumeko Mens T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/great-eastern-entertainment-kakegurui-yumeko-mens-.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0BSN2SR7X?tag=lahcenaitbens-20",
    "asin": "B0BSN2SR7X",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "great eastern entertainment kakegurui yumeko mens "
    ],
    "rating": 4.8,
    "reviews": 290,
    "slug": "great-eastern-entertainment-kakegurui-yumeko-mens-"
},
    {
    "id": "tshirt-63",
    "title": "Armor King Mishima Heavy Industries Short-Sleeve T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/armor-king-mishima-heavy-industries-short-sleeve-t.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CHMXQNPZ?tag=lahcenaitbens-20",
    "asin": "B0CHMXQNPZ",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "armor king mishima heavy industries short sleeve t"
    ],
    "rating": 4.8,
    "reviews": 525,
    "slug": "armor-king-mishima-heavy-industries-short-sleeve-t"
},
    {
    "id": "tshirt-64",
    "title": "Bioworld Jojos Bizzare Adventure Mens' Part 3 Group T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/bioworld-jojos-bizzare-adventure-mens-part-3-group.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B07WTMTNZ3?tag=lahcenaitbens-20",
    "asin": "B07WTMTNZ3",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "bioworld jojos bizzare adventure mens part 3 group"
    ],
    "rating": 4.8,
    "reviews": 455,
    "slug": "bioworld-jojos-bizzare-adventure-mens-part-3-group"
},
    {
    "id": "tshirt-65",
    "title": "Billie Eilish Men's Anime Billie (Dip-Dye) Tie Dye T-Shirt X-Large Black",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$24.87",
    "coverUrl": "/images/tshirts/billie-eilish-men-s-anime-billie-dip-dye-tie-dye-t.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09ZF5W4PR?tag=lahcenaitbens-20",
    "asin": "B09ZF5W4PR",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "billie eilish men s anime billie dip dye tie dye t"
    ],
    "rating": 4.8,
    "reviews": 63,
    "slug": "billie-eilish-men-s-anime-billie-dip-dye-tie-dye-t"
},
    {
    "id": "tshirt-66",
    "title": "My Other Me One Piece Nami Zoro Cosplay Costume Girl - Officially Licensed Anime Outfit for Comic-Co",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$46.76",
    "coverUrl": "/images/tshirts/my-other-me-one-piece-nami-zoro-cosplay-costume-gi.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0CBK6CBZ7?tag=lahcenaitbens-20",
    "asin": "B0CBK6CBZ7",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "my other me one piece nami zoro cosplay costume gi"
    ],
    "rating": 4.8,
    "reviews": 170,
    "slug": "my-other-me-one-piece-nami-zoro-cosplay-costume-gi"
},
    {
    "id": "tshirt-67",
    "title": "Ripple Junction One Piece Men's Short Sleeve T-Shirt Tony Chopper Cotton Candy Lover Chopper Japanes",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/ripple-junction-one-piece-men-s-short-sleeve-t-shi.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0B133V317?tag=lahcenaitbens-20",
    "asin": "B0B133V317",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "ripple junction one piece men s short sleeve t shi"
    ],
    "rating": 4.8,
    "reviews": 414,
    "slug": "ripple-junction-one-piece-men-s-short-sleeve-t-shi"
},
    {
    "id": "tshirt-68",
    "title": "Calibear Prints Tekkadan Iron Blooded Orphans Anime Graphic Art T-Shirt",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$25.00",
    "coverUrl": "/images/tshirts/calibear-prints-tekkadan-iron-blooded-orphans-anim.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B09D5484WR?tag=lahcenaitbens-20",
    "asin": "B09D5484WR",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "calibear prints tekkadan iron blooded orphans anim"
    ],
    "rating": 4.8,
    "reviews": 484,
    "slug": "calibear-prints-tekkadan-iron-blooded-orphans-anim"
},
    {
    "id": "tshirt-69",
    "title": "Fifth Sun Disney Princess Anime Mulan Women's Long Sleeve Cowl Neck Pullover",
    "description": "Official authentic anime merchandise. High quality and verified.",
    "price": "$22.19",
    "coverUrl": "/images/tshirts/fifth-sun-disney-princess-anime-mulan-women-s-long.jpg",
    "affiliateLink": "https://www.amazon.com/dp/B0851RTJ8Q?tag=lahcenaitbens-20",
    "asin": "B0851RTJ8Q",
    "category": "T-Shirt",
    "keywords": [
        "anime",
        "t-shirt",
        "apparel",
        "fifth sun disney princess anime mulan women s long"
    ],
    "rating": 4.8,
    "reviews": 433,
    "slug": "fifth-sun-disney-princess-anime-mulan-women-s-long"
}
];
