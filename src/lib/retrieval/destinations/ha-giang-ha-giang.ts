import type { DestinationContext } from "../types";

export const haGiangHaGiangContext: DestinationContext = {
  destination_id: "ha-giang-ha-giang",
  pois: [
    {
      id: "ma-pi-leng-pass",
      name: { vi: "Đèo Mã Pí Lèng", en: "Ma Pi Leng Pass" },
      area: { vi: "Huyện Mèo Vạc, Hà Giang", en: "Meo Vac District, Ha Giang" },
      category: "viewpoint",
      fit_reason: {
        vi: "Một trong tứ đại đèo Việt Nam vắt qua hẻm vực Tu Sản sâu hàng trăm mét, sông Nho Quế xanh ngắt dưới chân",
        en: "One of Vietnam's four great mountain passes crossing the Tu San gorge hundreds of metres deep, turquoise Nho Que river below",
      },
      rough_time_signal: { vi: "2-3 giờ (xe máy hoặc ô tô)", en: "2-3 hours (motorbike or car)" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "dong-van-karst-plateau",
      name: { vi: "Cao Nguyên Đá Đồng Văn", en: "Dong Van Karst Plateau" },
      area: { vi: "Huyện Đồng Văn, Hà Giang", en: "Dong Van District, Ha Giang" },
      category: "nature",
      fit_reason: {
        vi: "Cao nguyên đá vôi UNESCO thuộc loại hiếm nhất thế giới với cảnh quan núi đá tai mèo trải dài bát ngát",
        en: "UNESCO karst plateau among the world's rarest landscapes, vast sea of jagged limestone peaks stretching to the horizon",
      },
      rough_time_signal: { vi: "Cả ngày", en: "Full day" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "dong-van-old-quarter",
      name: { vi: "Phố Cổ Đồng Văn", en: "Dong Van Old Quarter" },
      area: { vi: "Huyện Đồng Văn, Hà Giang", en: "Dong Van District, Ha Giang" },
      category: "landmark",
      fit_reason: {
        vi: "Phố cổ trên cao nguyên đá với kiến trúc Hoa - Mông truyền thống, chợ phiên cuối tuần các dân tộc H'Mông, Lô Lô",
        en: "Old quarter on the karst plateau with traditional Chinese-H'Mong architecture, weekend ethnic market of H'Mong and Lo Lo people",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "lung-cu-flag-tower",
      name: { vi: "Cột Cờ Lũng Cú", en: "Lung Cu Flag Tower" },
      area: { vi: "Xã Lũng Cú, Đồng Văn, Hà Giang", en: "Lung Cu Commune, Dong Van, Ha Giang" },
      category: "landmark",
      fit_reason: {
        vi: "Điểm cực Bắc của Việt Nam với cột cờ quốc gia trên đỉnh núi Rồng, view biên giới Việt - Trung hùng vĩ",
        en: "Vietnam's northernmost point with the national flag tower atop Dragon Mountain, majestic Vietnam-China border views",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "hoang-su-phi-rice-terraces",
      name: { vi: "Ruộng Bậc Thang Hoàng Su Phì", en: "Hoang Su Phi Rice Terraces" },
      area: { vi: "Huyện Hoàng Su Phì, Hà Giang", en: "Hoang Su Phi District, Ha Giang" },
      category: "nature",
      fit_reason: {
        vi: "Ruộng bậc thang Di sản Quốc gia của người La Chí và H'Mông, đẹp nhất vào tháng 9-10 mùa lúa chín vàng",
        en: "National Heritage rice terraces of La Chi and H'Mong people, most beautiful in September-October golden harvest season",
      },
      rough_time_signal: { vi: "Cả ngày", en: "Full day" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
  ],
  restaurants: [
    {
      id: "thang-co-dong-van",
      name: { vi: "Quán Thắng Cố Đồng Văn Chị Hoa", en: "Chi Hoa Dong Van Thang Co Restaurant" },
      area: { vi: "Huyện Đồng Văn, Hà Giang", en: "Dong Van District, Ha Giang" },
      cuisine: { vi: "Thắng cố và ẩm thực dân tộc H'Mông", en: "Thang co and H'Mong ethnic cuisine" },
      fit_reason: {
        vi: "Thắng cố - canh xương nấu từ đủ nội tạng ngựa đặc sản H'Mông - ăn ở phiên chợ vùng cao cảm giác thực sự",
        en: "Thang co - horse offal bone broth, H'Mong signature dish - eating at a highland market creates an authentic experience",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
    },
    {
      id: "men-men-ha-giang",
      name: { vi: "Quán Mèn Mén Hà Giang Bà Chân", en: "Ba Chan Ha Giang Men Men Restaurant" },
      area: { vi: "Thành phố Hà Giang", en: "Ha Giang City" },
      cuisine: { vi: "Mèn mén và ẩm thực vùng cao Hà Giang", en: "Men men corn porridge and Ha Giang highland cuisine" },
      fit_reason: {
        vi: "Mèn mén - cháo bắp xay thô truyền thống của người H'Mông - trải nghiệm ẩm thực bình dân đích thực vùng cao",
        en: "Men men - traditional coarsely ground corn porridge of H'Mong people - genuine rustic highland culinary experience",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
    {
      id: "au-pho-ha-giang-city",
      name: { vi: "Âu Phố Hà Giang Restaurant", en: "Au Pho Ha Giang Restaurant" },
      area: { vi: "Thành phố Hà Giang", en: "Ha Giang City" },
      cuisine: { vi: "Ẩm thực địa phương và Việt Nam", en: "Local and Vietnamese cuisine" },
      fit_reason: {
        vi: "Nhà hàng trung tâm Hà Giang phục vụ cả món địa phương lẫn cơm Việt thông thường, tốt cho du khách không quen ẩm thực vùng cao",
        en: "Central Ha Giang restaurant serving both local and standard Vietnamese dishes, good for visitors unfamiliar with highland food",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["afternoon", "evening"],
    },
  ],
  hotels: [
    {
      id: "ha-giang-box-hostel",
      name: { vi: "Hà Giang Box Hostel", en: "Ha Giang Box Hostel" },
      area: { vi: "Thành phố Hà Giang", en: "Ha Giang City" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Hostel phổ biến nhất Hà Giang với cộng đồng phượt thủ sôi động, cho thuê xe máy và tổ chức tour loop Hà Giang",
        en: "Ha Giang's most popular hostel with an active backpacker community, motorbike rentals and Ha Giang loop tours",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
    {
      id: "ha-giang-lodge",
      name: { vi: "Hà Giang Lodge", en: "Ha Giang Lodge" },
      area: { vi: "Thành phố Hà Giang", en: "Ha Giang City" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Lodge đẹp nhất thành phố Hà Giang với kiến trúc tự nhiên và view núi, phòng rộng rãi thoáng mát",
        en: "Ha Giang city's most beautiful lodge with natural architecture and mountain views, spacious well-ventilated rooms",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "dong-van-homestay",
      name: { vi: "Homestay Đồng Văn Nhà Ông Pao", en: "Dong Van Ong Pao Homestay" },
      area: { vi: "Huyện Đồng Văn, Hà Giang", en: "Dong Van District, Ha Giang" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Homestay nhà người H'Mông tại Đồng Văn, ngủ trên nền nhà đá truyền thống, trải nghiệm văn hoá bản địa đích thực",
        en: "H'Mong family homestay in Dong Van, sleeping in a traditional stone house, authentic indigenous cultural experience",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "ha-giang-ha-giang",
      to: "hanoi-ha-noi",
      mode: "bus",
      duration: { vi: "6-8 giờ", en: "6-8 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Xe limousine và giường nằm Hà Giang - Hà Nội chạy hàng ngày, cách duy nhất và phổ biến để đến Hà Giang",
        en: "Daily limousine and sleeper buses Ha Giang - Hanoi, the only and most common way to reach Ha Giang",
      },
    },
    {
      from: "ha-giang-ha-giang",
      to: "lao-cai-sa-pa",
      mode: "bus",
      duration: { vi: "5-6 giờ", en: "5-6 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Xe khách Hà Giang - Lào Cai kết hợp hai điểm vùng núi Tây Bắc trong một chuyến khám phá vùng cao",
        en: "Ha Giang - Lao Cai bus combining two Northwest highland destinations in a single mountain exploration journey",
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
