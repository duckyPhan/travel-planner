import type { DestinationContext } from "../types";

export const dongThapCaoLanhContext: DestinationContext = {
  destination_id: "dong-thap-cao-lanh",
  pois: [
    {
      id: "tram-chim-national-park",
      name: { vi: "Vườn Quốc Gia Tràm Chim", en: "Tram Chim National Park" },
      area: { vi: "Huyện Tam Nông, Đồng Tháp", en: "Tam Nong District, Dong Thap" },
      category: "nature",
      fit_reason: {
        vi: "Khu Ramsar quý giá với hơn 230 loài chim, sếu đầu đỏ quý hiếm về trú đông, đi thuyền ngắm chim sáng sớm",
        en: "Precious Ramsar wetland with over 230 bird species, rare red-headed cranes overwinter here, early morning boat birdwatching",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "sa-dec-flower-village",
      name: { vi: "Làng Hoa Sa Đéc", en: "Sa Dec Flower Village" },
      area: { vi: "Thành phố Sa Đéc, Đồng Tháp", en: "Sa Dec City, Dong Thap" },
      category: "nature",
      fit_reason: {
        vi: "Làng trồng hoa lớn nhất miền Nam cung cấp hoa cho cả nước, đặc biệt đẹp vào mùa Tết tháng 1-2",
        en: "South Vietnam's largest flower growing village supplying the whole country, especially beautiful during Tet season in Jan-Feb",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "lotus-fields-dong-thap",
      name: { vi: "Đồng Sen Đồng Tháp", en: "Dong Thap Lotus Fields" },
      area: { vi: "Huyện Tháp Mười, Đồng Tháp", en: "Thap Muoi District, Dong Thap" },
      category: "nature",
      fit_reason: {
        vi: "Cánh đồng sen bạt ngàn nổi tiếng nhất Việt Nam, đẹp nhất tháng 7-10, thuyền đi giữa sen hồng tím ngào ngạt hương",
        en: "Vietnam's most famous expansive lotus fields, most beautiful in July-October, boat among pink-purple fragrant blooms",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "huynh-thuy-le-old-house",
      name: { vi: "Nhà Cổ Huỳnh Thuỷ Lê", en: "Huynh Thuy Le Ancient House" },
      area: { vi: "Thành phố Sa Đéc, Đồng Tháp", en: "Sa Dec City, Dong Thap" },
      category: "landmark",
      fit_reason: {
        vi: "Nhà cổ kiến trúc Hoa - Pháp thế kỷ 20 gắn với tiểu thuyết L'Amant của Marguerite Duras, di sản văn học thế giới",
        en: "20th-century Chinese-French architecture associated with Marguerite Duras' novel The Lover, world literary heritage",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "cao-lanh-market",
      name: { vi: "Chợ Cao Lãnh", en: "Cao Lanh Market" },
      area: { vi: "Thành phố Cao Lãnh, Đồng Tháp", en: "Cao Lanh City, Dong Thap" },
      category: "market",
      fit_reason: {
        vi: "Chợ trung tâm Cao Lãnh với xoài cát Cao Lãnh đặc sản, đặc sản khô cá tra và hàng thủ công miền Tây",
        en: "Central Cao Lanh market with specialty Cao Lanh sand mango, dried catfish specialties and Mekong handicrafts",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: false,
    },
  ],
  restaurants: [
    {
      id: "banh-xeo-dong-thap-hong-phat",
      name: { vi: "Bánh Xèo Đồng Tháp Hồng Phát", en: "Hong Phat Dong Thap Sizzling Crepe" },
      area: { vi: "Thành phố Cao Lãnh, Đồng Tháp", en: "Cao Lanh City, Dong Thap" },
      cuisine: { vi: "Bánh xèo miền Tây và đặc sản Đồng Tháp", en: "Mekong sizzling crepe and Dong Thap specialties" },
      fit_reason: {
        vi: "Bánh xèo miền Tây cỡ lớn với tôm sú và thịt ba chỉ, ăn kèm rau rừng và nước chấm đặc trưng miền Tây",
        en: "Large Mekong-style sizzling crepe with tiger shrimp and pork belly, served with forest herbs and regional dipping sauce",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "lau-mam-dong-thap",
      name: { vi: "Lẩu Mắm Đồng Tháp Quê Hương", en: "Que Huong Dong Thap Fermented Fish Hotpot" },
      area: { vi: "Thành phố Cao Lãnh, Đồng Tháp", en: "Cao Lanh City, Dong Thap" },
      cuisine: { vi: "Lẩu mắm đặc sản miền Tây Nam Bộ", en: "Mekong Delta specialty fermented fish hotpot" },
      fit_reason: {
        vi: "Lẩu mắm đậm đà đặc trưng miền Tây với cá bông lau, rau muống chấm và bún tươi, hương vị khó quên",
        en: "Rich Mekong-style fermented fish hotpot with pangasius fish, water spinach and fresh noodles, unforgettable flavour",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "hu-tieu-sa-dec",
      name: { vi: "Hủ Tiếu Sa Đéc Bà Năm", en: "Ba Nam Sa Dec Noodle Soup" },
      area: { vi: "Thành phố Sa Đéc, Đồng Tháp", en: "Sa Dec City, Dong Thap" },
      cuisine: { vi: "Hủ tiếu Sa Đéc đặc sản", en: "Sa Dec specialty noodle soup" },
      fit_reason: {
        vi: "Hủ tiếu Sa Đéc - sợi hủ tiếu trắng làm từ làng nghề truyền thống Sa Đéc nổi tiếng cả nước",
        en: "Sa Dec noodle soup - white noodles made by Sa Dec's nationally famous traditional noodle village",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
  ],
  hotels: [
    {
      id: "mekong-nguyen-home-cao-lanh",
      name: { vi: "Mekong Nguyen Home Cao Lãnh", en: "Mekong Nguyen Home Cao Lanh" },
      area: { vi: "Thành phố Cao Lãnh, Đồng Tháp", en: "Cao Lanh City, Dong Thap" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Nhà nghỉ sinh thái bên sông Tiền cảnh quan đẹp, phòng tiện nghi và tour đồng sen sáng sớm",
        en: "Eco guesthouse beside the Tien River with beautiful scenery, comfortable rooms and early morning lotus field tours",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "hoa-sen-hotel-cao-lanh",
      name: { vi: "Hoa Sen Hotel Cao Lãnh", en: "Hoa Sen Hotel Cao Lanh" },
      area: { vi: "Thành phố Cao Lãnh, Đồng Tháp", en: "Cao Lanh City, Dong Thap" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Khách sạn mini giá hợp lý trung tâm Cao Lãnh, sạch sẽ tiện nghi, dễ dàng đặt tour đồng sen và Tràm Chim",
        en: "Affordable mini hotel in central Cao Lanh, clean and comfortable, easy to book lotus field and Tram Chim tours",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "dong-thap-cao-lanh",
      to: "can-tho-can-tho",
      mode: "bus",
      duration: { vi: "2-2.5 giờ", en: "2-2.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe khách Cao Lãnh - Cần Thơ thường xuyên, kết hợp hai điểm miền Tây nổi tiếng trong một hành trình",
        en: "Frequent Cao Lanh - Can Tho coach, combine two famous Mekong destinations in one journey",
      },
    },
    {
      from: "dong-thap-cao-lanh",
      to: "ho-chi-minh-thanh-pho-ho-chi-minh",
      mode: "bus",
      duration: { vi: "3-3.5 giờ", en: "3-3.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe khách Cao Lãnh - TP.HCM qua cao tốc Trung Lương, hành trình ngắn ngày tiện lợi từ TP.HCM khám phá Đồng Tháp",
        en: "Cao Lanh - HCMC coach via Trung Luong expressway, short convenient day trip from HCMC to explore Dong Thap",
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
