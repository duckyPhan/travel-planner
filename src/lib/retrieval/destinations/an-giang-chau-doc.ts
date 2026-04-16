import type { DestinationContext } from "../types";

export const anGiangChauDocContext: DestinationContext = {
  destination_id: "an-giang-chau-doc",
  pois: [
    {
      id: "sam-mountain",
      name: { vi: "Núi Sam (Vĩnh Tế)", en: "Sam Mountain (Vinh Te)" },
      area: { vi: "Phường Núi Sam, Châu Đốc, An Giang", en: "Nui Sam Ward, Chau Doc, An Giang" },
      category: "viewpoint",
      fit_reason: {
        vi: "Ngọn núi thiêng với chùa chiền và miếu thờ, leo núi nhìn toàn cảnh đồng bằng sông Cửu Long và biên giới Campuchia",
        en: "Sacred mountain with pagodas and shrines, climb for panoramic Mekong Delta and Cambodian border views",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "ba-chua-xu-temple",
      name: { vi: "Miếu Bà Chúa Xứ", en: "Ba Chua Xu Temple (Lady of the Realm)" },
      area: { vi: "Phường Núi Sam, Châu Đốc, An Giang", en: "Nui Sam Ward, Chau Doc, An Giang" },
      category: "temple",
      fit_reason: {
        vi: "Miếu thờ Bà Chúa Xứ linh thiêng nhất Nam Bộ thu hút hàng triệu khách hành hương mỗi năm, lễ hội Vía Bà tháng 4",
        en: "Most sacred Lady of the Realm temple in South Vietnam attracting millions of pilgrims annually, Vía Bà festival in April",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "chau-giang-floating-village",
      name: { vi: "Làng Chài Nổi Châu Giang", en: "Chau Giang Floating Fishing Village" },
      area: { vi: "Châu Giang, Châu Phú, An Giang", en: "Chau Giang, Chau Phu, An Giang" },
      category: "nature",
      fit_reason: {
        vi: "Làng nổi người Chăm và Kinh trên sông, thuyền bè nhà nổi đặc trưng miền Tây, tham quan bằng thuyền máy",
        en: "Floating village of Cham and Kinh people on the river, quintessential Mekong floating houses, tour by motorboat",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "chau-doc-market",
      name: { vi: "Chợ Châu Đốc", en: "Chau Doc Market" },
      area: { vi: "Phường Châu Phú, Châu Đốc, An Giang", en: "Chau Phu Ward, Chau Doc, An Giang" },
      category: "market",
      fit_reason: {
        vi: "Chợ sầm uất ven sông bán mắm cá tra đặc sản, vải Chăm dệt tay và hàng hóa từ Campuchia sang",
        en: "Bustling riverside market selling specialty catfish paste, handwoven Cham fabric and Cambodian goods",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: false,
    },
    {
      id: "cham-community-chau-giang",
      name: { vi: "Cộng Đồng Chăm Châu Giang", en: "Chau Giang Cham Community" },
      area: { vi: "Châu Giang, An Phú, An Giang", en: "Chau Giang, An Phu, An Giang" },
      category: "landmark",
      fit_reason: {
        vi: "Cộng đồng người Chăm Islam lớn nhất miền Nam với nhà thờ Hồi giáo và làng dệt thổ cẩm truyền thống",
        en: "Largest Islamic Cham community in South Vietnam with mosques and traditional brocade weaving villages",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
  ],
  restaurants: [
    {
      id: "mam-chau-doc-co-ba",
      name: { vi: "Mắm Châu Đốc Cô Ba", en: "Co Ba Chau Doc Fermented Fish Paste" },
      area: { vi: "Phường Châu Phú, Châu Đốc, An Giang", en: "Chau Phu Ward, Chau Doc, An Giang" },
      cuisine: { vi: "Mắm đặc sản và ẩm thực miền Tây Châu Đốc", en: "Chau Doc specialty fermented fish and Mekong cuisine" },
      fit_reason: {
        vi: "Nhà hàng nổi tiếng với mắm cá tra và mắm lóc đặc sản Châu Đốc, bún mắm đậm đà và bún cá rau thơm",
        en: "Famous restaurant for Chau Doc specialty catfish and snakehead fish paste, rich bun mam and fragrant bun ca",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
    },
    {
      id: "hai-san-tu-long-chau-doc",
      name: { vi: "Hải Sản Tứ Long Châu Đốc", en: "Tu Long Chau Doc Riverside Seafood" },
      area: { vi: "Bờ sông Châu Đốc, An Giang", en: "Chau Doc Riverside, An Giang" },
      cuisine: { vi: "Hải sản và cá sông miền Tây", en: "Mekong river fish and seafood" },
      fit_reason: {
        vi: "Nhà hàng ven sông với cá lóc nướng chui, cá bông lau kho tộ và lẩu mắm - trải nghiệm ẩm thực miền Tây đích thực",
        en: "Riverside restaurant with whole grilled snakehead fish, claypot pangasius and mam hotpot - authentic Mekong dining",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "bun-ca-chau-doc",
      name: { vi: "Bún Cá Châu Đốc Bà Giỏi", en: "Ba Gioi Chau Doc Fish Noodle Soup" },
      area: { vi: "Phường Châu Phú B, Châu Đốc, An Giang", en: "Chau Phu B Ward, Chau Doc, An Giang" },
      cuisine: { vi: "Bún cá đặc sản Châu Đốc", en: "Chau Doc specialty fish noodle soup" },
      fit_reason: {
        vi: "Bún cá Châu Đốc với nước dùng mắm đậm đà, cá tra và rau miền Tây - khác biệt hoàn toàn với bún cá miền Bắc",
        en: "Chau Doc fish noodle soup with rich fermented fish broth, catfish and Mekong herbs - totally different from Northern style",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
  ],
  hotels: [
    {
      id: "victoria-chau-doc-hotel",
      name: { vi: "Victoria Châu Đốc Hotel", en: "Victoria Chau Doc Hotel" },
      area: { vi: "Ven sông Châu Đốc, An Giang", en: "Chau Doc Riverside, An Giang" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Khách sạn cao cấp nhất Châu Đốc ven sông, kiến trúc Đông Dương trang nhã, bể bơi và nhà hàng sang",
        en: "Chau Doc's finest riverside hotel, elegant Indochina architecture, pool and upscale restaurant",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "trung-nguyen-hotel-chau-doc",
      name: { vi: "Trung Nguyên Hotel Châu Đốc", en: "Trung Nguyen Hotel Chau Doc" },
      area: { vi: "Thành phố Châu Đốc, An Giang", en: "Chau Doc City, An Giang" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn 3 sao trung tâm Châu Đốc gần chợ và bến phà, phòng sạch và bữa sáng hợp lý",
        en: "3-star hotel in central Chau Doc near market and ferry pier, clean rooms and decent breakfast",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "murray-guesthouse-chau-doc",
      name: { vi: "Murray Guesthouse Châu Đốc", en: "Murray Guesthouse Chau Doc" },
      area: { vi: "Thành phố Châu Đốc, An Giang", en: "Chau Doc City, An Giang" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Nhà khách giá hợp lý gần bờ sông và chợ Châu Đốc, chủ nhà thân thiện tổ chức tour thuyền vào buổi sáng",
        en: "Affordable guesthouse near the river and Chau Doc market, friendly hosts organise morning boat tours",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "an-giang-chau-doc",
      to: "can-tho-can-tho",
      mode: "bus",
      duration: { vi: "2-2.5 giờ", en: "2-2.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe khách Châu Đốc - Cần Thơ thường xuyên, hành trình miền Tây kết hợp hai điểm sông nước nổi tiếng",
        en: "Frequent Chau Doc - Can Tho coach, Mekong journey combining two famous riverside destinations",
      },
    },
    {
      from: "an-giang-chau-doc",
      to: "ho-chi-minh-thanh-pho-ho-chi-minh",
      mode: "bus",
      duration: { vi: "5-6 giờ", en: "5-6 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Xe giường nằm Châu Đốc - TP.HCM chạy cả ngày và đêm, thuận tiện kết nối với TP.HCM để đi tiếp",
        en: "Sleeper bus Chau Doc - Ho Chi Minh City runs day and night, convenient connection to HCMC for onwards travel",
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
