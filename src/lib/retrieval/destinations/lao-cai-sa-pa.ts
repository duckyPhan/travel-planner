import type { DestinationContext } from "../types";

export const laoCaiSaPaContext: DestinationContext = {
  destination_id: "lao-cai-sa-pa",
  pois: [
    {
      id: "fansipan-peak",
      name: { vi: "Đỉnh Fansipan", en: "Fansipan Peak" },
      area: { vi: "Thị xã Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      category: "viewpoint",
      fit_reason: {
        vi: "Nóc nhà Đông Dương ở độ cao 3143m, leo bộ hoặc cáp treo Sun World, toàn cảnh dãy Hoàng Liên Sơn hùng vĩ",
        en: "Roof of Indochina at 3143m elevation, hike or take Sun World cable car, panoramic view of the majestic Hoang Lien Son range",
      },
      rough_time_signal: { vi: "6-8 giờ (leo bộ) hoặc 2-3 giờ (cáp treo)", en: "6-8 hours (hiking) or 2-3 hours (cable car)" },
      rough_cost_signal: { vi: "trung bình đến cao", en: "medium to high" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "muong-hoa-rice-terraces",
      name: { vi: "Ruộng Bậc Thang Mường Hoa", en: "Muong Hoa Rice Terraces" },
      area: { vi: "Xã Hầu Thào, Sa Pa, Lào Cai", en: "Hau Thao Commune, Sa Pa, Lao Cai" },
      category: "nature",
      fit_reason: {
        vi: "Thung lũng ruộng bậc thang tuyệt đẹp của người H'Mông và Dao, đẹp nhất vào mùa lúa chín tháng 9-10",
        en: "Stunning terraced rice fields of H'Mong and Dao people, most beautiful during harvest season in September-October",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "cat-cat-village",
      name: { vi: "Làng Cát Cát", en: "Cat Cat Village" },
      area: { vi: "Xã San Sả Hồ, Sa Pa, Lào Cai", en: "San Sa Ho Commune, Sa Pa, Lao Cai" },
      category: "park",
      fit_reason: {
        vi: "Làng người H'Mông đen truyền thống dưới thung lũng, dệt vải thủ công, thác nước đẹp và cảnh quan núi rừng",
        en: "Traditional Black H'Mong village in the valley below, handwoven fabric, beautiful waterfall and mountain scenery",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "sapa-market",
      name: { vi: "Chợ Sa Pa", en: "Sa Pa Market" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      category: "market",
      fit_reason: {
        vi: "Chợ trung tâm Sa Pa sầm uất với hàng hoá thổ cẩm, nông sản vùng cao và ẩm thực dân tộc H'Mông, Dao, Tày",
        en: "Bustling central Sa Pa market with brocade goods, highland produce and ethnic H'Mong, Dao, Tay food",
      },
      rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning"],
      weather_sensitive: false,
    },
    {
      id: "stone-church-sapa",
      name: { vi: "Nhà Thờ Đá Sa Pa", en: "Sa Pa Stone Church" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      category: "landmark",
      fit_reason: {
        vi: "Nhà thờ đá kiến trúc Pháp xây năm 1895 giữa trung tâm Sa Pa, biểu tượng của thị trấn sương mù",
        en: "French-style stone church built in 1895 in the centre of Sa Pa, symbol of the misty mountain town",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon", "evening"],
      weather_sensitive: false,
    },
  ],
  restaurants: [
    {
      id: "sapa-o-chau-restaurant",
      name: { vi: "Nhà Hàng Sapa O'Chau", en: "Sapa O'Chau Restaurant" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      cuisine: { vi: "Ẩm thực dân tộc vùng cao Tây Bắc", en: "Northwest highland ethnic cuisine" },
      fit_reason: {
        vi: "Nhà hàng do cộng đồng H'Mông điều hành, thực đơn đặc sản vùng cao thắng cố, cơm lam, rau rừng",
        en: "Community-run restaurant by H'Mong locals, menu of highland specialties thang co, bamboo rice, forest vegetables",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "barbecue-sapa-night-market",
      name: { vi: "Khu BBQ Chợ Đêm Sa Pa", en: "Sa Pa Night Market BBQ Area" },
      area: { vi: "Chợ Đêm Sa Pa, Lào Cai", en: "Sa Pa Night Market, Lao Cai" },
      cuisine: { vi: "Thịt nướng và ẩm thực đường phố vùng cao", en: "Grilled meat and highland street food" },
      fit_reason: {
        vi: "Không khí chợ đêm sôi động với thịt nướng ngô nướng và cồng chiêng dân tộc, trải nghiệm buổi tối đặc sắc ở Sa Pa",
        en: "Lively night market atmosphere with grilled meat, grilled corn and ethnic gong performances, unique Sa Pa evening experience",
      },
      rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["evening"],
    },
    {
      id: "the-hill-station-sapa",
      name: { vi: "The Hill Station Signature Restaurant", en: "The Hill Station Signature Restaurant" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      cuisine: { vi: "Ẩm thực cao cấp từ nguyên liệu địa phương", en: "Fine dining with local ingredients" },
      fit_reason: {
        vi: "Nhà hàng cao cấp nhất Sa Pa trong nhà gỗ cổ, thực đơn sáng tạo từ rau củ và dược liệu vùng cao",
        en: "Sa Pa's finest restaurant in a traditional wooden house, creative menu using highland vegetables and herbs",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "trung bình đến cao", en: "medium to high" },
      best_for: ["afternoon", "evening"],
    },
  ],
  hotels: [
    {
      id: "silk-path-grand-resort-sapa",
      name: { vi: "Silk Path Grand Resort & Spa Sa Pa", en: "Silk Path Grand Resort & Spa Sa Pa" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Resort 5 sao nhìn ra thung lũng Mường Hoa và dãy Fansipan, spa sưởi ấm và bể bơi trong nhà mùa đông",
        en: "5-star resort overlooking Muong Hoa valley and Fansipan range, warming spa and indoor pool for winter",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "sapa-elegance-hotel",
      name: { vi: "Sa Pa Elegance Hotel", en: "Sa Pa Elegance Hotel" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn 3 sao view thung lũng đẹp, phòng ấm áp và bữa sáng tốt, đi bộ vào trung tâm Sa Pa tiện lợi",
        en: "3-star hotel with beautiful valley views, warm rooms and good breakfast, easy walk to Sa Pa centre",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "cat-cat-view-hotel",
      name: { vi: "Cat Cat View Hotel Sa Pa", en: "Cat Cat View Hotel Sa Pa" },
      area: { vi: "Thị trấn Sa Pa, Lào Cai", en: "Sa Pa Town, Lao Cai" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Khách sạn nhỏ giá hợp lý với view thung lũng Cát Cát, gần trung tâm và chợ Sa Pa, phù hợp khách bụi",
        en: "Small affordable hotel with Cat Cat valley view, close to centre and Sa Pa market, ideal for budget travellers",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "lao-cai-sa-pa",
      to: "hanoi-ha-noi",
      mode: "train",
      duration: { vi: "8-9 giờ (tàu đêm)", en: "8-9 hours (overnight train)" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Tàu đêm huyền thoại Hà Nội - Lào Cai với toa giường nằm êm ái, tiết kiệm chi phí khách sạn và thời gian",
        en: "Legendary overnight train Hanoi - Lao Cai with comfortable sleeping berths, saves hotel costs and travel time",
      },
    },
    {
      from: "lao-cai-sa-pa",
      to: "hanoi-ha-noi",
      mode: "bus",
      duration: { vi: "5-6 giờ", en: "5-6 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe limousine Sa Pa - Hà Nội chạy ban ngày qua cao tốc Nội Bài - Lào Cai, nhanh hơn tàu và giá rẻ",
        en: "Sa Pa - Hanoi limousine bus on Noi Bai - Lao Cai expressway, faster than train and affordable",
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
