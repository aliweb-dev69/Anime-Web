const animeData = [
  {
    id: 1, title: "Attack on Titan", titleJP: "進撃の巨人", year: 2023, rating: 9.1, episodes: 24, status: "Finished",
    genres: ["Action", "Drama", "Fantasy"], studio: "MAPPA",
    description: "Humanity fights for survival against the terrifying Titans. Eren Yeager and his friends join the Survey Corps to reclaim their world.",
    poster: "https://cdn.myanimelist.net/images/anime/10/47347.jpg", banner: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 2, title: "Demon Slayer", titleJP: "鬼滅の刃", year: 2023, rating: 8.7, episodes: 11, status: "Finished",
    genres: ["Action", "Supernatural", "Historical"], studio: "ufotable",
    description: "Tanjiro becomes a demon slayer after his family is slaughtered and his sister Nezuko is turned into a demon.",
    poster: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", banner: "https://cdn.myanimelist.net/images/anime/1286/99889l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 3, title: "Jujutsu Kaisen", titleJP: "呪術廻戦", year: 2023, rating: 8.6, episodes: 23, status: "Finished",
    genres: ["Action", "Supernatural", "School"], studio: "MAPPA",
    description: "Yuji Itadori joins Jujutsu Sorcerers to eliminate curses after becoming the host of Ryomen Sukuna.",
    poster: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg", banner: "https://cdn.myanimelist.net/images/anime/1171/109222l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 4, title: "One Piece", titleJP: "ワンピース", year: 1999, rating: 8.7, episodes: 1100, status: "Ongoing",
    genres: ["Action", "Adventure", "Comedy"], studio: "Toei Animation",
    description: "Monkey D. Luffy sets off on an adventure with his pirate crew to find the greatest treasure, the One Piece.",
    poster: "https://cdn.myanimelist.net/images/anime/6/73245.jpg", banner: "https://cdn.myanimelist.net/images/anime/6/73245l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 5, title: "Naruto Shippuden", titleJP: "ナルト 疾風伝", year: 2007, rating: 8.3, episodes: 500, status: "Finished",
    genres: ["Action", "Adventure", "Martial Arts"], studio: "Pierrot",
    description: "Naruto Uzumaki seeks recognition from his peers and dreams of becoming the Hokage of his village.",
    poster: "https://cdn.myanimelist.net/images/anime/5/17407.jpg", banner: "https://cdn.myanimelist.net/images/anime/5/17407l.jpg",
    popular: true, new: false, topRated: false
  },
  {
    id: 6, title: "Death Note", titleJP: "デスノート", year: 2006, rating: 8.6, episodes: 37, status: "Finished",
    genres: ["Mystery", "Psychological", "Supernatural"], studio: "Madhouse",
    description: "A high school student finds a notebook that can kill anyone whose name is written in it.",
    poster: "https://cdn.myanimelist.net/images/anime/9/9453.jpg", banner: "https://cdn.myanimelist.net/images/anime/9/9453l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 7, title: "Fullmetal Alchemist: Brotherhood", titleJP: "鋼の錬金術師", year: 2009, rating: 9.1, episodes: 64, status: "Finished",
    genres: ["Action", "Adventure", "Drama"], studio: "Bones",
    description: "Two brothers search for a Philosopher's Stone after a failed attempt to revive their mother.",
    poster: "https://cdn.myanimelist.net/images/anime/1208/94745.jpg", banner: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 8, title: "Spy x Family", titleJP: "スパイファミリー", year: 2022, rating: 8.6, episodes: 25, status: "Finished",
    genres: ["Action", "Comedy", "Slice of Life"], studio: "Wit Studio",
    description: "A spy, an assassin, and a telepath form a fake family, none knowing the others' true identities.",
    poster: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg", banner: "https://cdn.myanimelist.net/images/anime/1441/122795l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 9, title: "Chainsaw Man", titleJP: "チェンソーマン", year: 2022, rating: 8.5, episodes: 12, status: "Finished",
    genres: ["Action", "Supernatural", "Horror"], studio: "MAPPA",
    description: "Denji becomes the Chainsaw Man and joins devil hunters to repay his debts.",
    poster: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg", banner: "https://cdn.myanimelist.net/images/anime/1806/126216l.jpg",
    popular: true, new: false, topRated: false
  },
  {
    id: 10, title: "My Hero Academia", titleJP: "僕のヒーローアカデミア", year: 2024, rating: 8.0, episodes: 25, status: "Ongoing",
    genres: ["Action", "School", "Super Power"], studio: "Bones",
    description: "A powerless student enrolls in a prestigious hero academy in a world full of quirks.",
    poster: "https://cdn.myanimelist.net/images/anime/10/78745.jpg", banner: "https://cdn.myanimelist.net/images/anime/10/78745l.jpg",
    popular: true, new: true, topRated: false
  },
  {
    id: 11, title: "Solo Leveling", titleJP: "俺だけレベルアップな件", year: 2024, rating: 8.7, episodes: 12, status: "Finished",
    genres: ["Action", "Adventure", "Fantasy"], studio: "A-1 Pictures",
    description: "The weakest hunter Sung Jinwoo gains a mysterious power that lets him level up infinitely.",
    poster: "https://cdn.myanimelist.net/images/anime/1825/142110.jpg", banner: "https://cdn.myanimelist.net/images/anime/1825/142110l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 12, title: "Frieren: Beyond Journey's End", titleJP: "葬送のフリーレン", year: 2023, rating: 9.0, episodes: 28, status: "Finished",
    genres: ["Adventure", "Drama", "Fantasy"], studio: "Madhouse",
    description: "An elf mage reflects on her journey and sets out to understand humans better.",
    poster: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", banner: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 13, title: "Hunter x Hunter", titleJP: "ハンター×ハンター", year: 2011, rating: 9.0, episodes: 148, status: "Finished",
    genres: ["Action", "Adventure", "Fantasy"], studio: "Madhouse",
    description: "Gon Freecss aspires to become a Hunter like his father and takes on the Hunter Exam.",
    poster: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg", banner: "https://cdn.myanimelist.net/images/anime/1337/99013l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 14, title: "Tokyo Ghoul", titleJP: "東京喰種", year: 2014, rating: 7.8, episodes: 12, status: "Finished",
    genres: ["Action", "Horror", "Supernatural"], studio: "Studio Pierrot",
    description: "Ken Kaneki is transformed into a half-ghoul and must navigate a dangerous world.",
    poster: "https://cdn.myanimelist.net/images/anime/5/64449.jpg", banner: "https://cdn.myanimelist.net/images/anime/5/64449l.jpg",
    popular: false, new: false, topRated: false
  },
  {
    id: 15, title: "Steins;Gate", titleJP: "シュタインズ・ゲート", year: 2011, rating: 9.1, episodes: 24, status: "Finished",
    genres: ["Sci-Fi", "Thriller", "Drama"], studio: "White Fox",
    description: "A mad scientist discovers a way to send messages to the past, altering the present.",
    poster: "https://cdn.myanimelist.net/images/anime/1935/127974.jpg", banner: "https://cdn.myanimelist.net/images/anime/1935/127974l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 16, title: "Vinland Saga", titleJP: "ヴィンランド・サガ", year: 2023, rating: 8.8, episodes: 24, status: "Finished",
    genres: ["Action", "Adventure", "Drama"], studio: "MAPPA",
    description: "Thorfinn seeks revenge against the man who killed his father, then finds a path to peace.",
    poster: "https://cdn.myanimelist.net/images/anime/1506/138982.jpg", banner: "https://cdn.myanimelist.net/images/anime/1506/138982l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 17, title: "Your Name", titleJP: "君の名は。", year: 2016, rating: 8.8, episodes: 1, status: "Finished",
    genres: ["Romance", "Drama", "Supernatural"], studio: "CoMix Wave Films",
    description: "Two teenagers share a magical connection upon discovering they are swapping bodies.",
    poster: "https://cdn.myanimelist.net/images/anime/5/87048.jpg", banner: "https://cdn.myanimelist.net/images/anime/5/87048l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 18, title: "Mob Psycho 100", titleJP: "モブサイコ100", year: 2022, rating: 8.8, episodes: 12, status: "Finished",
    genres: ["Action", "Comedy", "Supernatural"], studio: "Bones",
    description: "A middle school boy with psychic powers tries to live a normal life.",
    poster: "https://cdn.myanimelist.net/images/anime/1228/111940.jpg", banner: "https://cdn.myanimelist.net/images/anime/1228/111940l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 19, title: "Bleach: Thousand-Year Blood War", titleJP: "BLEACH 千年血戦篇", year: 2023, rating: 9.0, episodes: 13, status: "Ongoing",
    genres: ["Action", "Adventure", "Supernatural"], studio: "Pierrot",
    description: "Ichigo and the Soul Reapers face their greatest threat as the Quincy return.",
    poster: "https://cdn.myanimelist.net/images/anime/1764/126627.jpg", banner: "https://cdn.myanimelist.net/images/anime/1764/126627l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 20, title: "The Apothecary Diaries", titleJP: "薬屋のひとりごと", year: 2023, rating: 8.8, episodes: 24, status: "Finished",
    genres: ["Drama", "Mystery", "Historical"], studio: "TOHO animation",
    description: "A young woman skilled in medicine solves medical mysteries in the imperial palace.",
    poster: "https://cdn.myanimelist.net/images/anime/1708/138033.jpg", banner: "https://cdn.myanimelist.net/images/anime/1708/138033l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 21, title: "Kaiju No. 8", titleJP: "怪獣8号", year: 2024, rating: 8.3, episodes: 12, status: "Finished",
    genres: ["Action", "Sci-Fi", "Supernatural"], studio: "Production I.G",
    description: "Kafka Hibino gains the power to turn into a kaiju and joins the Defense Force.",
    poster: "https://cdn.myanimelist.net/images/anime/1370/140362.jpg", banner: "https://cdn.myanimelist.net/images/anime/1370/140362l.jpg",
    popular: true, new: true, topRated: false
  },
  {
    id: 22, title: "Oshi no Ko", titleJP: "【推しの子】", year: 2023, rating: 8.5, episodes: 11, status: "Finished",
    genres: ["Drama", "Mystery", "Supernatural"], studio: "Doga Kobo",
    description: "A doctor and his patient are reborn as the twin children of a famous idol.",
    poster: "https://cdn.myanimelist.net/images/anime/1812/134736.jpg", banner: "https://cdn.myanimelist.net/images/anime/1812/134736l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 23, title: "Hell's Paradise", titleJP: "地獄楽", year: 2023, rating: 8.1, episodes: 13, status: "Finished",
    genres: ["Action", "Adventure", "Fantasy"], studio: "MAPPA",
    description: "A ninja sentenced to death seeks the Elixir of Life on a mysterious island.",
    poster: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", banner: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
    popular: false, new: true, topRated: false
  },
  {
    id: 24, title: "Black Clover", titleJP: "ブラッククローバー", year: 2017, rating: 8.2, episodes: 170, status: "Finished",
    genres: ["Action", "Comedy", "Fantasy"], studio: "Pierrot",
    description: "Asta, a boy born without magic, aims to become the Wizard King.",
    poster: "https://cdn.myanimelist.net/images/anime/2/85235.jpg", banner: "https://cdn.myanimelist.net/images/anime/2/85235l.jpg",
    popular: true, new: false, topRated: false
  },
  {
    id: 25, title: "Code Geass", titleJP: "コードギアス", year: 2006, rating: 8.7, episodes: 25, status: "Finished",
    genres: ["Action", "Drama", "Mecha"], studio: "Sunrise",
    description: "An exiled prince gains the power of absolute obedience and leads a rebellion.",
    poster: "https://cdn.myanimelist.net/images/anime/5/50331.jpg", banner: "https://cdn.myanimelist.net/images/anime/5/50331l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 26, title: "Cowboy Bebop", titleJP: "カウボーイビバップ", year: 1998, rating: 8.8, episodes: 26, status: "Finished",
    genres: ["Action", "Sci-Fi", "Adventure"], studio: "Sunrise",
    description: "A ragtag crew of bounty hunters chase targets across the solar system.",
    poster: "https://cdn.myanimelist.net/images/anime/4/19644.jpg", banner: "https://cdn.myanimelist.net/images/anime/4/19644l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 27, title: "Neon Genesis Evangelion", titleJP: "新世紀エヴァンゲリオン", year: 1995, rating: 8.4, episodes: 26, status: "Finished",
    genres: ["Action", "Drama", "Mecha"], studio: "Gainax",
    description: "Teenagers pilot giant mechs to fight mysterious beings called Angels.",
    poster: "https://cdn.myanimelist.net/images/anime/1314/108941.jpg", banner: "https://cdn.myanimelist.net/images/anime/1314/108941l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 28, title: "Made in Abyss", titleJP: "メイドインアビス", year: 2017, rating: 8.7, episodes: 13, status: "Finished",
    genres: ["Adventure", "Drama", "Fantasy"], studio: "Kinema Citrus",
    description: "A girl and a robot boy descend into a mysterious and deadly abyss.",
    poster: "https://cdn.myanimelist.net/images/anime/6/86733.jpg", banner: "https://cdn.myanimelist.net/images/anime/6/86733l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 29, title: "Re:Zero", titleJP: "Re:ゼロから始める異世界生活", year: 2020, rating: 8.3, episodes: 25, status: "Finished",
    genres: ["Drama", "Fantasy", "Thriller"], studio: "White Fox",
    description: "Subaru is transported to another world and gains the power to return from death.",
    poster: "https://cdn.myanimelist.net/images/anime/1522/128866.jpg", banner: "https://cdn.myanimelist.net/images/anime/1522/128866l.jpg",
    popular: true, new: false, topRated: false
  },
  {
    id: 30, title: "One Punch Man", titleJP: "ワンパンマン", year: 2019, rating: 8.5, episodes: 12, status: "Finished",
    genres: ["Action", "Comedy", "Super Power"], studio: "Madhouse",
    description: "Saitama is a hero who can defeat any enemy with a single punch, but struggles with boredom.",
    poster: "https://cdn.myanimelist.net/images/anime/12/76049.jpg", banner: "https://cdn.myanimelist.net/images/anime/12/76049l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 31, title: "Haikyuu!!", titleJP: "ハイキュー!!", year: 2014, rating: 8.7, episodes: 25, status: "Finished",
    genres: ["Sports", "Comedy", "Drama"], studio: "Production I.G",
    description: "A short boy joins a high school volleyball team and aims for the top.",
    poster: "https://cdn.myanimelist.net/images/anime/7/76014.jpg", banner: "https://cdn.myanimelist.net/images/anime/7/76014l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 32, title: "Violet Evergarden", titleJP: "ヴァイオレット・エヴァーガーデン", year: 2018, rating: 8.7, episodes: 13, status: "Finished",
    genres: ["Drama", "Fantasy", "Slice of Life"], studio: "Kyoto Animation",
    description: "A former soldier becomes an Auto Memory Doll to understand the meaning of love.",
    poster: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg", banner: "https://cdn.myanimelist.net/images/anime/1795/95088l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 33, title: "Dr. Stone", titleJP: "ドクターストーン", year: 2019, rating: 8.3, episodes: 24, status: "Finished",
    genres: ["Adventure", "Comedy", "Sci-Fi"], studio: "TMS Entertainment",
    description: "After humanity is petrified, Senku uses science to rebuild civilization.",
    poster: "https://cdn.myanimelist.net/images/anime/1613/102576.jpg", banner: "https://cdn.myanimelist.net/images/anime/1613/102576l.jpg",
    popular: true, new: false, topRated: false
  },
  {
    id: 34, title: "The Rising of the Shield Hero", titleJP: "盾の勇者の成り上がり", year: 2019, rating: 7.9, episodes: 25, status: "Finished",
    genres: ["Action", "Adventure", "Drama"], studio: "Kinema Citrus",
    description: "Naofumi is summoned as the Shield Hero and must fight to clear his name.",
    poster: "https://cdn.myanimelist.net/images/anime/1490/101365.jpg", banner: "https://cdn.myanimelist.net/images/anime/1490/101365l.jpg",
    popular: true, new: false, topRated: false
  },
  {
    id: 35, title: "A Silent Voice", titleJP: "聲の形", year: 2016, rating: 8.9, episodes: 1, status: "Finished",
    genres: ["Drama", "Romance", "School"], studio: "Kyoto Animation",
    description: "A former bully seeks redemption by reconnecting with a deaf girl he once tormented.",
    poster: "https://cdn.myanimelist.net/images/anime/1122/96435.jpg", banner: "https://cdn.myanimelist.net/images/anime/1122/96435l.jpg",
    popular: false, new: false, topRated: true
  },
  {
    id: 36, title: "Jujutsu Kaisen 0", titleJP: "劇場版 呪術廻戦 0", year: 2021, rating: 8.5, episodes: 1, status: "Finished",
    genres: ["Action", "Fantasy", "Supernatural"], studio: "MAPPA",
    description: "Yuta Okkotsu struggles to control the cursed spirit of his childhood friend Rika.",
    poster: "https://cdn.myanimelist.net/images/anime/1121/119044.jpg", banner: "https://cdn.myanimelist.net/images/anime/1121/119044l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 37, title: "Cyberpunk: Edgerunners", titleJP: "サイバーパンク エッジランナーズ", year: 2022, rating: 8.6, episodes: 10, status: "Finished",
    genres: ["Action", "Sci-Fi", "Drama"], studio: "Trigger",
    description: "A street kid tries to survive in a dystopian future as an edgerunner mercenary.",
    poster: "https://cdn.myanimelist.net/images/anime/1818/126435.jpg", banner: "https://cdn.myanimelist.net/images/anime/1818/126435l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 38, title: "Bocchi the Rock!", titleJP: "ぼっち・ざ・ろっく！", year: 2022, rating: 8.8, episodes: 12, status: "Finished",
    genres: ["Comedy", "Music", "Slice of Life"], studio: "CloverWorks",
    description: "A socially anxious girl joins a band and slowly comes out of her shell.",
    poster: "https://cdn.myanimelist.net/images/anime/1448/127956.jpg", banner: "https://cdn.myanimelist.net/images/anime/1448/127956l.jpg",
    popular: true, new: false, topRated: true
  },
  {
    id: 39, title: "Dungeon Meshi", titleJP: "ダンジョン飯", year: 2024, rating: 8.5, episodes: 24, status: "Finished",
    genres: ["Adventure", "Comedy", "Fantasy"], studio: "Trigger",
    description: "A party of adventurers cooks and eats monsters while exploring a dungeon.",
    poster: "https://cdn.myanimelist.net/images/anime/1853/140387.jpg", banner: "https://cdn.myanimelist.net/images/anime/1853/140387l.jpg",
    popular: true, new: true, topRated: true
  },
  {
    id: 40, title: "Mushoku Tensei", titleJP: "無職転生", year: 2021, rating: 8.4, episodes: 23, status: "Finished",
    genres: ["Adventure", "Drama", "Fantasy"], studio: "Studio Bind",
    description: "A jobless man is reincarnated in a fantasy world and decides to live his new life to the fullest.",
    poster: "https://cdn.myanimelist.net/images/anime/1530/117776.jpg", banner: "https://cdn.myanimelist.net/images/anime/1530/117776l.jpg",
    popular: true, new: false, topRated: false
  }
];

