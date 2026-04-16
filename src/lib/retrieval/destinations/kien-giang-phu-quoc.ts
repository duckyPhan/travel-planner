import type { DestinationContext } from "../types";

export const kienGiangPhuQuocContext: DestinationContext = {
  destination_id: "kien-giang-phu-quoc",
  pois: [
    {
      id: "long-beach-phu-quoc",
      name: { vi: "Bãi Trường (Bãi Dài)", en: "Long Beach (Truong Beach)" },
      area: { vi: "Dương Tơ, Phú Quốc, Kiên Giang", en: "Duong To, Phu Quoc, Kien Giang" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển dài nhất Phú Quốc với cát trắng mịn và hoàng hôn đẹp nhất đảo, nhiều resort và nhà hàng hải sản ven biển",
        en: "Phu Quoc's longest beach with fine white sand and the island's most beautiful sunsets, many resorts and seafood restaurants",
      },
      rough_time_signal: { vi: "2-4 giờ", en: "2-4 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon", "evening"],
      weather_sensitive: true,
    },
    {
      id: "vinpearl-safari-phu-quoc",
      name: { vi: "Vinpearl Safari Phú Quốc", en: "Vinpearl Safari Phu Quoc" },
      area: { vi: "Gành Dầu, Phú Quốc, Kiên Giang", en: "Ganh Dau, Phu Quoc, Kien Giang" },
      category: "park",
      fit_reason: {
        vi: "Công viên safari lớn nhất Đông Nam Á với 150 loài động vật trên đảo nhiệt đới, xe điện safari ngắm thú",
        en: "Southeast Asia's largest safari park with 150 animal species on a tropical island, electric safari vehicle tours",
      },
      rough_time_signal: { vi: "3-5 giờ", en: "3-5 hours" },
      rough_cost_signal: { vi: "cao", en: "high" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "phu-quoc-night-market",
      name: { vi: "Chợ Đêm Phú Quốc (Dinh Cậu)", en: "Phu Quoc Night Market (Dinh Cau)" },
      area: { vi: "Thị Trấn Dương Đông, Phú Quốc", en: "Duong Dong Town, Phu Quoc" },
      category: "night_market",
      fit_reason: {
        vi: "Chợ đêm sầm uất nhất Phú Quốc với hải sản tươi sống, đồ thủ công và đặc sản nước mắm, rượu sim đảo",
        en: "Phu Quoc's busiest night market with live seafood, handicrafts and island specialties like fish sauce and myrtle wine",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["evening"],
      weather_sensitive: false,
    },
    {
      id: "dinh-cau-temple",
      name: { vi: "Dinh Cậu", en: "Dinh Cau Rock Temple" },
      area: { vi: "Thị Trấn Dương Đông, Phú Quốc", en: "Duong Dong Town, Phu Quoc" },
      category: "temple",
      fit_reason: {
        vi: "Đền thờ trên mỏm đá nhìn ra biển, biểu tượng của Phú Quốc, hoàng hôn từ đây đẹp nhất đảo",
        en: "Temple on a rocky promontory overlooking the sea, symbol of Phu Quoc, best sunset viewpoint on the island",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["afternoon", "evening"],
      weather_sensitive: true,
    },
    {
      id: "sao-beach-phu-quoc",
      name: { vi: "Bãi Sao Phú Quốc", en: "Sao Beach Phu Quoc" },
      area: { vi: "An Thới, Phú Quốc, Kiên Giang", en: "An Thoi, Phu Quoc, Kien Giang" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển đẹp nhất Phú Quốc theo bình chọn quốc tế, nước biển trong như pha lê, cát trắng như tuyết",
        en: "Internationally voted most beautiful beach in Phu Quoc, crystal-clear water and snow-white sand",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
  ],
  restaurants: [
    {
      id: "gion-bien-phu-quoc",
      name: { vi: "Nhà Hàng Gion Biển Phú Quốc", en: "Gion Bien Phu Quoc Restaurant" },
      area: { vi: "Bãi Trường, Dương Tơ, Phú Quốc", en: "Long Beach, Duong To, Phu Quoc" },
      cuisine: { vi: "Hải sản Phú Quốc trên biển", en: "Phu Quoc seafood over the sea" },
      fit_reason: {
        vi: "Nhà hàng hải sản trên sàn gỗ trôi dài trên mặt biển, cua huỳnh đế và ghẹ xào sốt me đặc sắc",
        en: "Seafood restaurant on extended wooden decking over the sea, king crab and tamarind stir-fry crab are exceptional",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "trung bình đến cao", en: "medium to high" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "bun-quay-duong-dong",
      name: { vi: "Bún Quậy Phú Quốc Kiên Giang", en: "Phu Quoc Bun Quay Kien Giang" },
      area: { vi: "Thị Trấn Dương Đông, Phú Quốc", en: "Duong Dong Town, Phu Quoc" },
      cuisine: { vi: "Bún quậy đặc sản Phú Quốc", en: "Phu Quoc specialty bun quay stirred noodles" },
      fit_reason: {
        vi: "Bún quậy là đặc sản riêng biệt của Phú Quốc, sợi bún nhúng nước mắm nguyên chất ăn kèm hải sản tươi",
        en: "Bun quay is Phu Quoc's own specialty, rice noodles dipped in pure fish sauce served with fresh seafood",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
    },
    {
      id: "itaca-lounge-phu-quoc",
      name: { vi: "Itaca Lounge Phú Quốc", en: "Itaca Lounge Phu Quoc" },
      area: { vi: "Bãi Trường, Phú Quốc", en: "Long Beach, Phu Quoc" },
      cuisine: { vi: "Ẩm thực Địa Trung Hải và cocktail", en: "Mediterranean cuisine and cocktails" },
      fit_reason: {
        vi: "Nhà hàng bar ven biển sang trọng với ghế bãi biển và cocktail hoàng hôn, lý tưởng cho buổi tối thư giãn",
        en: "Stylish beachside bar-restaurant with beach loungers and sunset cocktails, ideal for a relaxing evening",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "trung bình đến cao", en: "medium to high" },
      best_for: ["afternoon", "evening"],
    },
  ],
  hotels: [
    {
      id: "intercontinental-phu-quoc",
      name: { vi: "InterContinental Phú Quốc Long Beach Resort", en: "InterContinental Phu Quoc Long Beach Resort" },
      area: { vi: "Bãi Trường, Dương Tơ, Phú Quốc", en: "Long Beach, Duong To, Phu Quoc" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Resort 5 sao hàng đầu Phú Quốc với bãi riêng, hồ bơi đẳng cấp và spa cao cấp ven biển Bãi Trường",
        en: "Phu Quoc's top 5-star resort with private beach, world-class pool and premium spa on Long Beach",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "mango-bay-resort-phu-quoc",
      name: { vi: "Mango Bay Resort Phú Quốc", en: "Mango Bay Resort Phu Quoc" },
      area: { vi: "Bãi Vòng, Phú Quốc", en: "Vong Beach, Phu Quoc" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Eco-resort thân thiện môi trường trên bãi biển yên tĩnh, bungalow tre nứa trong rừng, không có wifi khuyến khích detox",
        en: "Eco-friendly resort on a quiet beach, bamboo bungalows in the forest, no wifi encourages digital detox",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "nine-station-hostel-phu-quoc",
      name: { vi: "Nine Station Hostel Phú Quốc", en: "Nine Station Hostel Phu Quoc" },
      area: { vi: "Thị Trấn Dương Đông, Phú Quốc", en: "Duong Dong Town, Phu Quoc" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Hostel trung tâm Dương Đông gần chợ đêm và bến phà, bể bơi và bar tầng thượng, phù hợp khách trẻ năng động",
        en: "Central Duong Dong hostel near night market and ferry pier, rooftop pool and bar, ideal for active young travellers",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "kien-giang-phu-quoc",
      to: "ho-chi-minh-thanh-pho-ho-chi-minh",
      mode: "flight",
      duration: { vi: "1 giờ", en: "1 hour" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      fit_reason: {
        vi: "Bay thẳng từ sân bay Phú Quốc về TP.HCM, hướng bay thuận tiện nhất cho du khách phía Nam",
        en: "Direct flight from Phu Quoc airport to Ho Chi Minh City, most convenient route for southern visitors",
      },
    },
    {
      from: "kien-giang-phu-quoc",
      to: "can-tho-can-tho",
      mode: "ferry",
      duration: { vi: "2.5 giờ (phà tốc hành)", en: "2.5 hours (express ferry)" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Phà tốc hành Hà Tiên - Phú Quốc rồi xe về Cần Thơ, trải nghiệm sông nước miền Tây kết hợp đảo",
        en: "Express ferry Ha Tien - Phu Quoc then bus to Can Tho, combine Mekong Delta river life with island experience",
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
