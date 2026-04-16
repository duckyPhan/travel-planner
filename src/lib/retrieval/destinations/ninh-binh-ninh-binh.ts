import type { DestinationContext } from "../types";

export const ninhBinhNinhBinhContext: DestinationContext = {
  destination_id: "ninh-binh-ninh-binh",
  pois: [
    {
      id: "trang-an-scenic-landscape",
      name: { vi: "Quần Thể Danh Thắng Tràng An", en: "Trang An Scenic Landscape Complex" },
      area: { vi: "Huyện Hoa Lư, Ninh Bình", en: "Hoa Lu District, Ninh Binh" },
      category: "nature",
      fit_reason: {
        vi: "Di sản UNESCO hỗn hợp duy nhất ở Đông Nam Á, du thuyền qua hang động và cảnh núi đá vôi hùng vĩ",
        en: "Southeast Asia's only mixed UNESCO heritage site, boat tour through caves and majestic limestone karsts",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "tam-coc-bich-dong",
      name: { vi: "Tam Cốc - Bích Động", en: "Tam Coc - Bich Dong" },
      area: { vi: "Xã Ninh Hải, Hoa Lư, Ninh Bình", en: "Ninh Hai Commune, Hoa Lu, Ninh Binh" },
      category: "nature",
      fit_reason: {
        vi: "Ba hang đá trên sông Ngô Đồng được gọi là Hạ Long trên cạn, đi thuyền qua ruộng lúa và núi đá ngập nước",
        en: "Three rock grottoes on the Ngo Dong river called the inland Ha Long Bay, boat through rice fields and flooded limestone peaks",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "bai-dinh-pagoda",
      name: { vi: "Chùa Bái Đính", en: "Bai Dinh Pagoda" },
      area: { vi: "Xã Gia Sinh, Gia Viễn, Ninh Bình", en: "Gia Sinh Commune, Gia Vien, Ninh Binh" },
      category: "temple",
      fit_reason: {
        vi: "Quần thể chùa lớn nhất Đông Nam Á với nhiều kỷ lục, tượng Phật khổng lồ và hành lang 500 vị La Hán",
        en: "Largest pagoda complex in Southeast Asia with many records, giant Buddha statue and corridor of 500 Arhat statues",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "hoa-lu-ancient-capital",
      name: { vi: "Cố Đô Hoa Lư", en: "Hoa Lu Ancient Capital" },
      area: { vi: "Xã Trường Yên, Hoa Lư, Ninh Bình", en: "Truong Yen Commune, Hoa Lu, Ninh Binh" },
      category: "landmark",
      fit_reason: {
        vi: "Kinh đô đầu tiên của nhà nước phong kiến Việt Nam thế kỷ 10, đền thờ vua Đinh và vua Lê giữa núi đá hùng vĩ",
        en: "First capital of Vietnam's feudal state in the 10th century, temples of King Dinh and King Le surrounded by majestic limestone mountains",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "mua-cave-ninh-binh",
      name: { vi: "Hang Múa (Ngọa Long Sơn)", en: "Mua Cave (Ngo Long Son)" },
      area: { vi: "Xã Ninh Xuân, Hoa Lư, Ninh Bình", en: "Ninh Xuan Commune, Hoa Lu, Ninh Binh" },
      category: "viewpoint",
      fit_reason: {
        vi: "Leo 500 bậc thang lên đỉnh núi đá nhìn toàn cảnh Tam Cốc và ruộng bậc thang, một trong những view đẹp nhất Ninh Bình",
        en: "Climb 500 steps to the limestone peak for panoramic views of Tam Coc and terraced fields, one of Ninh Binh's best viewpoints",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
  ],
  restaurants: [
    {
      id: "com-chay-ninh-binh",
      name: { vi: "Nhà Hàng Cơm Cháy Ninh Bình Thanh Thuỷ", en: "Thanh Thuy Ninh Binh Burnt Rice Restaurant" },
      area: { vi: "Thành phố Ninh Bình", en: "Ninh Binh City" },
      cuisine: { vi: "Cơm cháy đặc sản Ninh Bình", en: "Ninh Binh specialty burnt rice" },
      fit_reason: {
        vi: "Cơm cháy đặc sản nổi tiếng của Ninh Bình - gạo nén giòn tan ăn với thịt dê và nấm hương đặc sắc",
        en: "Ninh Binh's famous specialty burnt rice - crispy pressed rice served with goat meat and shiitake mushrooms",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "thit-de-ninh-binh",
      name: { vi: "Quán Thịt Dê Núi Ninh Bình", en: "Ninh Binh Mountain Goat Restaurant" },
      area: { vi: "Hoa Lư, Ninh Bình", en: "Hoa Lu, Ninh Binh" },
      cuisine: { vi: "Thịt dê núi đặc sản Ninh Bình", en: "Ninh Binh mountain goat specialty" },
      fit_reason: {
        vi: "Thịt dê núi đặc sản địa phương nổi tiếng, nướng lá lốt hoặc tái chanh đậm đà, không thể bỏ qua khi đến Ninh Bình",
        en: "Famous local mountain goat specialty, grilled in betel leaves or with lime, a must-try when visiting Ninh Binh",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "bun-moc-ninh-binh",
      name: { vi: "Bún Mọc Ninh Bình Bà Hằng", en: "Ba Hang Ninh Binh Bun Moc" },
      area: { vi: "Thành phố Ninh Bình", en: "Ninh Binh City" },
      cuisine: { vi: "Bún mọc và ẩm thực bắc bộ", en: "Bun moc and Northern Vietnamese cuisine" },
      fit_reason: {
        vi: "Quán bún mọc địa phương với giò heo và nấm mọc, nước dùng trong và đậm, bữa sáng ấm áp trước khi tham quan",
        en: "Local bun moc restaurant with pork and mushrooms, clear rich broth, warm breakfast before sightseeing",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
  ],
  hotels: [
    {
      id: "emeralda-resort-ninh-binh",
      name: { vi: "Emeralda Resort Ninh Bình", en: "Emeralda Resort Ninh Binh" },
      area: { vi: "Vân Long, Gia Viễn, Ninh Bình", en: "Van Long, Gia Vien, Ninh Binh" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Resort cao cấp trong vùng đệm khu bảo tồn thiên nhiên Vân Long, phòng villa bên hồ nhìn ra núi đá vôi đặc sắc",
        en: "Luxury resort in the buffer zone of Van Long nature reserve, lakeside villas with views of limestone karsts",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "ninh-binh-hidden-charm",
      name: { vi: "Ninh Binh Hidden Charm Hotel", en: "Ninh Binh Hidden Charm Hotel" },
      area: { vi: "Tam Cốc, Ninh Bình", en: "Tam Coc, Ninh Binh" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn 4 sao kiến trúc truyền thống nhìn ra đồng quê Tam Cốc, bể bơi và bài đạp thuyền thuận tiện",
        en: "4-star hotel with traditional architecture overlooking Tam Coc countryside, pool and convenient boat pedaling service",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "tam-coc-rice-fields-resort",
      name: { vi: "Tam Cốc Rice Fields Resort", en: "Tam Coc Rice Fields Resort" },
      area: { vi: "Tam Cốc, Ninh Bình", en: "Tam Coc, Ninh Binh" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Homestay/resort nhỏ giữa cánh đồng lúa xanh Tam Cốc, không khí yên tĩnh làng quê, giá hợp lý",
        en: "Small homestay/resort among green Tam Coc rice fields, peaceful countryside atmosphere, affordable price",
      },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
    },
  ],
  transport_routes: [
    {
      from: "ninh-binh-ninh-binh",
      to: "hanoi-ha-noi",
      mode: "train",
      duration: { vi: "2-2.5 giờ", en: "2-2.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Tàu Thống Nhất từ Ninh Bình đi Hà Nội, chuyến đi lý tưởng ngày cuối tuần xuất phát từ thủ đô",
        en: "Reunification Express from Ninh Binh to Hanoi, ideal weekend day trip from the capital",
      },
    },
    {
      from: "ninh-binh-ninh-binh",
      to: "thua-thien-hue-hue",
      mode: "train",
      duration: { vi: "6-7 giờ", en: "6-7 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Tàu Thống Nhất từ Ninh Bình vào Huế, kết hợp hai điểm du lịch nổi tiếng miền Bắc và miền Trung",
        en: "Reunification Express from Ninh Binh to Hue, connecting two famous destinations of North and Central Vietnam",
      },
    },
  ],
  cost_estimate_tables: {
    accommodation: {
      economy: { min_vnd: 150_000, max_vnd: 400_000 },
      standard: { min_vnd: 400_000, max_vnd: 900_000 },
      comfort: { min_vnd: 900_000, max_vnd: 2_500_000 },
    },
    food_per_day: {
      economy: { min_vnd: 100_000, max_vnd: 200_000 },
      standard: { min_vnd: 200_000, max_vnd: 400_000 },
      comfort: { min_vnd: 400_000, max_vnd: 800_000 },
    },
    activities_per_day: {
      economy: { min_vnd: 50_000, max_vnd: 150_000 },
      standard: { min_vnd: 100_000, max_vnd: 300_000 },
      comfort: { min_vnd: 200_000, max_vnd: 600_000 },
    },
    local_transport_per_day: {
      economy: { min_vnd: 50_000, max_vnd: 150_000 },
      standard: { min_vnd: 100_000, max_vnd: 300_000 },
      comfort: { min_vnd: 200_000, max_vnd: 500_000 },
    },
  },
};
