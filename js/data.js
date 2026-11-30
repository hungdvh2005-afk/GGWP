/**
 * GGWP Portal Data Module (Vietnamese)
 * Cung cấp dữ liệu cho Hero Carousel, Tin tức nổi bật,
 * Tin tức mới nhất và Bảng xếp hạng Đánh giá mới nhất.
 */

window.GGWP_DATA = {
  fallbackSvg(label = "GGWP", accent = "#00D4FF") {
    const safe = String(label).replace(/[<>&"']/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B0C10"/>
          <stop offset="55%" stop-color="#161B26"/>
          <stop offset="100%" stop-color="#0B0C10"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)"/>
      <path d="M0 72H640M0 144H640M0 216H640M0 288H640M128 0V360M256 0V360M384 0V360M512 0V360" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <rect x="24" y="24" width="592" height="312" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="28" letter-spacing="3">${safe}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  },

  heroCarousel: [
    {
      title: "Assassin's Creed Shadows",
      tag: "Hành động RPG",
      img: "images/7_anh_dau/anh_01.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Mass Effect Legendary",
      tag: "Khoa học viễn tưởng",
      img: "images/7_anh_dau/anh_02.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Hitman: World of Assassination",
      tag: "Hành động lén lút",
      img: "images/7_anh_dau/anh_03.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Diablo IV",
      tag: "Nhập vai hành động",
      img: "images/7_anh_dau/anh_04.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Cyberpunk 2077",
      tag: "Thế giới mở",
      img: "images/7_anh_dau/anh_05.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Batman: Arkham Knight",
      tag: "Hành động",
      img: "images/7_anh_dau/anh_06.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "The Witcher 3: Wild Hunt",
      tag: "RPG Kinh điển",
      img: "images/7_anh_dau/anh_07.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Elden Ring",
      tag: "Souls-like",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Baldur's Gate 3",
      tag: "CRPG",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Sekiro: Shadows Die Twice",
      tag: "Hành động",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/814380/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Red Dead Redemption 2",
      tag: "Thế giới mở",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "God of War Ragnarök",
      tag: "Phiêu lưu",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Ghost of Tsushima",
      tag: "Samurai",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2215430/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Black Myth: Wukong",
      tag: "Action RPG",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Hades II",
      tag: "Roguelike",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Monster Hunter Wilds",
      tag: "Săn quái",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2246340/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Resident Evil 4",
      tag: "Kinh dị",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Devil May Cry 5",
      tag: "Chặt chém",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "DOOM Eternal",
      tag: "FPS",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Hollow Knight",
      tag: "Metroidvania",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Persona 5 Royal",
      tag: "JRPG",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1687950/library_600x900.jpg",
      url: "review.html?game=palworld"
    }
  ],

  latestNewsInitial: [
    {
      title: "DEAD GAME: KHI NÀO 1 TỰA GAME “ĐẮP CHIẾU”?",
      excerpt: "Số lượng người chơi, tần suất cập nhật và cách giao tiếp của studio sẽ quyết định thời điểm một tựa game live-service thực sự đánh mất cộng đồng.",
      img: "images/4_anh_tren_button_xemthem/anh_01.jpg",
      url: "review.html"
    },
    {
      title: "YAKUZA: LIKE A DRAGON",
      excerpt: "Trí tưởng tượng hỗn loạn của Ichiban Kasuga đã biến Kamurocho thành sân chơi chiến thuật theo lượt đầy cuốn hút mà vẫn giữ trọn chất riêng.",
      img: "images/4_anh_tren_button_xemthem/anh_02.jpg",
      url: "review.html"
    },
    {
      title: "CHRONO TRIGGER ĐÃ VƯỢT THỜI ĐẠI NHƯ THẾ NÀO?",
      excerpt: "Nhịp độ dứt khoát, không có chi tiết thừa và cơ chế kết hợp kỹ năng giúp kiệt tác năm 1995 của Square vẫn sắc bén sau ba thập kỷ.",
      img: "images/4_anh_tren_button_xemthem/anh_03.jpg",
      url: "review.html"
    },
    {
      title: "CRAZYGUY - “GÃ ĐIÊN” CỦA LÀNG FPS VIỆT",
      excerpt: "Từ những phòng net địa phương đến sân khấu Valorant quốc tế, phong cách kêu bài táo bạo đã định hình lại bản lĩnh của đội trưởng FPS khu vực.",
      img: "images/4_anh_tren_button_xemthem/anh_04.jpg",
      url: "review.html"
    }
  ],

  latestNewsExtra: [
    {
      title: "TRẢI NGHIỆM ELDEN RING NIGHTREIGN: SĂN BOSS CO-OP ĐỈNH CAO",
      excerpt: "Các chuyến thám hiểm 3 người chơi cô đọng vòng lặp chiến đấu đặc trưng của FromSoftware thành những màn sinh tồn nghẹt thở kéo dài 40 phút.",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
      url: "review.html"
    },
    {
      title: "HADES II CẬP NHẬT LỚN: THẦN LỰC OLYMPUS VÀ VŨ KHÍ MỚI",
      excerpt: "Supergiant tinh chỉnh chiêu thức Omega của Melinoë và mở thêm tuyến đường chinh phục đỉnh Olympus trước thềm bản 1.0.",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
      url: "review.html"
    }
  ],

  latestReviews: [
    {
      title: "Kingdom Come: Deliverance II",
      subtitle: "Đánh giá trên GGWP",
      category: "RPG",
      score: 9,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
      url: "review.html"
    },
    {
      title: "Dave the Diver",
      subtitle: "Đánh giá trên GGWP",
      category: "INDIE",
      score: 7,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg",
      url: "review.html"
    },
    {
      title: "Slay the Spire 2",
      subtitle: "Đánh giá trên GGWP",
      category: "STRATEGY",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2868840/header.jpg",
      url: "review.html"
    },
    {
      title: "Delta Force",
      subtitle: "Đánh giá trên GGWP",
      category: "FPS",
      score: 9,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2507950/header.jpg",
      url: "review.html"
    },
    {
      title: "Hades II",
      subtitle: "Đánh giá trên GGWP",
      category: "ACTION",
      score: 6,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
      url: "review.html"
    },
    {
      title: "Deadlock",
      subtitle: "Đánh giá trên GGWP",
      category: "FPS",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1422450/header.jpg",
      url: "review.html"
    },
    {
      title: "Palworld",
      subtitle: "Đánh giá trên GGWP",
      category: "ACTION",
      score: 9,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg",
      url: "review.html"
    },
    {
      title: "The Last of Us",
      subtitle: "Đánh giá trên GGWP",
      category: "ACTION",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg",
      url: "review.html"
    }
  ],

  esportsMatches: [
    {
      id: "vct-rrq-prx",
      game: "VALORANT",
      tournament: "VCT Pacific Stage 1 • Chung kết nhánh thắng",
      status: "LIVE",
      time: "ĐANG DIỄN RA • BO3",
      teamA: "Rex Regum Qeon",
      scoreA: "1",
      teamB: "Paper Rex",
      scoreB: "1",
      highlight: "Crazyguy đang dẫn đầu chỉ số K/D với 24 mạng hạ gục trên bản đồ Ascent."
    },
    {
      id: "vcs-gam-tsw",
      game: "LMHT",
      tournament: "VCS Mùa Xuân • Vòng Playoffs",
      status: "UPCOMING",
      time: "19:00 HÔM NAY • BO5",
      teamA: "GAM Esports",
      scoreA: "-",
      teamB: "Team Secret Whales",
      scoreB: "-",
      highlight: "Trận tái đấu tâm điểm tranh suất tham dự giải đấu quốc tế đầu năm."
    },
    {
      id: "cs2-navi-faze",
      game: "FPS",
      tournament: "BLAST Premier • Tứ kết",
      status: "UPCOMING",
      time: "21:30 HÔM NAY • BO3",
      teamA: "NAVI",
      scoreA: "-",
      teamB: "FaZe Clan",
      scoreB: "-",
      highlight: "Cuộc đối đầu đỉnh cao giữa hai đội hình Counter-Strike 2 giàu thành tích nhất."
    },
    {
      id: "val-t1-geng",
      game: "VALORANT",
      tournament: "VCT Pacific • Vòng bảng",
      status: "FINISHED",
      time: "ĐÃ KẾT THÚC • BO3",
      teamA: "T1",
      scoreA: "1",
      teamB: "Gen.G",
      scoreB: "2",
      highlight: "Gen.G lội ngược dòng ngoạn mục ở lượt thi đấu thứ ba với tỷ số 13-10."
    }
  ],

  esportsRankings: [
    { rank: 1, team: "Paper Rex", game: "VALORANT", record: "12W - 2L", points: 9.6 },
    { rank: 2, team: "GAM Esports", game: "LMHT", record: "11W - 3L", points: 9.3 },
    { rank: 3, team: "Rex Regum Qeon", game: "VALORANT", record: "10W - 4L", points: 9.0 },
    { rank: 4, team: "NAVI", game: "FPS", record: "9W - 3L", points: 8.8 },
    { rank: 5, team: "Team Secret Whales", game: "LMHT", record: "9W - 5L", points: 8.5 },
    { rank: 6, team: "Gen.G", game: "VALORANT", record: "8W - 5L", points: 8.2 }
  ]
};
