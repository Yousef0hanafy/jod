import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Jod database...");

  // ─── Admin User ───
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.admin.upsert({
    where: { username: "admin" },
    update: {},
    create: { username: "admin", password: adminPassword },
  });
  console.log("✅ Admin user created (admin / admin123)");

  // ─── Settings ───
  const settings = [
    { key: "heroImage", value: "/images/hero-bg.jpg" },
    { key: "bioAr", value: "مطعم جود - حيث يلتقي الكرم بالطعم الأصيل. نقدم أشهى المأكولات العربية والعالمية في أجواء دافئة." },
    { key: "bioEn", value: "Jod Restaurant - Where generosity meets authentic taste. We serve the finest Arabic and international cuisine in a warm atmosphere." },
    { key: "facebook", value: "jod.restaurant" },
    { key: "instagram", value: "jod.restaurant" },
    { key: "tiktok", value: "jod.restaurant" },
    { key: "phone", value: "+966 50 000 0000" },
    { key: "logoUrl", value: "" },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({ where: { key: s.key }, update: { value: s.value }, create: s });
  }
  console.log("✅ Settings created");

  // ─── Categories (with images) ───
  const categoryData = [
    { nameAr: "دجاج", nameEn: "Chicken", imageUrl: "/images/category-chicken.jpg", sortOrder: 1 },
    { nameAr: "لحوم", nameEn: "Meat", imageUrl: "/images/category-meat.jpg", sortOrder: 2 },
    { nameAr: "بيتزا", nameEn: "Pizza", imageUrl: "/images/category-pizza.jpg", sortOrder: 3 },
    { nameAr: "مشروبات", nameEn: "Drinks", imageUrl: "/images/category-drinks.jpg", sortOrder: 4 },
    { nameAr: "حلويات", nameEn: "Desserts", imageUrl: "/images/category-desserts.jpg", sortOrder: 5 },
    { nameAr: "مقبلات", nameEn: "Appetizers", imageUrl: "/images/category-appetizers.jpg", sortOrder: 6 },
  ];

  const categories: Record<string, number> = {};
  for (const c of categoryData) {
    const cat = await prisma.category.create({ data: c });
    categories[c.nameEn.toLowerCase()] = cat.id;
  }
  console.log("✅ Categories created with images");

  // ─── Products with Variants ───
  const productsData = [
    {
      categoryId: categories["chicken"],
      nameAr: "شيش طاووق",
      nameEn: "Chicken Shish Tawook",
      descAr: "قطع دجاج متبلة مشوية على الفحم، تقدم مع الثومية والبطاطس",
      descEn: "Marinated chicken skewers grilled on charcoal, served with garlic sauce and fries",
      calories: 450,
      imageUrl: "/images/category-chicken.jpg",
      variants: [{ sizeName: "200g", price: 25 }, { sizeName: "350g", price: 38 }],
    },
    {
      categoryId: categories["chicken"],
      nameAr: "دجاج تكا ماسالا",
      nameEn: "Chicken Tikka Masala",
      descAr: "دجاج متبل ببهارات هندية خاصة، مطبوخ بصلصة كريمة الطماطم",
      descEn: "Chicken marinated in special Indian spices, cooked in creamy tomato sauce",
      calories: 520,
      imageUrl: "/images/category-chicken.jpg",
      variants: [{ sizeName: "200g", price: 28 }, { sizeName: "350g", price: 42 }],
    },
    {
      categoryId: categories["chicken"],
      nameAr: "بروستد جود",
      nameEn: "Jod Broasted",
      descAr: "دجاج مقرمش بتتبيلة جود السرية مع البطاطس والخبز",
      descEn: "Crispy chicken with Jod's secret seasoning, served with fries and bread",
      calories: 680,
      imageUrl: "/images/category-chicken.jpg",
      variants: [{ sizeName: "4 قطع", price: 22 }, { sizeName: "8 قطع", price: 40 }, { sizeName: "12 قطعة", price: 55 }],
    },
    {
      categoryId: categories["meat"],
      nameAr: "كباب لحم",
      nameEn: "Meat Kebab",
      descAr: "أسياخ لحم بقري مفروم متبلة مشوية على الفحم",
      descEn: "Skewers of seasoned ground beef grilled on charcoal",
      calories: 480,
      imageUrl: "/images/category-meat.jpg",
      variants: [{ sizeName: "200g", price: 30 }, { sizeName: "350g", price: 45 }],
    },
    {
      categoryId: categories["meat"],
      nameAr: "ستيك ريب آي",
      nameEn: "Ribeye Steak",
      descAr: "ستيك لحم بقري طري مشوي حسب الطلب مع صوص الفلفل",
      descEn: "Tender ribeye steak grilled to order with pepper sauce",
      calories: 750,
      imageUrl: "/images/category-meat.jpg",
      variants: [{ sizeName: "250g", price: 65 }, { sizeName: "400g", price: 95 }],
    },
    {
      categoryId: categories["meat"],
      nameAr: "مندي لحم",
      nameEn: "Meat Mandi",
      descAr: "لحم ضأن مطبوخ ببطء مع أرز بشاور بالبهارات العربية",
      descEn: "Slow-cooked lamb with spiced basmati rice",
      calories: 620,
      imageUrl: "/images/category-meat.jpg",
      variants: [{ sizeName: "شخص واحد", price: 35 }, { sizeName: "شخصين", price: 65 }],
    },
    {
      categoryId: categories["pizza"],
      nameAr: "بيتزا مارغريتا",
      nameEn: "Margherita Pizza",
      descAr: "صلصة طماطم، جبن موزاريلا طازج، ريحان",
      descEn: "Tomato sauce, fresh mozzarella, basil",
      calories: 800,
      imageUrl: "/images/category-pizza.jpg",
      variants: [{ sizeName: "وسط", price: 28 }, { sizeName: "كبير", price: 38 }, { sizeName: "عائلي", price: 52 }],
    },
    {
      categoryId: categories["pizza"],
      nameAr: "بيتزا دجاج باربيكيو",
      nameEn: "BBQ Chicken Pizza",
      descAr: "دجاج مشوي، صوص باربيكيو، بصل أحمر، جبن موزاريلا",
      descEn: "Grilled chicken, BBQ sauce, red onion, mozzarella",
      calories: 920,
      imageUrl: "/images/category-pizza.jpg",
      variants: [{ sizeName: "وسط", price: 32 }, { sizeName: "كبير", price: 44 }],
    },
    {
      categoryId: categories["drinks"],
      nameAr: "عصير برتقال طازج",
      nameEn: "Fresh Orange Juice",
      descAr: "عصير برتقال طبيعي معصور طازجاً",
      descEn: "Freshly squeezed orange juice",
      calories: 120,
      imageUrl: "/images/category-drinks.jpg",
      variants: [{ sizeName: "كوب", price: 10 }, { sizeName: "إبريق", price: 18 }],
    },
    {
      categoryId: categories["drinks"],
      nameAr: "عصير ليمون بالنعناع",
      nameEn: "Mint Lemonade",
      descAr: "ليمون معصور طازج مع النعناع والثلج",
      descEn: "Freshly squeezed lemon with mint and ice",
      calories: 90,
      imageUrl: "/images/category-drinks.jpg",
      variants: [{ sizeName: "كوب", price: 8 }, { sizeName: "إبريق", price: 15 }],
    },
    {
      categoryId: categories["drinks"],
      nameAr: "قهوة عربية",
      nameEn: "Arabic Coffee",
      descAr: "قهوة عربية تقليدية بالهيل",
      descEn: "Traditional Arabic coffee with cardamom",
      calories: 5,
      imageUrl: "/images/category-drinks.jpg",
      variants: [{ sizeName: "دلة صغيرة", price: 15 }, { sizeName: "دلة كبيرة", price: 25 }],
    },
    {
      categoryId: categories["desserts"],
      nameAr: "كنافة",
      nameEn: "Kunafa",
      descAr: "كنافة بالقشطة والقطر، تقدم ساخنة",
      descEn: "Kunafa with cream and syrup, served hot",
      calories: 450,
      imageUrl: "/images/category-desserts.jpg",
      variants: [{ sizeName: "قطعة", price: 18 }, { sizeName: "صينية صغيرة", price: 35 }],
    },
    {
      categoryId: categories["desserts"],
      nameAr: "أم علي",
      nameEn: "Om Ali",
      descAr: "حلوى مصرية تقليدية بالمكسرات والقشطة",
      descEn: "Traditional Egyptian dessert with nuts and cream",
      calories: 380,
      imageUrl: "/images/category-desserts.jpg",
      variants: [{ sizeName: "كوب", price: 15 }, { sizeName: "طبق", price: 28 }],
    },
    {
      categoryId: categories["appetizers"],
      nameAr: "حمص",
      nameEn: "Hummus",
      descAr: "حمص كريمي بزيت الزيتون والصنوبر",
      descEn: "Creamy hummus with olive oil and pine nuts",
      calories: 280,
      imageUrl: "/images/category-appetizers.jpg",
      variants: [{ sizeName: "صغير", price: 12 }, { sizeName: "كبير", price: 20 }],
    },
    {
      categoryId: categories["appetizers"],
      nameAr: "متبل",
      nameEn: "Moutabal",
      descAr: "باذنجان مشوي مع الطحينة والزبادي",
      descEn: "Grilled eggplant with tahini and yogurt",
      calories: 250,
      imageUrl: "/images/category-appetizers.jpg",
      variants: [{ sizeName: "صغير", price: 12 }, { sizeName: "كبير", price: 20 }],
    },
  ];

  for (const p of productsData) {
    const { variants, ...productData } = p;
    await prisma.product.create({
      data: {
        ...productData,
        variants: { create: variants.map((v) => ({ sizeName: v.sizeName, price: v.price })) },
      },
    });
  }
  console.log(`✅ ${productsData.length} products created`);

  console.log("\n🎉 Database seeded!");
  console.log("📋 Admin: admin / admin123");
}

main()
  .catch((e) => { console.error("Seed error:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