const genresList = [
  { name: "Action", color: "linear-gradient(135deg, #e50914, #8b0000)", icon: "fa-fist-raised" },
  { name: "Adventure", color: "linear-gradient(135deg, #f5a623, #d35400)", icon: "fa-compass" },
  { name: "Comedy", color: "linear-gradient(135deg, #f1c40f, #e67e22)", icon: "fa-laugh" },
  { name: "Drama", color: "linear-gradient(135deg, #9b59b6, #6c3483)", icon: "fa-theater-masks" },
  { name: "Fantasy", color: "linear-gradient(135deg, #3498db, #1a5276)", icon: "fa-dragon" },
  { name: "Horror", color: "linear-gradient(135deg, #2c3e50, #1a252f)", icon: "fa-ghost" },
  { name: "Mystery", color: "linear-gradient(135deg, #1abc9c, #16a085)", icon: "fa-search" },
  { name: "Romance", color: "linear-gradient(135deg, #e91e63, #c2185b)", icon: "fa-heart" },
  { name: "Sci-Fi", color: "linear-gradient(135deg, #00bcd4, #0097a7)", icon: "fa-rocket" },
  { name: "Slice of Life", color: "linear-gradient(135deg, #8bc34a, #689f38)", icon: "fa-home" },
  { name: "Supernatural", color: "linear-gradient(135deg, #673ab7, #512da8)", icon: "fa-magic" },
  { name: "Thriller", color: "linear-gradient(135deg, #ff5722, #e64a19)", icon: "fa-exclamation-triangle" },
  { name: "Sports", color: "linear-gradient(135deg, #27ae60, #1e8449)", icon: "fa-futbol" },
  { name: "Mecha", color: "linear-gradient(135deg, #34495e, #2c3e50)", icon: "fa-robot" },
  { name: "Music", color: "linear-gradient(135deg, #e74c3c, #c0392b)", icon: "fa-music" }
];
