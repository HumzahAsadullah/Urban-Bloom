/* ==========================================
   URBAN BLOOM - SHOP PAGE JS (jQuery)
   ========================================== */
$(document).ready(function () {

  // ============================================
  // PRODUCT DATABASE
  // ============================================
  var allProducts = [
    // FRUITS
    { id:1,  name:'Mango Sapling', price:1800, coins:1.8, rating:4.7, reviews:95, badge:'Fruit', cat:'fruits', desc:'Grafted Chaunsa mango sapling, fruits in 2-3 years.', care:'Full sun, deep weekly watering, protect from frost.', stock:'in-stock', img:'https://images.pexels.com/photos/19024855/pexels-photo-19024855.jpeg' },
    { id:2,  name:'Lemon Tree (Grafted)', price:2200, coins:2.2, rating:4.8, reviews:130, badge:'Popular', cat:'fruits', desc:'Eureka lemon, year-round fruiting grafted tree.', care:'Full sun 6-8h, water when top inch dry, feed monthly.', stock:'in-stock', img:'https://images.pexels.com/photos/36977032/pexels-photo-36977032.jpeg' },
    { id:3,  name:'Strawberry Plant Pack', price:950, coins:0, rating:4.6, reviews:210, badge:'Seasonal', cat:'fruits', desc:'Pack of 6 strawberry runners, bears fruit in 60 days.', care:'Partial sun, moist soil, mulch around plants.', stock:'low-stock', img:'https://images.pexels.com/photos/30893287/pexels-photo-30893287.jpeg' },
    { id:4,  name:'Guava Tree', price:1500, coins:1.5, rating:4.5, reviews:78, badge:'Tropical', cat:'fruits', desc:'Pink guava seedling, fast-growing tropical fruit.', care:'Full sun, moderate water, prune annually.', stock:'in-stock', img:'https://images.pexels.com/photos/28884216/pexels-photo-28884216.jpeg' },
    { id:5,  name:'Apple Seeds Kit', price:350, coins:0, rating:4.2, reviews:45, badge:'DIY', cat:'fruits', desc:'Himalayan apple seed starter kit with growing guide.', care:'Cold stratify 8 weeks, then sow in spring.', stock:'in-stock', img:'https://images.pexels.com/photos/36457299/pexels-photo-36457299.jpeg' },

    // VEGETABLES
    { id:6,  name:'Tomato Seeds Pack', price:350, coins:0, rating:4.5, reviews:234, badge:'Popular', cat:'vegetables', desc:'Hybrid Roma tomato seeds, high yield variety.', care:'Full sun, stake plants, water base not leaves.', stock:'in-stock', img:'https://images.pexels.com/photos/33358467/pexels-photo-33358467.jpeg' },
    { id:7,  name:'Spinach Seeds Organic', price:180, coins:0, rating:4.5, reviews:156, badge:'Organic', cat:'vegetables', desc:'Certified organic spinach, cool-season crop.', care:'Partial shade OK, keep soil moist, harvest outer leaves.', stock:'in-stock', img:'https://images.pexels.com/photos/6103028/pexels-photo-6103028.jpeg' },
    { id:8,  name:'Capsicum Seedlings', price:400, coins:0, rating:4.4, reviews:88, badge:'Ready', cat:'vegetables', desc:'Bell pepper seedlings ready for transplant.', care:'Full sun, warm soil, feed with potassium fertilizer.', stock:'in-stock', img:'https://images.pexels.com/photos/7728025/pexels-photo-7728025.jpeg' },
    { id:9,  name:'Onion Sets (50pc)', price:280, coins:0, rating:4.3, reviews:120, badge:'Bulk', cat:'vegetables', desc:'Yellow onion sets for direct planting.', care:'Full sun, loose soil, stop watering when tops fall.', stock:'in-stock', img:'https://images.pexels.com/photos/35245715/pexels-photo-35245715.jpeg' },
    { id:10, name:'Carrot Seeds Mix', price:220, coins:0, rating:4.6, reviews:167, badge:'Colorful', cat:'vegetables', desc:'Rainbow carrot mix — purple, orange, yellow, white.', care:'Loose deep soil, thin seedlings to 2 inches apart.', stock:'in-stock', img:'https://images.pexels.com/photos/14578143/pexels-photo-14578143.jpeg' },

    // SOIL & FERTILIZER
    { id:11, name:'Organic Compost 5kg', price:950, coins:0, rating:4.5, reviews:67, badge:'Eco', cat:'soil', desc:'Premium organic compost from plant waste.', care:'Mix into top 6 inches of soil before planting.', stock:'in-stock', img:'https://images.pexels.com/photos/37382601/pexels-photo-37382601.jpeg' },
    { id:12, name:'Coco Peat Block', price:450, coins:0, rating:4.7, reviews:198, badge:'Essential', cat:'soil', desc:'Compressed coco coir, expands 5x when wet.', care:'Soak in water 30 min, mix with perlite for aeration.', stock:'in-stock', img:'https://images.pexels.com/photos/33894661/pexels-photo-33894661.jpeg' },
    { id:13, name:'NPK Fertilizer 1kg', price:520, coins:0, rating:4.3, reviews:45, badge:'Growth', cat:'soil', desc:'Balanced 10-10-10 NPK for all-purpose feeding.', care:'Apply 1 tbsp per plant monthly. Water after application.', stock:'in-stock', img:'https://images.pexels.com/photos/25974981/pexels-photo-25974981.jpeg' },
    { id:14, name:'Potting Mix Premium', price:780, coins:0, rating:4.6, reviews:134, badge:'Pro', cat:'soil', desc:'Ready-to-use mix with perlite, peat, and compost.', care:'Use directly for container planting. Re-pot annually.', stock:'in-stock', img:'https://images.pexels.com/photos/6913399/pexels-photo-6913399.jpeg' },
    { id:15, name:'Vermicompost 3kg', price:650, coins:0, rating:4.8, reviews:89, badge:'Organic', cat:'soil', desc:'Worm-cast compost, rich in micronutrients.', care:'Top-dress plants quarterly. Mix into seed-starting mix.', stock:'low-stock', img:'https://images.pexels.com/photos/3696170/pexels-photo-3696170.jpeg' },
    { id:26, name:'Organic Compost Bags', price:850, coins:0, rating:4.6, reviews:178, badge:'Eco', cat:'soil', desc:'10kg bag of 100% organic compost made from decomposed plant matter. Enriches soil structure and boosts microbial activity.', care:'Spread 2-inch layer on garden beds and mix into top 6 inches. Reapply every season for best results.', stock:'in-stock', img:'https://images.pexels.com/photos/4751990/pexels-photo-4751990.jpeg' },
    { id:27, name:'Natural Fertilizers', price:720, coins:0, rating:4.5, reviews:145, badge:'Natural', cat:'soil', desc:'Blend of bone meal, fish emulsion, and seaweed extract. Slow-release nutrition for all plant types.', care:'Apply 2 tablespoons per plant every 4 weeks during growing season. Water thoroughly after application.', stock:'in-stock', img:'https://images.pexels.com/photos/31673795/pexels-photo-31673795.jpeg' },
    { id:28, name:'Plant Nutrient Mixes', price:580, coins:0, rating:4.4, reviews:112, badge:'Boost', cat:'soil', desc:'Concentrated liquid nutrient mix with iron, magnesium, calcium, and trace elements for vibrant growth.', care:'Dilute 5ml per liter of water. Feed weekly during active growth. Reduce to monthly in winter.', stock:'in-stock', img:'https://images.pexels.com/photos/6913413/pexels-photo-6913413.jpeg' },
    { id:29, name:'Premium Garden Soil', price:1200, coins:1.2, rating:4.7, reviews:203, badge:'Premium', cat:'soil', desc:'Professional-grade garden soil blend with peat moss, perlite, vermiculite, and slow-release fertilizer.', care:'Use for raised beds and container gardens. No additional amendments needed for first 3 months.', stock:'in-stock', img:'https://images.pexels.com/photos/8543583/pexels-photo-8543583.jpeg' },
    { id:30, name:'Eco-Friendly Compost Products', price:680, coins:0, rating:4.5, reviews:96, badge:'Green', cat:'soil', desc:'Sustainably sourced compost pellets made from recycled food waste. Easy-to-apply granular format.', care:'Scatter pellets around plant base, 1 handful per plant. Water to activate. Safe for edible plants.', stock:'in-stock', img:'https://images.pexels.com/photos/31416063/pexels-photo-31416063.jpeg' },
    { id:31, name:'Pesticides (Organic Neem)', price:450, coins:0, rating:4.3, reviews:167, badge:'Shield', cat:'soil', desc:'Cold-pressed neem oil concentrate. Controls aphids, mites, whiteflies, and fungal diseases organically.', care:'Mix 5ml per liter of water with a drop of dish soap. Spray on leaves evening time. Repeat every 7-10 days.', stock:'in-stock', img:'https://images.pexels.com/photos/4894608/pexels-photo-4894608.jpeg' },

    // TOOLS
    { id:16, name:'Garden Tool Kit (5pc)', price:2800, coins:2.8, rating:4.7, reviews:134, badge:'Bundle', cat:'tools', desc:'Trowel, fork, pruner, cultivator, and weeder set.', care:'Clean after use, oil hinges monthly, store dry.', stock:'in-stock', img:'https://images.pexels.com/photos/9507250/pexels-photo-9507250.jpeg' },
    { id:17, name:'Watering Can Pro 5L', price:1200, coins:1.2, rating:4.6, reviews:78, badge:'Pro', cat:'tools', desc:'Long-spout galvanized can with detachable rose head.', care:'Empty after use to prevent algae. Store upside down.', stock:'in-stock', img:'https://images.pexels.com/photos/35630832/pexels-photo-35630832.jpeg' },
    { id:18, name:'Pruning Shears', price:850, coins:0, rating:4.5, reviews:92, badge:'Sharp', cat:'tools', desc:'Bypass pruner, cuts up to 20mm branches cleanly.', care:'Sharpen blade each season. Wipe with oil after use.', stock:'in-stock', img:'https://images.pexels.com/photos/18566999/pexels-photo-18566999.jpeg' },
    { id:19, name:'Garden Gloves (Pair)', price:350, coins:0, rating:4.4, reviews:210, badge:'Safety', cat:'tools', desc:'Thorn-proof nitrile-coated gardening gloves.', care:'Machine wash cold, air dry. Replace when torn.', stock:'in-stock', img:'https://images.pexels.com/photos/20784382/pexels-photo-20784382.jpeg' },
    { id:20, name:'Spray Bottle 1L', price:280, coins:0, rating:4.3, reviews:145, badge:'Essential', cat:'tools', desc:'Fine mist trigger sprayer for foliar feeding.', care:'Rinse between different solutions. Replace nozzle yearly.', stock:'in-stock', img:'https://images.pexels.com/photos/5324685/pexels-photo-5324685.jpeg' },

    // POTS
    { id:21, name:'Ceramic Planter Set', price:3200, oldPrice:4000, coins:3.2, rating:4.9, reviews:156, badge:'-20%', cat:'pots', desc:'Set of 3 hand-glazed ceramic pots with saucers.', care:'Drainage holes included. Wipe with damp cloth.', stock:'in-stock', img:'https://images.pexels.com/photos/33866725/pexels-photo-33866725.jpeg', discount:true },
    { id:22, name:'Terracotta Pot Large', price:750, coins:0, rating:4.5, reviews:92, badge:'Classic', cat:'pots', desc:'15-inch traditional terracotta pot, breathable clay.', care:'Soak before first use. Bring indoors in frost.', stock:'in-stock', img:'https://images.pexels.com/photos/29127270/pexels-photo-29127270.jpeg' },
    { id:23, name:'Hanging Macrame Pot', price:1100, coins:1.1, rating:4.7, reviews:87, badge:'Boho', cat:'pots', desc:'Hand-knotted cotton macrame hanger with plastic insert.', care:'Spot clean cord. Replace plastic insert as needed.', stock:'in-stock', img:'https://images.pexels.com/photos/30801782/pexels-photo-30801782.jpeg' },
    { id:24, name:'Self-Watering Planter', price:1800, coins:1.8, rating:4.8, reviews:65, badge:'Smart', cat:'pots', desc:'Built-in reservoir, waters plant for up to 2 weeks.', care:'Refill reservoir when indicator drops. Clean quarterly.', stock:'low-stock', img:'https://images.pexels.com/photos/31974085/pexels-photo-31974085.jpeg' },
    { id:25, name:'Plastic Grow Bags (10pc)', price:450, coins:0, rating:4.4, reviews:230, badge:'Value', cat:'pots', desc:'UV-resistant 10L grow bags with drainage holes.', care:'Reusable for 2-3 seasons. Wash between uses.', stock:'in-stock', img:'https://images.pexels.com/photos/15828995/pexels-photo-15828995.jpeg' },

    // ACCESSORIES — Miniature Garden Toys
    { id:32, name:'Mini Fairy House', price:650, coins:0, rating:4.7, reviews:134, badge:'Trending', cat:'accessories', sub:'miniature', desc:'Hand-painted resin fairy cottage with LED window lights. Perfect for miniature garden scenes.', care:'Wipe with damp cloth. Keep away from direct rain. Battery-powered LED lasts 6 months.', stock:'in-stock', img:'https://images.pexels.com/photos/2640604/pexels-photo-2640604.jpeg' },
    { id:33, name:'Tiny Garden Bench Set', price:380, coins:0, rating:4.5, reviews:89, badge:'New', cat:'accessories', sub:'miniature', desc:'Set of 2 miniature wooden benches with rustic finish for fairy garden displays.', care:'Seal with clear coat for outdoor use. Store indoors during heavy rain.', stock:'in-stock', img:'https://images.pexels.com/photos/36052139/pexels-photo-36052139.jpeg' },
    { id:34, name:'Mini Animal Figures (6pc)', price:520, coins:0, rating:4.6, reviews:198, badge:'Bestseller', cat:'accessories', sub:'miniature', desc:'Set of 6 adorable resin animals — bunny, deer, owl, hedgehog, squirrel, and frog.', care:'Frost-resistant resin. Rinse with water to clean. UV-stable colors.', stock:'in-stock', img:'https://images.pexels.com/photos/2573946/pexels-photo-2573946.jpeg' },
    { id:35, name:'Mini Mushroom Stakes (8pc)', price:290, coins:0, rating:4.4, reviews:156, badge:'Fun', cat:'accessories', sub:'miniature', desc:'Colorful ceramic mushroom stakes in red, yellow, and blue. Add whimsy to any garden.', care:'Push into soft soil gently. Bring indoors in frost season.', stock:'in-stock', img:'https://images.pexels.com/photos/36879820/pexels-photo-36879820.jpeg' },
    { id:36, name:'Mini Garden Bridge', price:480, coins:0, rating:4.5, reviews:67, badge:'Charming', cat:'accessories', sub:'miniature', desc:'Wooden arch bridge for miniature landscapes and fairy gardens. 15cm length.', care:'Apply wood sealant annually. Best for sheltered garden spots.', stock:'in-stock', img:'https://images.pexels.com/photos/19439364/pexels-photo-19439364.jpeg' },
    { id:37, name:'Mini Water Fountain', price:1800, coins:1.8, rating:4.8, reviews:45, badge:'Premium', cat:'accessories', sub:'miniature', desc:'Solar-powered miniature fountain with cascading water feature for zen gardens.', care:'Clean pump filter monthly. Place in direct sunlight for best performance.', stock:'low-stock', img:'https://images.pexels.com/photos/28827607/pexels-photo-28827607.jpeg' },

    // ACCESSORIES — Gardening Accessories
    { id:38, name:'Garden Apron (Canvas)', price:950, coins:0, rating:4.6, reviews:112, badge:'Durable', cat:'accessories', sub:'gardening-acc', desc:'Heavy-duty waxed canvas garden apron with 6 tool pockets and adjustable straps.', care:'Machine wash cold. Air dry. Reapply wax coating annually.', stock:'in-stock', img:'https://images.pexels.com/photos/6627200/pexels-photo-6627200.jpeg' },
    { id:39, name:'Plant Labels (50pc)', price:250, coins:0, rating:4.3, reviews:234, badge:'Essential', cat:'accessories', sub:'gardening-acc', desc:'Bamboo T-stake plant markers with waterproof chalk marker included.', care:'Write with chalk marker. Wipe clean to reuse. Biodegradable bamboo.', stock:'in-stock', img:'https://images.pexels.com/photos/6231738/pexels-photo-6231738.jpeg' },
    { id:40, name:'Tool Organizer Wall Mount', price:1200, coins:1.2, rating:4.7, reviews:78, badge:'Smart', cat:'accessories', sub:'gardening-acc', desc:'Wall-mounted wooden rack holding up to 10 garden tools with hooks and shelf.', care:'Mount on studs. Oil wood once a year. Indoor or covered area only.', stock:'in-stock', img:'https://images.pexels.com/photos/27152192/pexels-photo-27152192.jpeg' },
    { id:41, name:'Kneeling Pad (Memory Foam)', price:680, coins:0, rating:4.5, reviews:145, badge:'Comfort', cat:'accessories', sub:'gardening-acc', desc:'Thick memory foam garden kneeler with waterproof cover and carry handle.', care:'Wipe clean with damp cloth. Store flat. Machine wash cover.', stock:'in-stock', img:'https://images.pexels.com/photos/7658773/pexels-photo-7658773.jpeg' },

    // ACCESSORIES — Decorative Pebbles
    { id:42, name:'White Pebbles 2kg', price:350, coins:0, rating:4.6, reviews:267, badge:'Popular', cat:'accessories', sub:'pebbles', desc:'Polished white river pebbles, 2-3cm size. Perfect for pot topping and zen gardens.', care:'Rinse before use. Arrange on top of soil to reduce weed growth.', stock:'in-stock', img:'https://images.pexels.com/photos/7794486/pexels-photo-7794486.jpeg' },
    { id:43, name:'Black Stone Pebbles 2kg', price:380, coins:0, rating:4.5, reviews:189, badge:'Elegant', cat:'accessories', sub:'pebbles', desc:'Polished black basalt stones for modern minimalist garden accents.', care:'Low maintenance. Rinse occasionally. Works indoor and outdoor.', stock:'in-stock', img:'https://images.pexels.com/photos/9181878/pexels-photo-9181878.jpeg' },
    { id:44, name:'Colored Decorative Stones', price:420, coins:0, rating:4.4, reviews:134, badge:'Vibrant', cat:'accessories', sub:'pebbles', desc:'Mix of turquoise, coral, and gold tumbled glass stones for artistic displays.', care:'Arrange in trays or on soil surface. Safe for all plant types.', stock:'in-stock', img:'https://images.pexels.com/photos/34074072/pexels-photo-34074072.jpeg' },
    { id:45, name:'Glow-in-Dark Pebbles (50pc)', price:580, coins:0, rating:4.7, reviews:312, badge:'Magic', cat:'accessories', sub:'pebbles', desc:'Photoluminescent resin pebbles that glow green/blue at night. Solar-charged.', care:'Expose to sunlight 2-3 hours for full charge. Glows 6-8 hours.', stock:'in-stock', img:'https://images.pexels.com/photos/10634884/pexels-photo-10634884.jpeg' },
    { id:46, name:'River Stones Natural 3kg', price:300, coins:0, rating:4.3, reviews:98, badge:'Natural', cat:'accessories', sub:'pebbles', desc:'Unpolished natural river stones in mixed earth tones for rustic garden beds.', care:'Wash before use. Layer 1-2 inches deep around plants for mulching.', stock:'in-stock', img:'https://images.pexels.com/photos/34430632/pexels-photo-34430632.jpeg' },

    // ACCESSORIES — Hanging Pots Decoration
    { id:47, name:'Macrame Hanger Set (3pc)', price:1400, coins:1.4, rating:4.8, reviews:167, badge:'Boho', cat:'accessories', sub:'hanging-deco', desc:'Set of 3 hand-knotted cotton macrame plant hangers in different lengths.', care:'Hand wash in cold water. Reshape while damp. Air dry flat.', stock:'in-stock', img:'https://images.pexels.com/photos/36564995/pexels-photo-36564995.jpeg' },
    { id:48, name:'Hanging Basket Set (2pc)', price:1100, coins:1.1, rating:4.6, reviews:89, badge:'Classic', cat:'accessories', sub:'hanging-deco', desc:'Coconut coir-lined wire baskets with chains. 12-inch diameter each.', care:'Water thoroughly — coir retains moisture. Re-line annually.', stock:'in-stock', img:'https://images.pexels.com/photos/12420401/pexels-photo-12420401.jpeg' },
    { id:49, name:'LED Hanging Planter', price:2200, coins:2.2, rating:4.9, reviews:56, badge:'Premium', cat:'accessories', sub:'hanging-deco', desc:'Self-watering hanging planter with built-in warm LED grow light ring.', care:'Charge via USB-C. LED runs 8h on full charge. Refill water weekly.', stock:'low-stock', img:'https://images.pexels.com/photos/34839532/pexels-photo-34839532.jpeg' },
    { id:50, name:'Wall Hanging Pot Frame', price:1600, coins:1.6, rating:4.7, reviews:78, badge:'Modern', cat:'accessories', sub:'hanging-deco', desc:'Metal geometric wall frame holding 4 mini terracotta pots. Hexagon design.', care:'Mount on wall studs. Hand-water pots individually. Wipe frame clean.', stock:'in-stock', img:'https://images.pexels.com/photos/5092768/pexels-photo-5092768.jpeg' },
    { id:51, name:'Wooden Hanging Shelf', price:1350, coins:1.3, rating:4.6, reviews:102, badge:'Rustic', cat:'accessories', sub:'hanging-deco', desc:'3-tier wooden rope shelf for displaying small plants. Holds 6 pots.', care:'Mount with ceiling hooks (included). Max 3kg per tier. Keep dry.', stock:'in-stock', img:'https://images.pexels.com/photos/10778101/pexels-photo-10778101.jpeg' },
    { id:52, name:'Decorative Rope Holders (4pc)', price:750, coins:0, rating:4.4, reviews:134, badge:'Versatile', cat:'accessories', sub:'hanging-deco', desc:'Set of 4 jute rope pot holders in natural and dyed colors. Fits 4-6 inch pots.', care:'Spot clean with damp cloth. Avoid prolonged moisture exposure.', stock:'in-stock', img:'https://images.pexels.com/photos/5977681/pexels-photo-5977681.jpeg' },

// BOOKS — Beginner Guides
    { id:53, name:'Raised-Bed Gardening for Beginners', price:1150, coins:1.15, rating:4.6, reviews:145, badge:'Beginner', cat:'books', sub:'beginner', desc:'Your Guide to Growing Sustainability and Self-Sufficiency. Learn how to build, fill, and plant raised beds for maximum yield in minimal space.', care:'Keep away from direct sunlight. Paperback with lay-flat binding for garden reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/8155-cMLVEL._AC_UL320_.jpg' },
    { id:54, name:'Plantopedia: The Definitive Guide to Houseplants', price:1850, coins:1.85, rating:4.9, reviews:220, badge:'Essential', cat:'books', sub:'beginner', desc:'The Definitive Guide to Houseplants. Complete care and cultivation guide for over 150 houseplants with stunning photography and troubleshooting tips.', care:'Store in a cool, dry place. Hardcover with dust jacket for lasting beauty.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/81Eqn-XYz0L._AC_UL320_.jpg' },
    { id:55, name:'The Compact Garden: A Beginner\'s Guide', price:1100, coins:1.1, rating:4.5, reviews:125, badge:'Beginner', cat:'books', sub:'beginner', desc:'A Beginner\'s Guide to Growing Vegetables in Small Spaces. Learn how to maximize your harvest in containers, raised beds, and small plots with intensive gardening techniques.', care:'Keep away from direct sunlight. Paperback with lay-flat binding for garden use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91dfdgifPHL._AC_UL320_.jpg' },
    { id:56, name:'Trees, Leaves, Flowers & Seeds: A Visual Plant Encyclopedia for Kids', price:850, coins:0, rating:4.8, reviews:180, badge:'Kids', cat:'books', sub:'kids', desc:'A Visual Plant Encyclopedia for Kids (DK Our World in Pictures). Stunning visual guide to the plant kingdom with incredible facts and breathtaking photography for young explorers.', care:'Keep away from moisture. Hardcover with durable binding for classroom use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/9110MINh-3L._AC_UL320_.jpg' },

    // BOOKS — Advanced & Specialty
    { id:57, name:'Martha Stewart\'s Gardening Handbook', price:1750, coins:1.75, rating:4.9, reviews:210, badge:'Bestseller', cat:'books', sub:'advanced', desc:'The Essential Guide to Designing, Planting, and Growing. Martha Stewart shares her lifetime of gardening wisdom with expert tips and beautiful photography.', care:'Keep away from direct sunlight. Hardcover with dust jacket for lasting beauty.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91HnUwFuF-L._AC_UL480_FMwebp_QL65_.jpg' },
    { id:58, name:'The Old Farmer\'s Almanac Vegetable Gardener\'s Handbook', price:1350, coins:1.35, rating:4.7, reviews:185, badge:'Popular', cat:'books', sub:'advanced', desc:'Essential Step-by-Step Advice for Growing Vegetables and Achieving Success. Time-tested techniques from America\'s oldest continuously published periodical.', care:'Store in a dry place. Paperback with lay-flat binding for garden use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91t6WKCnNBL._AC_UL320_.jpg' },
    { id:59, name:'The Complete Gardener\'s Guide', price:1500, coins:1.5, rating:4.6, reviews:165, badge:'Comprehensive', cat:'books', sub:'advanced', desc:'The One-Stop Guide to Plan, Sow, Plant, and Grow Your Garden. All-in-one reference for gardeners of all skill levels with detailed plant profiles and care instructions.', care:'Keep away from moisture. Hardcover with durable binding for outdoor use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/81SvKrVi4QL._AC_UL320_.jpg' },
    { id:60, name:'The Complete Gardener', price:1650, coins:1.65, rating:4.8, reviews:195, badge:'Essential', cat:'books', sub:'advanced', desc:'A Practical, Imaginative Guide to Every Aspect of Gardening. Monty Don\'s complete guide to creating and maintaining a beautiful, productive garden year-round.', care:'Store in a cool, dry place. Hardcover with ribbon bookmark for easy reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91KvgREU3WL._AC_UL320_.jpg' },
    { id:61, name:'Floret Farm\'s Cut Flower Garden', price:1400, coins:1.4, rating:4.8, reviews:175, badge:'Premium', cat:'books', sub:'advanced', desc:'Grow, Harvest, and Arrange Stunning Seasonal Blooms. Erin Benzakein\'s guide to growing gorgeous cut flowers for arrangements and bouquets all season long.', care:'Keep away from moisture. Hardcover with lay-flat binding for garden use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/917LeBVIGKL._AC_UL320_.jpg' },
    { id:62, name:'The Old Farmer\'s Almanac Flower Gardener\'s Handbook', price:1300, coins:1.3, rating:4.7, reviews:160, badge:'Popular', cat:'books', sub:'advanced', desc:'Your Trusted Guide to Growing Stunning Blooms―From Planting to Cutting. Expert advice for growing beautiful flowers for cutting and enjoying in bouquets and arrangements.', care:'Store in a dry place. Paperback with lay-flat binding for garden use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91rqVDFdRAL._AC_UL320_.jpg' },
    { id:63, name:'Mini Farming: Self-Sufficiency on 1/4 Acre', price:1200, coins:1.2, rating:4.6, reviews:155, badge:'Practical', cat:'books', sub:'advanced', desc:'Self-Sufficiency on 1/4 Acre. Brett Markham\'s guide to producing 85 percent of an average family\'s food on just a quarter acre—and earning $10,000 in cash annually.', care:'Keep away from moisture. Paperback with durable binding for frequent use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/81b4OTarR2L._AC_UL320_.jpg' },
    { id:64, name:'Carrots Love Tomatoes: Secrets of Companion Planting', price:1050, coins:1.05, rating:4.7, reviews:140, badge:'Popular', cat:'books', sub:'advanced', desc:'Secrets of Companion Planting for Successful Gardening. The classic guide to planting vegetables and flowers together for maximum growth, health, and yield.', care:'Store in a cool, dry place. Paperback with lay-flat binding for garden reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91ZYxGm581L._AC_UL320_.jpg' },
    { id:65, name:'The Self-Sufficient Backyard', price:1300, coins:1.3, rating:4.7, reviews:150, badge:'Popular', cat:'books', sub:'advanced', desc:'Guide to growing food, raising animals, and living off-grid in your backyard. Practical steps toward self-sufficiency and sustainable living on any size property.', care:'Store in a cool, dry place. Paperback with durable binding for frequent reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/81OwBZmT0GL._AC_UL320_.jpg' },
    { id:66, name:'How Flowers Made Our World', price:1400, coins:1.4, rating:4.6, reviews:110, badge:'Educational', cat:'books', sub:'advanced', desc:'The Story of Nature\'s Revolutionaries. Discover how flowers shaped ecosystems, drove evolution, and transformed landscapes across millions of years.', care:'Keep away from moisture. Hardcover with dust jacket for lasting beauty.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91sz3NKSMRL._AC_UL320_.jpg' },
    { id:67, name:'The Regenerative Gardener\'s Handbook', price:1550, coins:1.55, rating:4.8, reviews:105, badge:'Innovative', cat:'books', sub:'advanced', desc:'Essential Techniques for Growing a Garden That Leaves the Land Healthier Than You Found It. Learn regenerative practices that rebuild soil, increase biodiversity, and capture carbon.', care:'Store in a dry place. Paperback with lay-flat binding for garden use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91DwLWuQrWL._SY385_.jpg' },
    { id:68, name:'Peonies: Beautiful Varieties for Home & Garden', price:1250, coins:1.25, rating:4.7, reviews:95, badge:'Specialty', cat:'books', sub:'advanced', desc:'Beautiful Varieties for Home & Garden (Flowers). Comprehensive guide to growing and caring for peonies with stunning variety identification and bloom timing charts.', care:'Keep away from direct sunlight. Hardcover with dust jacket for lasting beauty.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/91tHan4YyBL._AC_UL320_.jpg' },
    { id:69, name:'Floriography: An Illustrated Guide to the Victorian Language of Flowers', price:950, coins:0, rating:4.6, reviews:85, badge:'Unique', cat:'books', sub:'advanced', desc:'An Illustrated Guide to the Victorian Language of Flowers (Volume 1) (Hidden Languages). Learn the secret meanings behind flowers and how to send coded messages through floral arrangements.', care:'Store in a cool, dry place. Paperback with lay-flat binding for frequent reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/518zE6-LRZL._SY445_SX342_FMwebp_.jpg' },

    // BOOKS — Recipe & Lifestyle
    { id:70, name:'Rosemary Gladstar\'s Medicinal Herbs: A Beginner\'s Guide', price:1250, coins:1.25, rating:4.8, reviews:95, badge:'Wellness', cat:'books', sub:'recipes', desc:'33 Healing Herbs to Know, Grow, and Use. Comprehensive guide to growing and using medicinal herbs for natural healing.', care:'Store in a cool, dry place. Paperback with lay-flat binding for easy reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/913HSDGnGQL._AC_UL320_.jpg' },
    { id:71, name:'From Seed to Table: A Comprehensive Guide', price:1450, coins:1.45, rating:4.7, reviews:88, badge:'Foodie', cat:'books', sub:'recipes', desc:'Complete guide to gardening, preserving, and cooking for sustainable living. From planting seeds to harvesting and preserving your bounty.', care:'Keep away from moisture. Hardcover with durable binding for kitchen use.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/81PiKpz+j6L._AC_UL320_.jpg' },
    { id:72, name:'1,001 Gardening Tips & Tricks', price:950, coins:0, rating:4.5, reviews:135, badge:'Popular', cat:'books', sub:'beginner', desc:'Timeless Advice for Growing Vegetables, Flowers, Shrubs, and More. A treasure trove of gardening wisdom passed down through generations with practical, tried-and-true advice.', care:'Keep away from direct sunlight. Paperback with lay-flat binding for garden reference.', stock:'in-stock', img:'https://m.media-amazon.com/images/I/81VczYU4yxL._AC_UL320_.jpg' }
  ];

  // ============================================
  // CATEGORY HERO DATA
  // ============================================
  var catMeta = {
    all:        { tag:'<i class="fas fa-store"></i> Shop', title:'Premium Plant Shop', desc:'Discover the finest plants, seeds, fertilizers & equipment for your garden.' },
    fruits:     { tag:'<i class="fas fa-apple-alt"></i> Fruits', title:'Fruit Plants & Seeds', desc:'Grow your own organic fruits at home — mangoes, lemons, strawberries and more.' },
    vegetables: { tag:'<i class="fas fa-carrot"></i> Vegetables', title:'Vegetable Seeds & Seedlings', desc:'Fresh organic vegetables from your garden — tomatoes, spinach, carrots and more.' },
    soil:       { tag:'<i class="fas fa-mountain"></i> Soil & Fertilizer', title:'Soil, Compost & Fertilizers', desc:'Premium growing media, organic compost, and plant nutrition for healthy growth.' },
    tools:      { tag:'<i class="fas fa-tools"></i> Tools', title:'Gardening Tools & Equipment', desc:'Professional-grade tools for planting, pruning, watering, and garden maintenance.' },
    pots:       { tag:'<i class="fas fa-seedling"></i> Pots', title:'Pots, Planters & Containers', desc:'Ceramic, terracotta, hanging, and self-watering planters for every space.' },
    accessories:{ tag:'<i class="fas fa-gem"></i> Accessories', title:'Garden Accessories & Decor', desc:'Miniature toys, decorative pebbles, hanging decor, and gardening essentials to beautify your space.' },
    books:      { tag:'<i class="fas fa-book"></i> Books', title:'Gardening Books & Guides', desc:'From beginner guides to botanical art — learn, plan, and grow with our curated book collection.' }
  };

  var currentCat = 'all';
  var productsPerPage = 12;
  var visibleCount = productsPerPage;

  // ============================================
  // INIT — read URL params
  // ============================================
  var urlParams = new URLSearchParams(window.location.search);
  var urlCat = urlParams.get('category');
  if (urlCat && catMeta[urlCat]) {
    currentCat = urlCat;
    $('.scn-tab').removeClass('active');
    $('.scn-tab[data-cat="' + urlCat + '"]').addClass('active');
  }
  updateHero(currentCat);
  renderProducts();

  // ============================================
  // HERO UPDATE
  // ============================================
  function updateHero(cat) {
    var m = catMeta[cat] || catMeta.all;
    $('#heroTag').html(m.tag);
    $('#heroTitle').text(m.title);
    $('#heroDesc').text(m.desc);
  }

  // ============================================
  // RENDER PRODUCTS
  // ============================================
  function getFiltered() {
    var search = $('#shopSearch').val().toLowerCase().trim();
    var priceRange = $('#priceFilter').val();
    var sort = $('#sortBy').val();

    var filtered = allProducts.filter(function (p) {
      var matchCat = currentCat === 'all' || p.cat === currentCat;
      var matchSearch = !search || p.name.toLowerCase().indexOf(search) !== -1 || p.desc.toLowerCase().indexOf(search) !== -1;
      var matchPrice = true;
      if (priceRange !== 'all') {
        if (priceRange === '3000+') matchPrice = p.price >= 3000;
        else { var r = priceRange.split('-'); matchPrice = p.price >= parseInt(r[0]) && p.price <= parseInt(r[1]); }
      }
      return matchCat && matchSearch && matchPrice;
    });

    if (sort === 'price-low') filtered.sort(function (a, b) { return a.price - b.price; });
    else if (sort === 'price-high') filtered.sort(function (a, b) { return b.price - a.price; });
    else if (sort === 'popular') filtered.sort(function (a, b) { return b.reviews - a.reviews; });
    return filtered;
  }

  function renderProducts() {
    var filtered = getFiltered();
    var $grid = $('#shopProducts');
    $grid.empty();
    $('#productCount').text(filtered.length + ' product' + (filtered.length !== 1 ? 's' : ''));

    if (filtered.length === 0) {
      $grid.html('<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-light);"><i class="fas fa-search" style="font-size:2rem;margin-bottom:16px;display:block;color:var(--soft);"></i><h3>No products found</h3><p>Try adjusting your filters or search.</p></div>');
      $('#loadMoreWrap').hide();
      return;
    }

    var toShow = filtered.slice(0, visibleCount);
    $.each(toShow, function (i, p) {
      var stars = ''; for (var s = 0; s < 5; s++) { if (s < Math.floor(p.rating)) stars += '<i class="fas fa-star"></i>'; else if (s < p.rating) stars += '<i class="fas fa-star-half-alt"></i>'; else stars += '<i class="far fa-star"></i>'; }
      var oldHtml = p.oldPrice ? '<span class="product-old-price">PKR ' + p.oldPrice.toLocaleString() + '</span>' : '';
      var coinsHtml = p.coins > 0 ? '<span class="product-coins"><i class="fas fa-coins"></i> ' + p.coins + '</span>' : '<span class="product-coins no-coins"><i class="fas fa-ban"></i> No coins</span>';
      var badgeClass = p.discount ? 'product-badge discount' : 'product-badge';
      var stockClass = p.stock === 'low-stock' ? 'product-stock low-stock' : 'product-stock in-stock';
      var stockText = p.stock === 'low-stock' ? 'Low Stock' : 'In Stock';
      var isWished = window.isInWishlist ? window.isInWishlist(p.name) : false;

      var card = '<div class="product-card fade-in" data-id="' + p.id + '">' +
        '<div class="product-img">' +
          '<img src="' + p.img + '" alt="' + p.name + '">' +
          '<div class="product-wishlist' + (isWished ? ' active' : '') + '"><i class="' + (isWished ? 'fas' : 'far') + ' fa-heart"></i></div>' +
          '<div class="' + badgeClass + '">' + p.badge + '</div>' +
          '<div class="' + stockClass + '">' + stockText + '</div>' +
        '</div>' +
        '<div class="product-info">' +
          '<h4>' + p.name + '</h4>' +
          '<p class="product-desc">' + p.desc + '</p>' +
          '<div class="product-rating">' + stars + '<span>(' + p.reviews + ')</span></div>' +
          '<div class="product-price-row"><div>' + '<span class="product-price">PKR ' + p.price.toLocaleString() + '</span>' + oldHtml + '</div>' + coinsHtml + '</div>' +
          '<div class="product-actions">' +
            '<button class="product-add-btn" data-product=\'' + JSON.stringify({name:p.name,price:p.price,coins:p.coins,img:p.img,category:p.cat}).replace(/'/g,"\\'") + '\'><i class="fas fa-cart-plus"></i> Add to Cart</button>' +
            '<button class="product-view-btn" data-id="' + p.id + '" title="View Details"><i class="fas fa-eye"></i></button>' +
          '</div>' +
        '</div></div>';
      $grid.append(card);
    });

    // Show/hide load more
    if (filtered.length > visibleCount) { $('#loadMoreWrap').show(); } else { $('#loadMoreWrap').hide(); }

    // Animate
    setTimeout(function () { $grid.find('.product-card.fade-in').each(function (i) { var el = $(this); setTimeout(function () { el.addClass('visible'); }, i * 60); }); }, 50);

    // Save recently viewed category
    saveRecentCategory(currentCat);
    updateRecentBtn();
  }

  // ============================================
  // EVENTS
  // ============================================

  // Category tabs
  $(document).on('click', '.scn-tab', function () {
    $('.scn-tab').removeClass('active');
    $(this).addClass('active');
    currentCat = $(this).data('cat');
    visibleCount = productsPerPage;
    updateHero(currentCat);
    renderProducts();
    // Update URL without reload
    var url = currentCat === 'all' ? 'shop.html' : 'shop.html?category=' + currentCat;
    window.history.replaceState({}, '', url);
  });

  // Filters
  $('#shopSearch').on('input', function () { visibleCount = productsPerPage; renderProducts(); });
  $('#priceFilter, #sortBy').on('change', function () { visibleCount = productsPerPage; renderProducts(); });

  // Load more
  $(document).on('click', '#loadMore', function () { visibleCount += productsPerPage; renderProducts(); });

  // Add to cart
  $(document).on('click', '.product-add-btn', function () {
    var product = JSON.parse($(this).attr('data-product'));
    window.addToCart(product);
  });

  // Wishlist
  $(document).on('click', '.product-wishlist', function (e) {
    e.preventDefault(); e.stopPropagation();
    var $card = $(this).closest('.product-card');
    var id = parseInt($card.data('id'));
    var product = allProducts.filter(function (p) { return p.id === id; })[0];
    if (!product) return;
    var added = window.toggleWishlist({ name: product.name, price: product.price, coins: product.coins, img: product.img, category: product.cat });
    var icon = $(this).find('i');
    if (added) { $(this).addClass('active'); icon.removeClass('far').addClass('fas'); showToast('Added to wishlist! \u2764\uFE0F'); }
    else { $(this).removeClass('active'); icon.removeClass('fas').addClass('far'); showToast('Removed from wishlist'); }
  });

  // ============================================
  // PRODUCT DETAIL MODAL
  // ============================================
  $(document).on('click', '.product-view-btn', function () {
    var id = parseInt($(this).data('id'));
    var p = allProducts.filter(function (x) { return x.id === id; })[0];
    if (!p) return;

    var stars = ''; for (var s = 0; s < 5; s++) { if (s < Math.floor(p.rating)) stars += '<i class="fas fa-star"></i>'; else if (s < p.rating) stars += '<i class="fas fa-star-half-alt"></i>'; else stars += '<i class="far fa-star"></i>'; }
    var oldHtml = p.oldPrice ? '<span class="pd-old">PKR ' + p.oldPrice.toLocaleString() + '</span>' : '';

    // Related products (same category, different id)
    var related = allProducts.filter(function (r) { return r.cat === p.cat && r.id !== p.id; }).slice(0, 3);
    var relatedHtml = '';
    if (related.length) {
      relatedHtml = '<div class="pd-section"><h4><i class="fas fa-th-large"></i> Related Products</h4><div style="display:flex;gap:10px;overflow-x:auto;">';
      $.each(related, function (_, r) {
        relatedHtml += '<div style="min-width:120px;text-align:center;cursor:pointer;" class="pd-related-item" data-id="' + r.id + '"><img src="' + r.img + '" style="width:100%;height:80px;object-fit:cover;border-radius:8px;margin-bottom:4px;"><div style="font-size:0.75rem;font-weight:600;">' + r.name + '</div><div style="font-size:0.72rem;color:var(--primary);">PKR ' + r.price.toLocaleString() + '</div></div>';
      });
      relatedHtml += '</div></div>';
    }

    var html = '<div class="pd-image"><img src="' + p.img + '" alt="' + p.name + '"></div>' +
      '<div class="pd-info">' +
        '<span class="pd-badge">' + p.cat + '</span>' +
        '<h2>' + p.name + '</h2>' +
        '<p class="pd-category"><i class="fas fa-tag"></i> ' + p.cat.charAt(0).toUpperCase() + p.cat.slice(1) + ' &bull; ' + p.badge + '</p>' +
        '<div class="pd-price-row"><span class="pd-price">PKR ' + p.price.toLocaleString() + '</span>' + oldHtml + '</div>' +
        '<div class="pd-rating">' + stars + '<span>(' + p.reviews + ' reviews)</span></div>' +
        '<div class="pd-section"><h4><i class="fas fa-info-circle"></i> Description</h4><p>' + p.desc + '</p></div>' +
        '<div class="pd-section"><h4><i class="fas fa-leaf"></i> Care Instructions</h4><p>' + p.care + '</p></div>' +
        relatedHtml +
        '<div class="pd-actions">' +
          '<button class="btn btn-primary pd-cart-btn" data-product=\'' + JSON.stringify({name:p.name,price:p.price,coins:p.coins,img:p.img,category:p.cat}).replace(/'/g,"\\'") + '\'><i class="fas fa-cart-plus"></i> Add to Cart</button>' +
          '<button class="btn btn-secondary pd-wish-btn" data-name="' + p.name + '"><i class="fas fa-heart"></i> Wishlist</button>' +
        '</div>' +
      '</div>';

    $('#pdContent').html(html);
    $('#productModal').addClass('show');
    $('body').css('overflow', 'hidden');

    // Save to recently viewed
    saveRecentlyViewed(p);
  });

  $(document).on('click', '#closeProductModal', function () { $('#productModal').removeClass('show'); $('body').css('overflow', ''); });
  $(document).on('click', '#productModal', function (e) { if ($(e.target).attr('id') === 'productModal') { $('#closeProductModal').trigger('click'); } });

  // Related item click inside modal
  $(document).on('click', '.pd-related-item', function () { var id = $(this).data('id'); $('#closeProductModal').trigger('click'); setTimeout(function () { $('.product-view-btn[data-id="' + id + '"]').trigger('click'); }, 350); });

  // Modal add to cart / wishlist
  $(document).on('click', '.pd-cart-btn', function () { window.addToCart(JSON.parse($(this).attr('data-product'))); });
  $(document).on('click', '.pd-wish-btn', function () {
    var name = $(this).data('name');
    var p = allProducts.filter(function (x) { return x.name === name; })[0];
    if (p) { var added = window.toggleWishlist({name:p.name,price:p.price,coins:p.coins,img:p.img,category:p.cat}); showToast(added ? 'Added to wishlist! \u2764\uFE0F' : 'Removed from wishlist'); }
  });

  // ============================================
  // RECENTLY VIEWED
  // ============================================
  function saveRecentlyViewed(product) {
    var recent = JSON.parse(localStorage.getItem('plantora-recent-products') || '[]');
    recent = recent.filter(function (r) { return r.id !== product.id; });
    recent.unshift({ id: product.id, name: product.name, price: product.price, img: product.img, cat: product.cat });
    if (recent.length > 8) recent = recent.slice(0, 8);
    localStorage.setItem('plantora-recent-products', JSON.stringify(recent));
    updateRecentBtn();
  }

  function saveRecentCategory(cat) {
    if (cat === 'all') return;
    var rc = JSON.parse(localStorage.getItem('plantora-recent-cats') || '[]');
    rc = rc.filter(function (c) { return c !== cat; });
    rc.unshift(cat);
    if (rc.length > 5) rc = rc.slice(0, 5);
    localStorage.setItem('plantora-recent-cats', JSON.stringify(rc));
  }

  function updateRecentBtn() {
    var recent = JSON.parse(localStorage.getItem('plantora-recent-products') || '[]');
    if (recent.length > 0) { $('#recentlyViewedBtn').show(); } else { $('#recentlyViewedBtn').hide(); }
  }

  $(document).on('click', '#recentlyViewedBtn', function () {
    var recent = JSON.parse(localStorage.getItem('plantora-recent-products') || '[]');
    if (!recent.length) return;
    showToast('Showing ' + recent.length + ' recently viewed items');
    // Filter to only recently viewed
    var ids = recent.map(function (r) { return r.id; });
    var $grid = $('#shopProducts');
    $grid.empty();
    $.each(recent, function (_, r) {
      var p = allProducts.filter(function (x) { return x.id === r.id; })[0];
      if (!p) return;
      var card = '<div class="product-card fade-in visible" data-id="' + p.id + '"><div class="product-img"><img src="' + p.img + '" alt="' + p.name + '"><div class="product-badge">' + p.badge + '</div></div><div class="product-info"><h4>' + p.name + '</h4><p class="product-desc">' + p.desc + '</p><div class="product-price-row"><span class="product-price">PKR ' + p.price.toLocaleString() + '</span></div><div class="product-actions"><button class="product-add-btn" data-product=\'' + JSON.stringify({name:p.name,price:p.price,coins:p.coins,img:p.img,category:p.cat}).replace(/'/g,"\\'") + '\'><i class="fas fa-cart-plus"></i> Add</button><button class="product-view-btn" data-id="' + p.id + '"><i class="fas fa-eye"></i></button></div></div></div>';
      $grid.append(card);
    });
    $('#productCount').text(recent.length + ' recently viewed');
    $('#loadMoreWrap').hide();
  });

  updateRecentBtn();

  // ============================================
  // TIPS SYSTEM (same data as before)
  // ============================================
  var tipsData = {
    fruits: { title:'Fruit Growing Tips', icon:'fa-apple-alt', tips:[
      {icon:'fa-tint',title:'Watering Schedule',desc:'Water fruit trees deeply once a week. Young trees need 2-3 times per week in summer.'},
      {icon:'fa-sun',title:'Sunlight Needs',desc:'Most fruit trees need 6-8 hours of direct sunlight daily.'},
      {icon:'fa-calendar-alt',title:'Seasonal Planting',desc:'Plant deciduous fruits in late winter. Tropical fruits in spring.'},
      {icon:'fa-bug',title:'Pest Protection',desc:'Use neem oil spray weekly. Set up bird nets for berries.'},
      {icon:'fa-leaf',title:'Pruning Tips',desc:'Prune fruit trees in late winter before new growth.'}
    ], video:{id:'eEhVE9B4i6w',title:'Fruit Growing Guide',desc:'Learn how to grow fruits at home.'} },
    vegetables: { title:'Vegetable Gardening Tips', icon:'fa-carrot', tips:[
      {icon:'fa-seedling',title:'Planting Methods',desc:'Start seeds indoors 6-8 weeks before last frost.'},
      {icon:'fa-leaf',title:'Organic Care',desc:'Use compost tea as natural fertilizer. Companion plant basil with tomatoes.'},
      {icon:'fa-clock',title:'Harvest Timing',desc:'Pick tomatoes when fully colored. Harvest leafy greens in morning.'},
      {icon:'fa-mountain',title:'Soil Preparation',desc:'Amend soil with compost before each season. Test pH 6.0-7.0.'},
      {icon:'fa-ruler-combined',title:'Spacing Guide',desc:'Tomatoes: 24 inches. Lettuce: 6 inches. Peppers: 18 inches.'}
    ], video:{id:'YvATvG5MVTQ',title:'Beginner Vegetable Garden',desc:'Start your first vegetable garden.'} },
    soil: { title:'Soil & Fertilizer Tips', icon:'fa-mountain', tips:[
      {icon:'fa-flask',title:'Fertilizer Usage',desc:'Apply balanced NPK monthly during growing season.'},
      {icon:'fa-recycle',title:'Organic Compost',desc:'Layer green and brown materials 1:3 ratio. Ready in 2-3 months.'},
      {icon:'fa-heartbeat',title:'Soil Nutrition',desc:'Add bone meal for phosphorus, blood meal for nitrogen.'},
      {icon:'fa-calendar-check',title:'Fertilizer Schedule',desc:'Feed flowering plants biweekly. Vegetables monthly.'},
      {icon:'fa-check-circle',title:'Healthy Soil Signs',desc:'Good soil has earthworms, crumbles easily, smells earthy.'}
    ], video:{id:'Jvl6CgjVkds',title:'Soil Health Masterclass',desc:'Everything about building rich soil.'} },
    tools: { title:'Gardening Tool Tips', icon:'fa-tools', tips:[
      {icon:'fa-hand-paper',title:'Proper Usage',desc:'Use trowel for planting, fork for turning soil, shears for clean cuts.'},
      {icon:'fa-wrench',title:'Maintenance',desc:'Sharpen blades annually. Oil metal parts monthly.'},
      {icon:'fa-shower',title:'Cleaning',desc:'Rinse after every use. Soak in vinegar for rust removal.'},
      {icon:'fa-warehouse',title:'Storage',desc:'Hang tools on pegboard. Never leave metal tools outside.'},
      {icon:'fa-shield-alt',title:'Safety',desc:'Wear gloves when pruning. Use knee pads for ground work.'}
    ], video:{id:'WdA5Mv7GHWI',title:'Essential Garden Tools',desc:'Which tools you need and how to use them.'} },
    pots: { title:'Pot & Container Tips', icon:'fa-seedling', tips:[
      {icon:'fa-search',title:'Pot Selection',desc:'Terra cotta breathes. Ceramic retains moisture. Plastic is lightweight.'},
      {icon:'fa-tint',title:'Drainage',desc:'Always use pots with drainage holes. Add pebbles at bottom.'},
      {icon:'fa-home',title:'Indoor vs Outdoor',desc:'Indoor: use saucers. Outdoor: choose frost-resistant materials.'},
      {icon:'fa-exchange-alt',title:'Repotting',desc:'Repot when roots circle the bottom. Go up 2 inches in size.'},
      {icon:'fa-palette',title:'Decorative Ideas',desc:'Group odd numbers of pots. Mix heights and textures.'}
    ], video:{id:'U9sT3eDZR5w',title:'Container Gardening Guide',desc:'Choose, arrange, and maintain potted gardens.'} },
    books: { title:'Gardening Book Tips', icon:'fa-book', tips:[
      {icon:'fa-book-open',title:'Start with Basics',desc:'If you are new, pick a beginner guide first. Look for books with seasonal calendars and photo instructions.'},
      {icon:'fa-seedling',title:'Match Book to Goal',desc:'Growing veggies? Get a crop-specific handbook. Indoor plants? Choose a houseplant encyclopedia with care sheets.'},
      {icon:'fa-child',title:'Kids & Family Books',desc:'Get kids hooked early with picture books and activity guides. Weekend garden projects build lifelong habits.'},
      {icon:'fa-utensils',title:'Garden-to-Table',desc:'Cookbooks that connect growing and cooking help you use your harvest. Look for seasonal recipe planners.'},
      {icon:'fa-pencil-alt',title:'Keep a Garden Journal',desc:'Track what you plant, when you water, and what works. A journal turns mistakes into lessons over time.'},
      {icon:'fa-leaf',title:'Organic & Medicinal',desc:'Books on organic methods and healing herbs teach sustainable growing and natural home remedies.'}
    ], video:{id:'YvATvG5MVTQ',title:'Best Gardening Books for Beginners',desc:'Our top picks for books every gardener should own.'} },
    accessories: { title:'Accessories & Decor Tips', icon:'fa-gem', tips:[
      {icon:'fa-chess-rook',title:'Miniature Garden Design',desc:'Create fairy gardens in shallow containers. Layer moss, pebbles, then place miniature figures for depth.'},
      {icon:'fa-magic',title:'Fairy Garden Styling',desc:'Use a theme — woodland, beach, or cottage. Add paths with fine gravel and tiny stepping stones.'},
      {icon:'fa-th',title:'Pebble Decoration',desc:'Top-dress pots with matching pebbles to retain moisture and create a polished, finished look.'},
      {icon:'fa-lightbulb',title:'Glow Pebble Tricks',desc:'Charge glow pebbles in sunlight and scatter along garden paths for magical nighttime ambiance.'},
      {icon:'fa-link',title:'Macrame Care',desc:'Hand-wash macrame hangers quarterly. Reshape while damp. Trim frayed ends with sharp scissors.'},
      {icon:'fa-layer-group',title:'Hanging Arrangements',desc:'Hang at staggered heights — 30cm apart minimum. Use ceiling hooks rated for the weight.'},
      {icon:'fa-palette',title:'Color Matching',desc:'Match pebble colors to pot glazes. White pebbles with green plants create a spa-like zen aesthetic.'},
      {icon:'fa-couch',title:'Indoor Styling',desc:'Use wall-mounted frames and shelves to create a living plant gallery without taking floor space.'}
    ], video:{id:'eEhVE9B4i6w',title:'Garden Accessory Ideas',desc:'Creative ways to style your garden with accessories and decor.'} }
  };

  var currentTipTab = 'fruits';

  function renderTips(cat, q) {
    var data = tipsData[cat]; if (!data) return;
    var $body = $('#tipsBody'); $body.empty();
    var tips = data.tips;
    if (q) { var ql = q.toLowerCase(); tips = tips.filter(function(t) { return t.title.toLowerCase().indexOf(ql)!==-1||t.desc.toLowerCase().indexOf(ql)!==-1; }); }
    if (!tips.length && q) { $body.html('<div class="tips-no-results"><i class="fas fa-search"></i><h4>No tips found</h4><p>Try a different search term.</p></div>'); return; }
    var h = '<div class="tip-section"><h3 class="tip-section-title"><i class="fas ' + data.icon + '"></i> ' + data.title + '</h3><div class="tips-cards-grid">';
    $.each(tips, function(_,t) { h += '<div class="tip-card"><div class="tip-card-icon"><i class="fas '+t.icon+'"></i></div><div class="tip-card-text"><h5>'+t.title+'</h5><p>'+t.desc+'</p></div></div>'; });
    h += '</div>';
    if (data.video && !q) { h += '<div class="tip-video-card"><div class="tip-video-wrap"><iframe src="https://www.youtube.com/embed/'+data.video.id+'?rel=0" title="'+data.video.title+'" frameborder="0" allowfullscreen></iframe></div><div class="tip-video-info"><div><h5>'+data.video.title+'</h5><span>'+data.video.desc+'</span></div><a href="tutorials.html" class="tip-watch-more"><i class="fas fa-play-circle"></i> Watch More</a></div></div>'; }
    h += '</div>';
    $body.html(h);
    setTimeout(function(){ $body.find('.tip-card').each(function(i){ var $c=$(this); $c.css({opacity:0,transform:'translateY(12px)'}); setTimeout(function(){ $c.animate({opacity:1},300); $c.css('transform','translateY(0)'); }, i*80); }); },50);
  }

  $(document).on('click','#openTipsBtn,.tips-link-nav',function(e){ e.preventDefault(); currentTipTab='fruits'; $('.tips-tab').removeClass('active').first().addClass('active'); renderTips('fruits',''); $('#tipsSearch').val(''); $('#tipsOverlay').addClass('open'); $('body').css('overflow','hidden'); });
  $(document).on('click','#closeTipsBtn',function(){ $('#tipsOverlay').removeClass('open'); $('body').css('overflow',''); });
  $(document).on('click','#tipsOverlay',function(e){ if($(e.target).attr('id')==='tipsOverlay') $('#closeTipsBtn').trigger('click'); });
  $(document).on('click','.tips-tab',function(){ $('.tips-tab').removeClass('active'); $(this).addClass('active'); currentTipTab=$(this).data('tip'); renderTips(currentTipTab,$('#tipsSearch').val().trim()); });
  $(document).on('input','#tipsSearch',function(){ renderTips(currentTipTab,$(this).val().trim()); });
  if(window.location.hash==='#tips') setTimeout(function(){ $('#openTipsBtn').trigger('click'); },600);
});
