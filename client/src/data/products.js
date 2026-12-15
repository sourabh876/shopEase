
const products = [
  {
    "id": 1,
    "name": "Classic Sneakers",
    "category": "Fashion",
    "price": 2499,
    "oldPrice": 3299,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "description": "Comfortable everyday sneakers."
  },
  {
    "id": 2,
    "name": "Wireless Headphones",
    "category": "Electronics",
    "price": 3999,
    "oldPrice": 4999,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "description": "Enjoy music with clear sound."
  },
  {
    "id": 3,
    "name": "Smart Watch",
    "category": "Electronics",
    "price": 2999,
    "oldPrice": 3999,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "description": "Track your daily activities."
  },
  {
    "id": 4,
    "name": "Travel Backpack",
    "category": "Accessories",
    "price": 1599,
    "oldPrice": 2199,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "description": "A spacious backpack for travel."
  },
  {
    "id": 5,
    "name": "Modern Sunglasses",
    "category": "Accessories",
    "price": 999,
    "oldPrice": 1499,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "description": "Stylish sunglasses for everyday use."
  },
  {
    "id": 6,
    "name": "Casual T-Shirt",
    "category": "Fashion",
    "price": 799,
    "oldPrice": 1199,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    "description": "Soft and comfortable cotton t-shirt."
  },
  {
    "id": 7,
    "name": "Classic Floral Summer Dress",
    "category": "Fashion",
    "price": 2399,
    "oldPrice": 3070,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 8,
    "name": "Wireless Gaming Mouse (Matte White)",
    "category": "Electronics",
    "price": 2099,
    "oldPrice": 2686,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 9,
    "name": "Prime Travel Backpack",
    "category": "Accessories",
    "price": 1599,
    "oldPrice": 2046,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "description": "A spacious backpack for travel. Ideal for modern active lifestyles."
  },
  {
    "id": 10,
    "name": "Modern Wall Clock (Slate Grey)",
    "category": "Home & Living",
    "price": 1399,
    "oldPrice": 1888,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600",
    "description": "Silent quartz wooden minimal wall clock. Ideal for modern active lifestyles."
  },
  {
    "id": 11,
    "name": "Ultra Speed Jump Rope",
    "category": "Fitness",
    "price": 899,
    "oldPrice": 1168,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "description": "Tangle-free ball bearing skipping rope. Ideal for modern active lifestyles."
  },
  {
    "id": 12,
    "name": "Floral Summer Dress (Matte White)",
    "category": "Fashion",
    "price": 2699,
    "oldPrice": 3292,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 13,
    "name": "Eco Wireless Headphones",
    "category": "Electronics",
    "price": 4199,
    "oldPrice": 5416,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "description": "Enjoy music with clear sound. Ideal for modern active lifestyles."
  },
  {
    "id": 14,
    "name": "Braided Leather Belt (Olive Green)",
    "category": "Accessories",
    "price": 699,
    "oldPrice": 915,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 15,
    "name": "Prime French Press Coffee Maker",
    "category": "Home & Living",
    "price": 1399,
    "oldPrice": 1748,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600",
    "description": "Heat-resistant borosilicate glass press. Ideal for modern active lifestyles."
  },
  {
    "id": 16,
    "name": "High-Density Foam Roller (Matte White)",
    "category": "Fitness",
    "price": 899,
    "oldPrice": 1150,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600",
    "description": "Deep tissue muscle massage roller. Ideal for modern active lifestyles."
  },
  {
    "id": 17,
    "name": "Pro Formal Oxford Shoes",
    "category": "Fashion",
    "price": 3699,
    "oldPrice": 4919,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600",
    "description": "Handcrafted formal leather shoes. Ideal for modern active lifestyles."
  },
  {
    "id": 18,
    "name": "Wireless Gaming Mouse (Matte White)",
    "category": "Electronics",
    "price": 2399,
    "oldPrice": 2926,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 19,
    "name": "Lite Wool Knit Beanie",
    "category": "Accessories",
    "price": 999,
    "oldPrice": 1438,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600",
    "description": "Soft ribbed acrylic-wool winter hat. Ideal for modern active lifestyles."
  },
  {
    "id": 20,
    "name": "Insulated Water Bottle (Olive Green)",
    "category": "Home & Living",
    "price": 1199,
    "oldPrice": 1570,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    "description": "Stainless steel double-wall thermal flask. Ideal for modern active lifestyles."
  },
  {
    "id": 21,
    "name": "Lite Ab Workout Roller Wheel",
    "category": "Fitness",
    "price": 849,
    "oldPrice": 1214,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    "description": "Dual-wheel core training roller with knee pad. Ideal for modern active lifestyles."
  },
  {
    "id": 22,
    "name": "Denim Jacket (Olive Green)",
    "category": "Fashion",
    "price": 3499,
    "oldPrice": 4478,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 23,
    "name": "Eco Fast Wireless Charger",
    "category": "Electronics",
    "price": 1499,
    "oldPrice": 2128,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600",
    "description": "15W fast charging pad for Qi devices. Ideal for modern active lifestyles."
  },
  {
    "id": 24,
    "name": "Braided Leather Belt (Black)",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1726,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 25,
    "name": "Elite Insulated Water Bottle",
    "category": "Home & Living",
    "price": 1199,
    "oldPrice": 1462,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    "description": "Stainless steel double-wall thermal flask. Ideal for modern active lifestyles."
  },
  {
    "id": 26,
    "name": "Resistance Bands Pack (Midnight Navy)",
    "category": "Fitness",
    "price": 799,
    "oldPrice": 990,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600",
    "description": "Set of 5 loop workout resistance bands. Ideal for modern active lifestyles."
  },
  {
    "id": 27,
    "name": "Lite Casual T-Shirt",
    "category": "Fashion",
    "price": 899,
    "oldPrice": 1294,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    "description": "Soft and comfortable cotton t-shirt. Ideal for modern active lifestyles."
  },
  {
    "id": 28,
    "name": "Mechanical Keyboard (Olive Green)",
    "category": "Electronics",
    "price": 4599,
    "oldPrice": 6254,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 29,
    "name": "Pro Silk Patterned Scarf",
    "category": "Accessories",
    "price": 799,
    "oldPrice": 1086,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
    "description": "Smooth printed silk neckerchief. Ideal for modern active lifestyles."
  },
  {
    "id": 30,
    "name": "Insulated Water Bottle (Olive Green)",
    "category": "Home & Living",
    "price": 899,
    "oldPrice": 1231,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    "description": "Stainless steel double-wall thermal flask. Ideal for modern active lifestyles."
  },
  {
    "id": 31,
    "name": "Ultra Smart Jump Counter Rope",
    "category": "Fitness",
    "price": 1399,
    "oldPrice": 1902,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 32,
    "name": "Floral Summer Dress (Midnight Navy)",
    "category": "Fashion",
    "price": 2199,
    "oldPrice": 2968,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 33,
    "name": "Pro Smart Watch",
    "category": "Electronics",
    "price": 3299,
    "oldPrice": 4519,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "description": "Track your daily activities. Ideal for modern active lifestyles."
  },
  {
    "id": 34,
    "name": "Aviator Polarized Shades (Matte White)",
    "category": "Accessories",
    "price": 1499,
    "oldPrice": 1978,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    "description": "Timeless UV400 protective shades. Ideal for modern active lifestyles."
  },
  {
    "id": 35,
    "name": "Lite Ceramic Coffee Mug",
    "category": "Home & Living",
    "price": 949,
    "oldPrice": 1357,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
    "description": "Handmade artisanal matte ceramic mug. Ideal for modern active lifestyles."
  },
  {
    "id": 36,
    "name": "Gym Training Gloves (Slate Grey)",
    "category": "Fitness",
    "price": 999,
    "oldPrice": 1398,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1584863265045-f9d10ca7fa61?w=600",
    "description": "Breathable weightlifting wrist-wrap gloves. Ideal for modern active lifestyles."
  },
  {
    "id": 37,
    "name": "Eco Hooded Sweatshirt",
    "category": "Fashion",
    "price": 1599,
    "oldPrice": 2302,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600",
    "description": "Warm fleece hoodie with kangaroo pocket. Ideal for modern active lifestyles."
  },
  {
    "id": 38,
    "name": "Mechanical Keyboard (Slate Grey)",
    "category": "Electronics",
    "price": 4399,
    "oldPrice": 5850,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 39,
    "name": "Lite Braided Leather Belt",
    "category": "Accessories",
    "price": 499,
    "oldPrice": 608,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 40,
    "name": "Memory Foam Pillow (Slate Grey)",
    "category": "Home & Living",
    "price": 1499,
    "oldPrice": 2158,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1584100936745-f86a9876a394?w=600",
    "description": "Ergonomic neck support sleeping pillow. Ideal for modern active lifestyles."
  },
  {
    "id": 41,
    "name": "Lite Speed Jump Rope",
    "category": "Fitness",
    "price": 299,
    "oldPrice": 400,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "description": "Tangle-free ball bearing skipping rope. Ideal for modern active lifestyles."
  },
  {
    "id": 42,
    "name": "Classic Sneakers (Olive Green)",
    "category": "Fashion",
    "price": 2399,
    "oldPrice": 3166,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "description": "Comfortable everyday sneakers. Ideal for modern active lifestyles."
  },
  {
    "id": 43,
    "name": "Ultra Mechanical Keyboard",
    "category": "Electronics",
    "price": 4299,
    "oldPrice": 5244,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 44,
    "name": "Modern Sunglasses (Black)",
    "category": "Accessories",
    "price": 899,
    "oldPrice": 1267,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "description": "Stylish sunglasses for everyday use. Ideal for modern active lifestyles."
  },
  {
    "id": 45,
    "name": "Elite Minimalist Desk Lamp",
    "category": "Home & Living",
    "price": 1599,
    "oldPrice": 2238,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    "description": "Dimmable touch LED table lamp. Ideal for modern active lifestyles."
  },
  {
    "id": 46,
    "name": "High-Density Foam Roller (Slate Grey)",
    "category": "Fitness",
    "price": 1299,
    "oldPrice": 1831,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600",
    "description": "Deep tissue muscle massage roller. Ideal for modern active lifestyles."
  },
  {
    "id": 47,
    "name": "Ultra Floral Summer Dress",
    "category": "Fashion",
    "price": 2399,
    "oldPrice": 2926,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 48,
    "name": "Smart Watch (Black)",
    "category": "Electronics",
    "price": 3099,
    "oldPrice": 4338,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "description": "Track your daily activities. Ideal for modern active lifestyles."
  },
  {
    "id": 49,
    "name": "Pro Leather Bi-fold Wallet",
    "category": "Accessories",
    "price": 1299,
    "oldPrice": 1584,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    "description": "Slim minimalist genuine leather wallet. Ideal for modern active lifestyles."
  },
  {
    "id": 50,
    "name": "Plant Ceramic Pot (Black)",
    "category": "Home & Living",
    "price": 599,
    "oldPrice": 838,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 51,
    "name": "Prime High-Density Foam Roller",
    "category": "Fitness",
    "price": 999,
    "oldPrice": 1258,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600",
    "description": "Deep tissue muscle massage roller. Ideal for modern active lifestyles."
  },
  {
    "id": 52,
    "name": "Linen Button-Down Shirt (Midnight Navy)",
    "category": "Fashion",
    "price": 1599,
    "oldPrice": 1966,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 53,
    "name": "Prime Bluetooth Speaker",
    "category": "Electronics",
    "price": 2399,
    "oldPrice": 3022,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    "description": "Portable high-fidelity bass speaker. Ideal for modern active lifestyles."
  },
  {
    "id": 54,
    "name": "Aviator Polarized Shades (Matte White)",
    "category": "Accessories",
    "price": 1099,
    "oldPrice": 1428,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    "description": "Timeless UV400 protective shades. Ideal for modern active lifestyles."
  },
  {
    "id": 55,
    "name": "Urban Minimalist Desk Lamp",
    "category": "Home & Living",
    "price": 2099,
    "oldPrice": 2560,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    "description": "Dimmable touch LED table lamp. Ideal for modern active lifestyles."
  },
  {
    "id": 56,
    "name": "Smart Jump Counter Rope (Black)",
    "category": "Fitness",
    "price": 899,
    "oldPrice": 1231,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 57,
    "name": "Ultra Casual T-Shirt",
    "category": "Fashion",
    "price": 1099,
    "oldPrice": 1505,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    "description": "Soft and comfortable cotton t-shirt. Ideal for modern active lifestyles."
  },
  {
    "id": 58,
    "name": "USB-C Multiport Hub (Slate Grey)",
    "category": "Electronics",
    "price": 1699,
    "oldPrice": 2089,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600",
    "description": "7-in-1 aluminum adapter for laptops. Ideal for modern active lifestyles."
  },
  {
    "id": 59,
    "name": "Vintage Crossbody Messenger Bag",
    "category": "Accessories",
    "price": 1699,
    "oldPrice": 2140,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    "description": "Water-resistant commuter sling pouch. Ideal for modern active lifestyles."
  },
  {
    "id": 60,
    "name": "Cotton Throw Blanket (Slate Grey)",
    "category": "Home & Living",
    "price": 1499,
    "oldPrice": 2128,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    "description": "Breathable textured knit sofa throw. Ideal for modern active lifestyles."
  },
  {
    "id": 61,
    "name": "Pro High-Density Foam Roller",
    "category": "Fitness",
    "price": 599,
    "oldPrice": 796,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600",
    "description": "Deep tissue muscle massage roller. Ideal for modern active lifestyles."
  },
  {
    "id": 62,
    "name": "Floral Summer Dress (Slate Grey)",
    "category": "Fashion",
    "price": 2299,
    "oldPrice": 3195,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 63,
    "name": "Pro Portable Power Bank",
    "category": "Electronics",
    "price": 2099,
    "oldPrice": 2833,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1609592426868-b769ea899a89?w=600",
    "description": "20000mAh high-speed backup charger. Ideal for modern active lifestyles."
  },
  {
    "id": 64,
    "name": "Travel Backpack (Black)",
    "category": "Accessories",
    "price": 2099,
    "oldPrice": 2728,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "description": "A spacious backpack for travel. Ideal for modern active lifestyles."
  },
  {
    "id": 65,
    "name": "Classic Minimalist Desk Lamp",
    "category": "Home & Living",
    "price": 1599,
    "oldPrice": 1950,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    "description": "Dimmable touch LED table lamp. Ideal for modern active lifestyles."
  },
  {
    "id": 66,
    "name": "Running Hydration Vest (Midnight Navy)",
    "category": "Fitness",
    "price": 2099,
    "oldPrice": 2623,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600",
    "description": "Lightweight marathon hydration pack. Ideal for modern active lifestyles."
  },
  {
    "id": 67,
    "name": "Urban Denim Jacket",
    "category": "Fashion",
    "price": 2899,
    "oldPrice": 3565,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 68,
    "name": "Noise-Cancelling Earbuds (Black)",
    "category": "Electronics",
    "price": 3699,
    "oldPrice": 5215,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    "description": "True wireless stereo earbuds with ANC. Ideal for modern active lifestyles."
  },
  {
    "id": 69,
    "name": "Classic Braided Leather Belt",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1714,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 70,
    "name": "Memory Foam Pillow (Slate Grey)",
    "category": "Home & Living",
    "price": 1899,
    "oldPrice": 2601,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1584100936745-f86a9876a394?w=600",
    "description": "Ergonomic neck support sleeping pillow. Ideal for modern active lifestyles."
  },
  {
    "id": 71,
    "name": "Lite Resistance Bands Pack",
    "category": "Fitness",
    "price": 399,
    "oldPrice": 546,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600",
    "description": "Set of 5 loop workout resistance bands. Ideal for modern active lifestyles."
  },
  {
    "id": 72,
    "name": "Linen Button-Down Shirt (Black)",
    "category": "Fashion",
    "price": 1999,
    "oldPrice": 2518,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 73,
    "name": "Pro Wireless Gaming Mouse",
    "category": "Electronics",
    "price": 2199,
    "oldPrice": 2726,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 74,
    "name": "Stainless Steel Watch (Olive Green)",
    "category": "Accessories",
    "price": 2599,
    "oldPrice": 3560,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    "description": "Classic analog watch with metal mesh strap. Ideal for modern active lifestyles."
  },
  {
    "id": 75,
    "name": "Urban Insulated Water Bottle",
    "category": "Home & Living",
    "price": 1399,
    "oldPrice": 1958,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    "description": "Stainless steel double-wall thermal flask. Ideal for modern active lifestyles."
  },
  {
    "id": 76,
    "name": "Speed Jump Rope (Midnight Navy)",
    "category": "Fitness",
    "price": 499,
    "oldPrice": 698,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "description": "Tangle-free ball bearing skipping rope. Ideal for modern active lifestyles."
  },
  {
    "id": 77,
    "name": "Vintage Leather Chelsea Boots",
    "category": "Fashion",
    "price": 4199,
    "oldPrice": 5416,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600",
    "description": "Premium leather slip-on boots. Ideal for modern active lifestyles."
  },
  {
    "id": 78,
    "name": "Fast Wireless Charger (Midnight Navy)",
    "category": "Electronics",
    "price": 999,
    "oldPrice": 1228,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600",
    "description": "15W fast charging pad for Qi devices. Ideal for modern active lifestyles."
  },
  {
    "id": 79,
    "name": "Pro Crossbody Messenger Bag",
    "category": "Accessories",
    "price": 1299,
    "oldPrice": 1597,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    "description": "Water-resistant commuter sling pouch. Ideal for modern active lifestyles."
  },
  {
    "id": 80,
    "name": "Aromatherapy Diffuser (Midnight Navy)",
    "category": "Home & Living",
    "price": 1399,
    "oldPrice": 1734,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    "description": "Ultrasonic mist diffuser with ambient lights. Ideal for modern active lifestyles."
  },
  {
    "id": 81,
    "name": "Elite Smart Jump Counter Rope",
    "category": "Fitness",
    "price": 1399,
    "oldPrice": 1846,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 82,
    "name": "Slim Fit Chinos (Matte White)",
    "category": "Fashion",
    "price": 1999,
    "oldPrice": 2398,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
    "description": "Versatile stretch cotton casual chinos. Ideal for modern active lifestyles."
  },
  {
    "id": 83,
    "name": "Lite Wireless Gaming Mouse",
    "category": "Electronics",
    "price": 1799,
    "oldPrice": 2320,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 84,
    "name": "Stainless Steel Watch (Olive Green)",
    "category": "Accessories",
    "price": 2799,
    "oldPrice": 3498,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    "description": "Classic analog watch with metal mesh strap. Ideal for modern active lifestyles."
  },
  {
    "id": 85,
    "name": "Nordic Plant Ceramic Pot",
    "category": "Home & Living",
    "price": 799,
    "oldPrice": 982,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 86,
    "name": "Adjustable Dumbbell Set (Midnight Navy)",
    "category": "Fitness",
    "price": 3599,
    "oldPrice": 4462,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "description": "Compact cast iron free-weight dumbbell set. Ideal for modern active lifestyles."
  },
  {
    "id": 87,
    "name": "Lite Hooded Sweatshirt",
    "category": "Fashion",
    "price": 2199,
    "oldPrice": 2990,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600",
    "description": "Warm fleece hoodie with kangaroo pocket. Ideal for modern active lifestyles."
  },
  {
    "id": 88,
    "name": "Wireless Gaming Mouse (Olive Green)",
    "category": "Electronics",
    "price": 1899,
    "oldPrice": 2715,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 89,
    "name": "Pro Leather Bi-fold Wallet",
    "category": "Accessories",
    "price": 999,
    "oldPrice": 1388,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    "description": "Slim minimalist genuine leather wallet. Ideal for modern active lifestyles."
  },
  {
    "id": 90,
    "name": "Insulated Water Bottle (Olive Green)",
    "category": "Home & Living",
    "price": 899,
    "oldPrice": 1231,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    "description": "Stainless steel double-wall thermal flask. Ideal for modern active lifestyles."
  },
  {
    "id": 91,
    "name": "Elite Resistance Bands Pack",
    "category": "Fitness",
    "price": 699,
    "oldPrice": 957,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600",
    "description": "Set of 5 loop workout resistance bands. Ideal for modern active lifestyles."
  },
  {
    "id": 92,
    "name": "Floral Summer Dress (Olive Green)",
    "category": "Fashion",
    "price": 2299,
    "oldPrice": 2781,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 93,
    "name": "Urban Portable Power Bank",
    "category": "Electronics",
    "price": 1799,
    "oldPrice": 2392,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1609592426868-b769ea899a89?w=600",
    "description": "20000mAh high-speed backup charger. Ideal for modern active lifestyles."
  },
  {
    "id": 94,
    "name": "Modern Sunglasses (Black)",
    "category": "Accessories",
    "price": 1299,
    "oldPrice": 1831,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "description": "Stylish sunglasses for everyday use. Ideal for modern active lifestyles."
  },
  {
    "id": 95,
    "name": "Lite Cotton Throw Blanket",
    "category": "Home & Living",
    "price": 1199,
    "oldPrice": 1630,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    "description": "Breathable textured knit sofa throw. Ideal for modern active lifestyles."
  },
  {
    "id": 96,
    "name": "Speed Jump Rope (Midnight Navy)",
    "category": "Fitness",
    "price": 899,
    "oldPrice": 1177,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "description": "Tangle-free ball bearing skipping rope. Ideal for modern active lifestyles."
  },
  {
    "id": 97,
    "name": "Nordic Denim Jacket",
    "category": "Fashion",
    "price": 3299,
    "oldPrice": 4585,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 98,
    "name": "Portable Power Bank (Matte White)",
    "category": "Electronics",
    "price": 2199,
    "oldPrice": 2726,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1609592426868-b769ea899a89?w=600",
    "description": "20000mAh high-speed backup charger. Ideal for modern active lifestyles."
  },
  {
    "id": 99,
    "name": "Pro Aviator Polarized Shades",
    "category": "Accessories",
    "price": 1499,
    "oldPrice": 1933,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    "description": "Timeless UV400 protective shades. Ideal for modern active lifestyles."
  },
  {
    "id": 100,
    "name": "Scented Soy Candle (Olive Green)",
    "category": "Home & Living",
    "price": 499,
    "oldPrice": 683,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
    "description": "Lavender and vanilla relaxing wax candle. Ideal for modern active lifestyles."
  },
  {
    "id": 101,
    "name": "Elite Gym Training Gloves",
    "category": "Fitness",
    "price": 999,
    "oldPrice": 1328,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1584863265045-f9d10ca7fa61?w=600",
    "description": "Breathable weightlifting wrist-wrap gloves. Ideal for modern active lifestyles."
  },
  {
    "id": 102,
    "name": "Denim Jacket (Matte White)",
    "category": "Fashion",
    "price": 3199,
    "oldPrice": 4574,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 103,
    "name": "Ultra Wireless Gaming Mouse",
    "category": "Electronics",
    "price": 1799,
    "oldPrice": 2158,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 104,
    "name": "Canvas Tote Bag (Midnight Navy)",
    "category": "Accessories",
    "price": 899,
    "oldPrice": 1177,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600",
    "description": "Eco-friendly heavy-duty everyday carry tote. Ideal for modern active lifestyles."
  },
  {
    "id": 105,
    "name": "Eco Plant Ceramic Pot",
    "category": "Home & Living",
    "price": 599,
    "oldPrice": 826,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 106,
    "name": "Stainless Protein Shaker (Olive Green)",
    "category": "Fitness",
    "price": 899,
    "oldPrice": 1141,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=600",
    "description": "Leakproof blender shaker bottle with ball. Ideal for modern active lifestyles."
  },
  {
    "id": 107,
    "name": "Urban Hooded Sweatshirt",
    "category": "Fashion",
    "price": 1699,
    "oldPrice": 2106,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600",
    "description": "Warm fleece hoodie with kangaroo pocket. Ideal for modern active lifestyles."
  },
  {
    "id": 108,
    "name": "Wireless Headphones (Slate Grey)",
    "category": "Electronics",
    "price": 4499,
    "oldPrice": 6028,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "description": "Enjoy music with clear sound. Ideal for modern active lifestyles."
  },
  {
    "id": 109,
    "name": "Nordic Leather Bi-fold Wallet",
    "category": "Accessories",
    "price": 999,
    "oldPrice": 1318,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    "description": "Slim minimalist genuine leather wallet. Ideal for modern active lifestyles."
  },
  {
    "id": 110,
    "name": "Modern Wall Clock (Matte White)",
    "category": "Home & Living",
    "price": 999,
    "oldPrice": 1338,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600",
    "description": "Silent quartz wooden minimal wall clock. Ideal for modern active lifestyles."
  },
  {
    "id": 111,
    "name": "Eco Adjustable Dumbbell Set",
    "category": "Fitness",
    "price": 3799,
    "oldPrice": 5014,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "description": "Compact cast iron free-weight dumbbell set. Ideal for modern active lifestyles."
  },
  {
    "id": 112,
    "name": "Denim Jacket (Matte White)",
    "category": "Fashion",
    "price": 3499,
    "oldPrice": 4513,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 113,
    "name": "Lite Smart Watch",
    "category": "Electronics",
    "price": 2899,
    "oldPrice": 4000,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "description": "Track your daily activities. Ideal for modern active lifestyles."
  },
  {
    "id": 114,
    "name": "Leather Bi-fold Wallet (Matte White)",
    "category": "Accessories",
    "price": 1099,
    "oldPrice": 1428,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    "description": "Slim minimalist genuine leather wallet. Ideal for modern active lifestyles."
  },
  {
    "id": 115,
    "name": "Classic Modern Wall Clock",
    "category": "Home & Living",
    "price": 999,
    "oldPrice": 1368,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600",
    "description": "Silent quartz wooden minimal wall clock. Ideal for modern active lifestyles."
  },
  {
    "id": 116,
    "name": "Ab Workout Roller Wheel (Matte White)",
    "category": "Fitness",
    "price": 449,
    "oldPrice": 642,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    "description": "Dual-wheel core training roller with knee pad. Ideal for modern active lifestyles."
  },
  {
    "id": 117,
    "name": "Lite Denim Jacket",
    "category": "Fashion",
    "price": 3299,
    "oldPrice": 4684,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 118,
    "name": "Fast Wireless Charger (Olive Green)",
    "category": "Electronics",
    "price": 1399,
    "oldPrice": 1916,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600",
    "description": "15W fast charging pad for Qi devices. Ideal for modern active lifestyles."
  },
  {
    "id": 119,
    "name": "Elite Aviator Polarized Shades",
    "category": "Accessories",
    "price": 1099,
    "oldPrice": 1505,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    "description": "Timeless UV400 protective shades. Ideal for modern active lifestyles."
  },
  {
    "id": 120,
    "name": "Ceramic Coffee Mug (Slate Grey)",
    "category": "Home & Living",
    "price": 549,
    "oldPrice": 779,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
    "description": "Handmade artisanal matte ceramic mug. Ideal for modern active lifestyles."
  },
  {
    "id": 121,
    "name": "Elite Adjustable Dumbbell Set",
    "category": "Fitness",
    "price": 3599,
    "oldPrice": 4930,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "description": "Compact cast iron free-weight dumbbell set. Ideal for modern active lifestyles."
  },
  {
    "id": 122,
    "name": "Classic Sneakers (Slate Grey)",
    "category": "Fashion",
    "price": 2399,
    "oldPrice": 3430,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "description": "Comfortable everyday sneakers. Ideal for modern active lifestyles."
  },
  {
    "id": 123,
    "name": "Eco USB-C Multiport Hub",
    "category": "Electronics",
    "price": 1899,
    "oldPrice": 2601,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600",
    "description": "7-in-1 aluminum adapter for laptops. Ideal for modern active lifestyles."
  },
  {
    "id": 124,
    "name": "Braided Leather Belt (Black)",
    "category": "Accessories",
    "price": 999,
    "oldPrice": 1218,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 125,
    "name": "Classic Ceramic Coffee Mug",
    "category": "Home & Living",
    "price": 949,
    "oldPrice": 1290,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
    "description": "Handmade artisanal matte ceramic mug. Ideal for modern active lifestyles."
  },
  {
    "id": 126,
    "name": "Resistance Bands Pack (Olive Green)",
    "category": "Fitness",
    "price": 1099,
    "oldPrice": 1571,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600",
    "description": "Set of 5 loop workout resistance bands. Ideal for modern active lifestyles."
  },
  {
    "id": 127,
    "name": "Classic Linen Button-Down Shirt",
    "category": "Fashion",
    "price": 1899,
    "oldPrice": 2506,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 128,
    "name": "Wireless Headphones (Matte White)",
    "category": "Electronics",
    "price": 4199,
    "oldPrice": 5080,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "description": "Enjoy music with clear sound. Ideal for modern active lifestyles."
  },
  {
    "id": 129,
    "name": "Classic Stainless Steel Watch",
    "category": "Accessories",
    "price": 2799,
    "oldPrice": 3414,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    "description": "Classic analog watch with metal mesh strap. Ideal for modern active lifestyles."
  },
  {
    "id": 130,
    "name": "French Press Coffee Maker (Midnight Navy)",
    "category": "Home & Living",
    "price": 1599,
    "oldPrice": 2078,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600",
    "description": "Heat-resistant borosilicate glass press. Ideal for modern active lifestyles."
  },
  {
    "id": 131,
    "name": "Urban Gym Training Gloves",
    "category": "Fitness",
    "price": 399,
    "oldPrice": 546,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1584863265045-f9d10ca7fa61?w=600",
    "description": "Breathable weightlifting wrist-wrap gloves. Ideal for modern active lifestyles."
  },
  {
    "id": 132,
    "name": "Wool Blend Overcoat (Slate Grey)",
    "category": "Fashion",
    "price": 5299,
    "oldPrice": 7047,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1539533018447-63fcce667883?w=600",
    "description": "Elegant tailored winter coat. Ideal for modern active lifestyles."
  },
  {
    "id": 133,
    "name": "Classic Portable Power Bank",
    "category": "Electronics",
    "price": 1899,
    "oldPrice": 2392,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1609592426868-b769ea899a89?w=600",
    "description": "20000mAh high-speed backup charger. Ideal for modern active lifestyles."
  },
  {
    "id": 134,
    "name": "Braided Leather Belt (Olive Green)",
    "category": "Accessories",
    "price": 599,
    "oldPrice": 742,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 135,
    "name": "Urban Scented Soy Candle",
    "category": "Home & Living",
    "price": 899,
    "oldPrice": 1141,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
    "description": "Lavender and vanilla relaxing wax candle. Ideal for modern active lifestyles."
  },
  {
    "id": 136,
    "name": "Resistance Bands Pack (Midnight Navy)",
    "category": "Fitness",
    "price": 799,
    "oldPrice": 1022,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600",
    "description": "Set of 5 loop workout resistance bands. Ideal for modern active lifestyles."
  },
  {
    "id": 137,
    "name": "Ultra Wool Blend Overcoat",
    "category": "Fashion",
    "price": 5099,
    "oldPrice": 6679,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1539533018447-63fcce667883?w=600",
    "description": "Elegant tailored winter coat. Ideal for modern active lifestyles."
  },
  {
    "id": 138,
    "name": "Mechanical Keyboard (Black)",
    "category": "Electronics",
    "price": 4499,
    "oldPrice": 6073,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 139,
    "name": "Vintage Braided Leather Belt",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1714,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 140,
    "name": "Plant Ceramic Pot (Matte White)",
    "category": "Home & Living",
    "price": 499,
    "oldPrice": 673,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 141,
    "name": "Urban Smart Jump Counter Rope",
    "category": "Fitness",
    "price": 1199,
    "oldPrice": 1702,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 142,
    "name": "Linen Button-Down Shirt (Matte White)",
    "category": "Fashion",
    "price": 1599,
    "oldPrice": 2222,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 143,
    "name": "Prime Wireless Headphones",
    "category": "Electronics",
    "price": 4499,
    "oldPrice": 5803,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "description": "Enjoy music with clear sound. Ideal for modern active lifestyles."
  },
  {
    "id": 144,
    "name": "Silk Patterned Scarf (Black)",
    "category": "Accessories",
    "price": 799,
    "oldPrice": 1014,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
    "description": "Smooth printed silk neckerchief. Ideal for modern active lifestyles."
  },
  {
    "id": 145,
    "name": "Eco Memory Foam Pillow",
    "category": "Home & Living",
    "price": 1899,
    "oldPrice": 2582,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1584100936745-f86a9876a394?w=600",
    "description": "Ergonomic neck support sleeping pillow. Ideal for modern active lifestyles."
  },
  {
    "id": 146,
    "name": "Gym Training Gloves (Black)",
    "category": "Fitness",
    "price": 999,
    "oldPrice": 1228,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1584863265045-f9d10ca7fa61?w=600",
    "description": "Breathable weightlifting wrist-wrap gloves. Ideal for modern active lifestyles."
  },
  {
    "id": 147,
    "name": "Nordic Classic Sneakers",
    "category": "Fashion",
    "price": 2599,
    "oldPrice": 3378,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "description": "Comfortable everyday sneakers. Ideal for modern active lifestyles."
  },
  {
    "id": 148,
    "name": "Wireless Gaming Mouse (Midnight Navy)",
    "category": "Electronics",
    "price": 2199,
    "oldPrice": 2748,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 149,
    "name": "Nordic Travel Backpack",
    "category": "Accessories",
    "price": 1599,
    "oldPrice": 2078,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "description": "A spacious backpack for travel. Ideal for modern active lifestyles."
  },
  {
    "id": 150,
    "name": "Memory Foam Pillow (Matte White)",
    "category": "Home & Living",
    "price": 1499,
    "oldPrice": 2128,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1584100936745-f86a9876a394?w=600",
    "description": "Ergonomic neck support sleeping pillow. Ideal for modern active lifestyles."
  },
  {
    "id": 151,
    "name": "Ultra Speed Jump Rope",
    "category": "Fitness",
    "price": 599,
    "oldPrice": 718,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "description": "Tangle-free ball bearing skipping rope. Ideal for modern active lifestyles."
  },
  {
    "id": 152,
    "name": "Casual T-Shirt (Olive Green)",
    "category": "Fashion",
    "price": 1099,
    "oldPrice": 1472,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    "description": "Soft and comfortable cotton t-shirt. Ideal for modern active lifestyles."
  },
  {
    "id": 153,
    "name": "Elite Fast Wireless Charger",
    "category": "Electronics",
    "price": 1099,
    "oldPrice": 1461,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600",
    "description": "15W fast charging pad for Qi devices. Ideal for modern active lifestyles."
  },
  {
    "id": 154,
    "name": "Crossbody Messenger Bag (Matte White)",
    "category": "Accessories",
    "price": 1299,
    "oldPrice": 1688,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    "description": "Water-resistant commuter sling pouch. Ideal for modern active lifestyles."
  },
  {
    "id": 155,
    "name": "Eco Ceramic Coffee Mug",
    "category": "Home & Living",
    "price": 649,
    "oldPrice": 902,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
    "description": "Handmade artisanal matte ceramic mug. Ideal for modern active lifestyles."
  },
  {
    "id": 156,
    "name": "Smart Jump Counter Rope (Midnight Navy)",
    "category": "Fitness",
    "price": 699,
    "oldPrice": 964,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 157,
    "name": "Urban Floral Summer Dress",
    "category": "Fashion",
    "price": 2499,
    "oldPrice": 3573,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 158,
    "name": "Noise-Cancelling Earbuds (Midnight Navy)",
    "category": "Electronics",
    "price": 3399,
    "oldPrice": 4928,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    "description": "True wireless stereo earbuds with ANC. Ideal for modern active lifestyles."
  },
  {
    "id": 159,
    "name": "Ultra Stainless Steel Watch",
    "category": "Accessories",
    "price": 2399,
    "oldPrice": 3310,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    "description": "Classic analog watch with metal mesh strap. Ideal for modern active lifestyles."
  },
  {
    "id": 160,
    "name": "Cotton Throw Blanket (Midnight Navy)",
    "category": "Home & Living",
    "price": 1299,
    "oldPrice": 1610,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    "description": "Breathable textured knit sofa throw. Ideal for modern active lifestyles."
  },
  {
    "id": 161,
    "name": "Eco Ab Workout Roller Wheel",
    "category": "Fitness",
    "price": 449,
    "oldPrice": 561,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    "description": "Dual-wheel core training roller with knee pad. Ideal for modern active lifestyles."
  },
  {
    "id": 162,
    "name": "Floral Summer Dress (Olive Green)",
    "category": "Fashion",
    "price": 2099,
    "oldPrice": 2686,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600",
    "description": "Lightweight flowy dress for sunny outings. Ideal for modern active lifestyles."
  },
  {
    "id": 163,
    "name": "Elite Portable Power Bank",
    "category": "Electronics",
    "price": 2099,
    "oldPrice": 3001,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1609592426868-b769ea899a89?w=600",
    "description": "20000mAh high-speed backup charger. Ideal for modern active lifestyles."
  },
  {
    "id": 164,
    "name": "Leather Bi-fold Wallet (Matte White)",
    "category": "Accessories",
    "price": 599,
    "oldPrice": 766,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    "description": "Slim minimalist genuine leather wallet. Ideal for modern active lifestyles."
  },
  {
    "id": 165,
    "name": "Classic Scented Soy Candle",
    "category": "Home & Living",
    "price": 699,
    "oldPrice": 957,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
    "description": "Lavender and vanilla relaxing wax candle. Ideal for modern active lifestyles."
  },
  {
    "id": 166,
    "name": "High-Density Foam Roller (Slate Grey)",
    "category": "Fitness",
    "price": 799,
    "oldPrice": 1030,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=600",
    "description": "Deep tissue muscle massage roller. Ideal for modern active lifestyles."
  },
  {
    "id": 167,
    "name": "Urban Linen Button-Down Shirt",
    "category": "Fashion",
    "price": 1999,
    "oldPrice": 2638,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 168,
    "name": "Mechanical Keyboard (Olive Green)",
    "category": "Electronics",
    "price": 4599,
    "oldPrice": 6162,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 169,
    "name": "Ultra Silk Patterned Scarf",
    "category": "Accessories",
    "price": 1399,
    "oldPrice": 1972,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
    "description": "Smooth printed silk neckerchief. Ideal for modern active lifestyles."
  },
  {
    "id": 170,
    "name": "Cotton Throw Blanket (Slate Grey)",
    "category": "Home & Living",
    "price": 1199,
    "oldPrice": 1486,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    "description": "Breathable textured knit sofa throw. Ideal for modern active lifestyles."
  },
  {
    "id": 171,
    "name": "Nordic Resistance Bands Pack",
    "category": "Fitness",
    "price": 699,
    "oldPrice": 915,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600",
    "description": "Set of 5 loop workout resistance bands. Ideal for modern active lifestyles."
  },
  {
    "id": 172,
    "name": "Leather Chelsea Boots (Matte White)",
    "category": "Fashion",
    "price": 3999,
    "oldPrice": 5038,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600",
    "description": "Premium leather slip-on boots. Ideal for modern active lifestyles."
  },
  {
    "id": 173,
    "name": "Classic USB-C Multiport Hub",
    "category": "Electronics",
    "price": 1699,
    "oldPrice": 2259,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600",
    "description": "7-in-1 aluminum adapter for laptops. Ideal for modern active lifestyles."
  },
  {
    "id": 174,
    "name": "Modern Sunglasses (Matte White)",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1474,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    "description": "Stylish sunglasses for everyday use. Ideal for modern active lifestyles."
  },
  {
    "id": 175,
    "name": "Nordic Minimalist Desk Lamp",
    "category": "Home & Living",
    "price": 1599,
    "oldPrice": 2270,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    "description": "Dimmable touch LED table lamp. Ideal for modern active lifestyles."
  },
  {
    "id": 176,
    "name": "Adjustable Dumbbell Set (Olive Green)",
    "category": "Fitness",
    "price": 3799,
    "oldPrice": 4710,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "description": "Compact cast iron free-weight dumbbell set. Ideal for modern active lifestyles."
  },
  {
    "id": 177,
    "name": "Nordic Wool Blend Overcoat",
    "category": "Fashion",
    "price": 5499,
    "oldPrice": 7203,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1539533018447-63fcce667883?w=600",
    "description": "Elegant tailored winter coat. Ideal for modern active lifestyles."
  },
  {
    "id": 178,
    "name": "Wireless Gaming Mouse (Matte White)",
    "category": "Electronics",
    "price": 2099,
    "oldPrice": 2539,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 179,
    "name": "Classic Leather Bi-fold Wallet",
    "category": "Accessories",
    "price": 699,
    "oldPrice": 908,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    "description": "Slim minimalist genuine leather wallet. Ideal for modern active lifestyles."
  },
  {
    "id": 180,
    "name": "Aromatherapy Diffuser (Matte White)",
    "category": "Home & Living",
    "price": 1599,
    "oldPrice": 2014,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    "description": "Ultrasonic mist diffuser with ambient lights. Ideal for modern active lifestyles."
  },
  {
    "id": 181,
    "name": "Elite Running Hydration Vest",
    "category": "Fitness",
    "price": 1799,
    "oldPrice": 2266,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600",
    "description": "Lightweight marathon hydration pack. Ideal for modern active lifestyles."
  },
  {
    "id": 182,
    "name": "Casual T-Shirt (Midnight Navy)",
    "category": "Fashion",
    "price": 799,
    "oldPrice": 1070,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    "description": "Soft and comfortable cotton t-shirt. Ideal for modern active lifestyles."
  },
  {
    "id": 183,
    "name": "Urban 4K Web Camera",
    "category": "Electronics",
    "price": 3499,
    "oldPrice": 4898,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600",
    "description": "Ultra HD streaming webcam with dual mics. Ideal for modern active lifestyles."
  },
  {
    "id": 184,
    "name": "Silk Patterned Scarf (Slate Grey)",
    "category": "Accessories",
    "price": 1099,
    "oldPrice": 1516,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
    "description": "Smooth printed silk neckerchief. Ideal for modern active lifestyles."
  },
  {
    "id": 185,
    "name": "Ultra Cotton Throw Blanket",
    "category": "Home & Living",
    "price": 1299,
    "oldPrice": 1610,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    "description": "Breathable textured knit sofa throw. Ideal for modern active lifestyles."
  },
  {
    "id": 186,
    "name": "Ab Workout Roller Wheel (Slate Grey)",
    "category": "Fitness",
    "price": 649,
    "oldPrice": 824,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    "description": "Dual-wheel core training roller with knee pad. Ideal for modern active lifestyles."
  },
  {
    "id": 187,
    "name": "Ultra Linen Button-Down Shirt",
    "category": "Fashion",
    "price": 1799,
    "oldPrice": 2284,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 188,
    "name": "Bluetooth Speaker (Matte White)",
    "category": "Electronics",
    "price": 2399,
    "oldPrice": 3022,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    "description": "Portable high-fidelity bass speaker. Ideal for modern active lifestyles."
  },
  {
    "id": 189,
    "name": "Classic Aviator Polarized Shades",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1714,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    "description": "Timeless UV400 protective shades. Ideal for modern active lifestyles."
  },
  {
    "id": 190,
    "name": "Cotton Throw Blanket (Midnight Navy)",
    "category": "Home & Living",
    "price": 1599,
    "oldPrice": 2254,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
    "description": "Breathable textured knit sofa throw. Ideal for modern active lifestyles."
  },
  {
    "id": 191,
    "name": "Eco Running Hydration Vest",
    "category": "Fitness",
    "price": 1799,
    "oldPrice": 2320,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600",
    "description": "Lightweight marathon hydration pack. Ideal for modern active lifestyles."
  },
  {
    "id": 192,
    "name": "Casual T-Shirt (Olive Green)",
    "category": "Fashion",
    "price": 1299,
    "oldPrice": 1792,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    "description": "Soft and comfortable cotton t-shirt. Ideal for modern active lifestyles."
  },
  {
    "id": 193,
    "name": "Nordic Mechanical Keyboard",
    "category": "Electronics",
    "price": 4199,
    "oldPrice": 5164,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 194,
    "name": "Braided Leather Belt (Matte White)",
    "category": "Accessories",
    "price": 899,
    "oldPrice": 1267,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 195,
    "name": "Classic French Press Coffee Maker",
    "category": "Home & Living",
    "price": 1299,
    "oldPrice": 1792,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600",
    "description": "Heat-resistant borosilicate glass press. Ideal for modern active lifestyles."
  },
  {
    "id": 196,
    "name": "Speed Jump Rope (Black)",
    "category": "Fitness",
    "price": 299,
    "oldPrice": 400,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600",
    "description": "Tangle-free ball bearing skipping rope. Ideal for modern active lifestyles."
  },
  {
    "id": 197,
    "name": "Nordic Linen Button-Down Shirt",
    "category": "Fashion",
    "price": 1899,
    "oldPrice": 2373,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
    "description": "Breathable linen shirt for warm days. Ideal for modern active lifestyles."
  },
  {
    "id": 198,
    "name": "Wireless Headphones (Olive Green)",
    "category": "Electronics",
    "price": 4099,
    "oldPrice": 5246,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    "description": "Enjoy music with clear sound. Ideal for modern active lifestyles."
  },
  {
    "id": 199,
    "name": "Vintage Aviator Polarized Shades",
    "category": "Accessories",
    "price": 1299,
    "oldPrice": 1766,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    "description": "Timeless UV400 protective shades. Ideal for modern active lifestyles."
  },
  {
    "id": 200,
    "name": "Aromatherapy Diffuser (Olive Green)",
    "category": "Home & Living",
    "price": 1799,
    "oldPrice": 2410,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    "description": "Ultrasonic mist diffuser with ambient lights. Ideal for modern active lifestyles."
  },
  {
    "id": 201,
    "name": "Prime Smart Jump Counter Rope",
    "category": "Fitness",
    "price": 799,
    "oldPrice": 982,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 202,
    "name": "Classic Sneakers (Black)",
    "category": "Fashion",
    "price": 2799,
    "oldPrice": 3834,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "description": "Comfortable everyday sneakers. Ideal for modern active lifestyles."
  },
  {
    "id": 203,
    "name": "Elite Fast Wireless Charger",
    "category": "Electronics",
    "price": 1499,
    "oldPrice": 2053,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600",
    "description": "15W fast charging pad for Qi devices. Ideal for modern active lifestyles."
  },
  {
    "id": 204,
    "name": "Crossbody Messenger Bag (Black)",
    "category": "Accessories",
    "price": 1499,
    "oldPrice": 2053,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    "description": "Water-resistant commuter sling pouch. Ideal for modern active lifestyles."
  },
  {
    "id": 205,
    "name": "Urban Plant Ceramic Pot",
    "category": "Home & Living",
    "price": 799,
    "oldPrice": 1078,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 206,
    "name": "Adjustable Dumbbell Set (Midnight Navy)",
    "category": "Fitness",
    "price": 3499,
    "oldPrice": 4653,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
    "description": "Compact cast iron free-weight dumbbell set. Ideal for modern active lifestyles."
  },
  {
    "id": 207,
    "name": "Lite Wool Blend Overcoat",
    "category": "Fashion",
    "price": 5199,
    "oldPrice": 6342,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1539533018447-63fcce667883?w=600",
    "description": "Elegant tailored winter coat. Ideal for modern active lifestyles."
  },
  {
    "id": 208,
    "name": "Wireless Gaming Mouse (Midnight Navy)",
    "category": "Electronics",
    "price": 2099,
    "oldPrice": 2854,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    "description": "Ergonomic high-DPI optical mouse. Ideal for modern active lifestyles."
  },
  {
    "id": 209,
    "name": "Classic Crossbody Messenger Bag",
    "category": "Accessories",
    "price": 1699,
    "oldPrice": 2157,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    "description": "Water-resistant commuter sling pouch. Ideal for modern active lifestyles."
  },
  {
    "id": 210,
    "name": "French Press Coffee Maker (Olive Green)",
    "category": "Home & Living",
    "price": 999,
    "oldPrice": 1388,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600",
    "description": "Heat-resistant borosilicate glass press. Ideal for modern active lifestyles."
  },
  {
    "id": 211,
    "name": "Vintage Smart Jump Counter Rope",
    "category": "Fitness",
    "price": 799,
    "oldPrice": 974,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600",
    "description": "Digital calorie and jump counting rope. Ideal for modern active lifestyles."
  },
  {
    "id": 212,
    "name": "Hooded Sweatshirt (Matte White)",
    "category": "Fashion",
    "price": 1799,
    "oldPrice": 2392,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600",
    "description": "Warm fleece hoodie with kangaroo pocket. Ideal for modern active lifestyles."
  },
  {
    "id": 213,
    "name": "Lite Smart Watch",
    "category": "Electronics",
    "price": 2799,
    "oldPrice": 3610,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "description": "Track your daily activities. Ideal for modern active lifestyles."
  },
  {
    "id": 214,
    "name": "Braided Leather Belt (Olive Green)",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1462,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600",
    "description": "Durable casual belt with zinc alloy buckle. Ideal for modern active lifestyles."
  },
  {
    "id": 215,
    "name": "Vintage Minimalist Desk Lamp",
    "category": "Home & Living",
    "price": 1699,
    "oldPrice": 2106,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    "description": "Dimmable touch LED table lamp. Ideal for modern active lifestyles."
  },
  {
    "id": 216,
    "name": "Stainless Protein Shaker (Slate Grey)",
    "category": "Fitness",
    "price": 499,
    "oldPrice": 688,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?w=600",
    "description": "Leakproof blender shaker bottle with ball. Ideal for modern active lifestyles."
  },
  {
    "id": 217,
    "name": "Pro Classic Sneakers",
    "category": "Fashion",
    "price": 2799,
    "oldPrice": 4002,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    "description": "Comfortable everyday sneakers. Ideal for modern active lifestyles."
  },
  {
    "id": 218,
    "name": "Smart Watch (Black)",
    "category": "Electronics",
    "price": 2999,
    "oldPrice": 3808,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    "description": "Track your daily activities. Ideal for modern active lifestyles."
  },
  {
    "id": 219,
    "name": "Ultra Stainless Steel Watch",
    "category": "Accessories",
    "price": 2799,
    "oldPrice": 4002,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    "description": "Classic analog watch with metal mesh strap. Ideal for modern active lifestyles."
  },
  {
    "id": 220,
    "name": "Plant Ceramic Pot (Olive Green)",
    "category": "Home & Living",
    "price": 599,
    "oldPrice": 736,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 221,
    "name": "Elite Ab Workout Roller Wheel",
    "category": "Fitness",
    "price": 949,
    "oldPrice": 1319,
    "rating": 4.9,
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    "description": "Dual-wheel core training roller with knee pad. Ideal for modern active lifestyles."
  },
  {
    "id": 222,
    "name": "Leather Chelsea Boots (Matte White)",
    "category": "Fashion",
    "price": 3999,
    "oldPrice": 4918,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600",
    "description": "Premium leather slip-on boots. Ideal for modern active lifestyles."
  },
  {
    "id": 223,
    "name": "Classic USB-C Multiport Hub",
    "category": "Electronics",
    "price": 1599,
    "oldPrice": 2174,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600",
    "description": "7-in-1 aluminum adapter for laptops. Ideal for modern active lifestyles."
  },
  {
    "id": 224,
    "name": "Silk Patterned Scarf (Black)",
    "category": "Accessories",
    "price": 1199,
    "oldPrice": 1546,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
    "description": "Smooth printed silk neckerchief. Ideal for modern active lifestyles."
  },
  {
    "id": 225,
    "name": "Eco Minimalist Desk Lamp",
    "category": "Home & Living",
    "price": 1999,
    "oldPrice": 2578,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
    "description": "Dimmable touch LED table lamp. Ideal for modern active lifestyles."
  },
  {
    "id": 226,
    "name": "Gym Training Gloves (Black)",
    "category": "Fitness",
    "price": 499,
    "oldPrice": 608,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1584863265045-f9d10ca7fa61?w=600",
    "description": "Breathable weightlifting wrist-wrap gloves. Ideal for modern active lifestyles."
  },
  {
    "id": 227,
    "name": "Nordic Leather Chelsea Boots",
    "category": "Fashion",
    "price": 4199,
    "oldPrice": 5080,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600",
    "description": "Premium leather slip-on boots. Ideal for modern active lifestyles."
  },
  {
    "id": 228,
    "name": "Portable Power Bank (Olive Green)",
    "category": "Electronics",
    "price": 1999,
    "oldPrice": 2558,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1609592426868-b769ea899a89?w=600",
    "description": "20000mAh high-speed backup charger. Ideal for modern active lifestyles."
  },
  {
    "id": 229,
    "name": "Eco Stainless Steel Watch",
    "category": "Accessories",
    "price": 2999,
    "oldPrice": 3838,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    "description": "Classic analog watch with metal mesh strap. Ideal for modern active lifestyles."
  },
  {
    "id": 230,
    "name": "Insulated Water Bottle (Olive Green)",
    "category": "Home & Living",
    "price": 1399,
    "oldPrice": 2014,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600",
    "description": "Stainless steel double-wall thermal flask. Ideal for modern active lifestyles."
  },
  {
    "id": 231,
    "name": "Elite Ab Workout Roller Wheel",
    "category": "Fitness",
    "price": 1149,
    "oldPrice": 1643,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600",
    "description": "Dual-wheel core training roller with knee pad. Ideal for modern active lifestyles."
  },
  {
    "id": 232,
    "name": "Hooded Sweatshirt (Matte White)",
    "category": "Fashion",
    "price": 1599,
    "oldPrice": 2126,
    "rating": 4.0,
    "image": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600",
    "description": "Warm fleece hoodie with kangaroo pocket. Ideal for modern active lifestyles."
  },
  {
    "id": 233,
    "name": "Ultra 4K Web Camera",
    "category": "Electronics",
    "price": 3499,
    "oldPrice": 5038,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=600",
    "description": "Ultra HD streaming webcam with dual mics. Ideal for modern active lifestyles."
  },
  {
    "id": 234,
    "name": "Wool Knit Beanie (Olive Green)",
    "category": "Accessories",
    "price": 799,
    "oldPrice": 974,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600",
    "description": "Soft ribbed acrylic-wool winter hat. Ideal for modern active lifestyles."
  },
  {
    "id": 235,
    "name": "Pro Memory Foam Pillow",
    "category": "Home & Living",
    "price": 1899,
    "oldPrice": 2468,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1584100936745-f86a9876a394?w=600",
    "description": "Ergonomic neck support sleeping pillow. Ideal for modern active lifestyles."
  },
  {
    "id": 236,
    "name": "Anti-Slip Yoga Mat (Black)",
    "category": "Fitness",
    "price": 1099,
    "oldPrice": 1428,
    "rating": 3.9,
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600",
    "description": "Eco-friendly non-slip exercise floor mat. Ideal for modern active lifestyles."
  },
  {
    "id": 237,
    "name": "Nordic Denim Jacket",
    "category": "Fashion",
    "price": 2899,
    "oldPrice": 3739,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600",
    "description": "Rugged vintage style denim jacket. Ideal for modern active lifestyles."
  },
  {
    "id": 238,
    "name": "Mechanical Keyboard (Black)",
    "category": "Electronics",
    "price": 4399,
    "oldPrice": 6114,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
    "description": "RGB backlit tactile mechanical keyboard. Ideal for modern active lifestyles."
  },
  {
    "id": 239,
    "name": "Prime Travel Backpack",
    "category": "Accessories",
    "price": 1599,
    "oldPrice": 1934,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    "description": "A spacious backpack for travel. Ideal for modern active lifestyles."
  },
  {
    "id": 240,
    "name": "Plant Ceramic Pot (Olive Green)",
    "category": "Home & Living",
    "price": 699,
    "oldPrice": 936,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600",
    "description": "Nordic indoor plant pot with drainage saucer. Ideal for modern active lifestyles."
  },
  {
    "id": 241,
    "name": "Eco Gym Training Gloves",
    "category": "Fitness",
    "price": 499,
    "oldPrice": 663,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1584863265045-f9d10ca7fa61?w=600",
    "description": "Breathable weightlifting wrist-wrap gloves. Ideal for modern active lifestyles."
  },
  {
    "id": 242,
    "name": "Leather Chelsea Boots (Black)",
    "category": "Fashion",
    "price": 4199,
    "oldPrice": 5668,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600",
    "description": "Premium leather slip-on boots. Ideal for modern active lifestyles."
  },
  {
    "id": 243,
    "name": "Lite USB-C Multiport Hub",
    "category": "Electronics",
    "price": 1899,
    "oldPrice": 2696,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600",
    "description": "7-in-1 aluminum adapter for laptops. Ideal for modern active lifestyles."
  },
  {
    "id": 244,
    "name": "Crossbody Messenger Bag (Olive Green)",
    "category": "Accessories",
    "price": 1899,
    "oldPrice": 2468,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    "description": "Water-resistant commuter sling pouch. Ideal for modern active lifestyles."
  },
  {
    "id": 245,
    "name": "Eco Aromatherapy Diffuser",
    "category": "Home & Living",
    "price": 1299,
    "oldPrice": 1675,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    "description": "Ultrasonic mist diffuser with ambient lights. Ideal for modern active lifestyles."
  },
  {
    "id": 246,
    "name": "Anti-Slip Yoga Mat (Black)",
    "category": "Fitness",
    "price": 1099,
    "oldPrice": 1439,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600",
    "description": "Eco-friendly non-slip exercise floor mat. Ideal for modern active lifestyles."
  },
  {
    "id": 247,
    "name": "Classic Formal Oxford Shoes",
    "category": "Fashion",
    "price": 3799,
    "oldPrice": 5432,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600",
    "description": "Handcrafted formal leather shoes. Ideal for modern active lifestyles."
  },
  {
    "id": 248,
    "name": "Noise-Cancelling Earbuds (Matte White)",
    "category": "Electronics",
    "price": 3399,
    "oldPrice": 4588,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    "description": "True wireless stereo earbuds with ANC. Ideal for modern active lifestyles."
  },
  {
    "id": 249,
    "name": "Elite Canvas Tote Bag",
    "category": "Accessories",
    "price": 699,
    "oldPrice": 845,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600",
    "description": "Eco-friendly heavy-duty everyday carry tote. Ideal for modern active lifestyles."
  },
  {
    "id": 250,
    "name": "Scented Soy Candle (Slate Grey)",
    "category": "Home & Living",
    "price": 899,
    "oldPrice": 1186,
    "rating": 4.1,
    "image": "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
    "description": "Lavender and vanilla relaxing wax candle. Ideal for modern active lifestyles."
  }

]

export default products
