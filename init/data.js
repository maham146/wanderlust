const sampleListings = [
  {
    title: "Cozy Cabin Retreat",
    description: "A peaceful wooden cabin surrounded by pine forest, perfect for a quiet getaway.",
    image: {
      url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/cozy_cabin_retreat_1"
    },
    price: 3500,
    location: "Manali",
    country: "India",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [77.1892, 32.2432] }
  },
  {
    title: "Beachfront Villa",
    description: "Wake up to ocean waves in this luxurious beachfront villa with a private pool.",
    image: {
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/beachfront_villa_2"
    },
    price: 12000,
    location: "Goa",
    country: "India",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [74.1240, 15.2993] }
  },
  {
    title: "Mountain View Farmhouse",
    description: "Spacious farmhouse with panoramic mountain views and organic gardens.",
    image: {
      url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/mountain_view_farmhouse_3"
    },
    price: 5200,
    location: "Nainital",
    country: "India",
    category: "Farms",
    geometry: { type: "Point", coordinates: [79.4636, 29.3919] }
  },
  {
    title: "Modern City Apartment",
    description: "Stylish, fully-furnished apartment in the heart of downtown, close to everything.",
    image: {
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/modern_city_apartment_4"
    },
    price: 4800,
    location: "New York",
    country: "USA",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
  },
  {
    title: "Rustic Countryside Cottage",
    description: "Charming stone cottage with a fireplace, ideal for a relaxing countryside escape.",
    image: {
      url: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/rustic_countryside_cottage_5"
    },
    price: 2900,
    location: "Cotswolds",
    country: "UK",
    category: "Farms",
    geometry: { type: "Point", coordinates: [-1.8797, 51.8330] }
  },
  {
    title: "Lakeside Cabin",
    description: "Rustic cabin right on the lake, complete with a private dock and canoe.",
    image: {
      url: "https://images.unsplash.com/photo-1475087542963-13ab5e611954?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/lakeside_cabin_6"
    },
    price: 4100,
    location: "Lake Tahoe",
    country: "USA",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-120.0324, 39.0968] }
  },
  {
    title: "Desert Oasis Villa",
    description: "A tranquil villa surrounded by palm trees and desert dunes with a plunge pool.",
    image: {
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/desert_oasis_villa_7"
    },
    price: 6700,
    location: "Dubai",
    country: "UAE",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [55.2708, 25.2048] }
  },
  {
    title: "Alpine Ski Chalet",
    description: "Traditional wooden chalet steps away from the ski slopes, with a hot tub and fireplace.",
    image: {
      url: "https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/alpine_ski_chalet_8"
    },
    price: 9800,
    location: "Zermatt",
    country: "Switzerland",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [7.7491, 46.0207] }
  },
  {
    title: "Tropical Treehouse",
    description: "Unique elevated treehouse nestled in a lush rainforest canopy.",
    image: {
      url: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/tropical_treehouse_9"
    },
    price: 3800,
    location: "Bali",
    country: "Indonesia",
    category: "Camping",
    geometry: { type: "Point", coordinates: [115.1889, -8.4095] }
  },
  {
    title: "Historic Riverside Loft",
    description: "Restored brick loft overlooking the river, blending old-world charm with modern comfort.",
    image: {
      url: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/historic_riverside_loft_10"
    },
    price: 5600,
    location: "Prague",
    country: "Czech Republic",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [14.4378, 50.0755] }
  },
  {
    title: "Santorini Cliffside Suite",
    description: "Whitewashed suite carved into the cliffs with sweeping views of the Aegean Sea.",
    image: {
      url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/santorini_cliffside_suite_11"
    },
    price: 11500,
    location: "Santorini",
    country: "Greece",
    category: "Trending",
    geometry: { type: "Point", coordinates: [25.4615, 36.3932] }
  },
  {
    title: "Parisian Rooftop Apartment",
    description: "Elegant apartment with a private rooftop terrace overlooking the Eiffel Tower.",
    image: {
      url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/parisian_rooftop_apartment_12"
    },
    price: 8900,
    location: "Paris", 
    country: "France",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [2.3522, 48.8566] }
  },
  {
    title: "Kyoto Traditional Machiya",
    description: "A beautifully preserved wooden townhouse with a tranquil interior garden.",
    image: {
      url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/kyoto_traditional_machiya_13"
    },
    price: 7200,
    location: "Kyoto",
    country: "Japan",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [135.7681, 35.0116] }
  },
  {
    title: "Santa Fe Adobe House",
    description: "Warm adobe-style home with terracotta accents and desert mountain views.",
    image: {
      url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/santa_fe_adobe_house_14"
    },
    price: 4300,
    location: "Santa Fe",
    country: "USA",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-105.9378, 35.6870] }
  },
  {
    title: "Norwegian Fjord Cabin",
    description: "A minimalist cabin perched above a dramatic fjord, ideal for aurora watching.",
    image: {
      url: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/norwegian_fjord_cabin_15"
    },
    price: 6100,
    location: "Bergen",
    country: "Norway",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [5.3221, 60.3913] }
  },
  {
    title: "Tuscan Vineyard Villa",
    description: "Stone villa surrounded by rolling vineyards, with a private wine cellar.",
    image: {
      url: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/tuscan_vineyard_villa_16"
    },
    price: 10200,
    location: "Chianti",
    country: "Italy",
    category: "Farms",
    geometry: { type: "Point", coordinates: [11.2558, 43.4726] }
  },
  {
    title: "Scottish Highland Cottage",
    description: "Stone cottage tucked into the misty highlands, with sweeping loch views.",
    image: {
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/scottish_highland_cottage_17"
    },
    price: 3900,
    location: "Isle of Skye",
    country: "UK",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [-6.2500, 57.2736] }
  },
  {
    title: "Maldives Overwater Bungalow",
    description: "Glass-floor bungalow suspended over crystal-clear turquoise water.",
    image: {
      url: "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/maldives_overwater_bungalow_18"
    },
    price: 18500,
    location: "Malé",
    country: "Maldives",
    category: "Boats",
    geometry: { type: "Point", coordinates: [73.5093, 4.1755] }
  },
  {
    title: "Icelandic Glass Igloo",
    description: "Dome-shaped glass igloo built for watching the northern lights from bed.",
    image: {
      url: "https://images.unsplash.com/photo-1520769945061-0a448c463865?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/icelandic_glass_igloo_19"
    },
    price: 9400,
    location: "Reykjavik",
    country: "Iceland",
    category: "Domes",
    geometry: { type: "Point", coordinates: [-21.9426, 64.1466] }
  },
  {
    title: "Marrakech Riad",
    description: "Traditional riad with an interior courtyard, mosaic tiles, and a rooftop lounge.",
    image: {
      url: "https://images.unsplash.com/photo-1489493887464-892be6d1daae?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/marrakech_riad_20"
    },
    price: 5100,
    location: "Marrakech",
    country: "Morocco",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-7.9811, 31.6295] }
  },
  {
    title: "Swiss Lakeside Chalet",
    description: "Timber chalet on the shores of a glacial lake, framed by snow-capped peaks.",
    image: {
      url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/swiss_lakeside_chalet_21"
    },
    price: 8700,
    location: "Interlaken",
    country: "Switzerland",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [7.8632, 46.6863] }
  },
  {
    title: "Cape Town Ocean-View House",
    description: "Contemporary home with floor-to-ceiling windows facing Table Mountain and the sea.",
    image: {
      url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/cape_town_ocean_view_house_22"
    },
    price: 6300,
    location: "Cape Town",
    country: "South Africa",
    category: "Trending",
    geometry: { type: "Point", coordinates: [18.4241, -33.9249] }
  },
  {
    title: "Amazon Rainforest Lodge",
    description: "Eco-lodge on stilts deep in the rainforest, surrounded by wildlife and canopy sounds.",
    image: {
      url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/amazon_rainforest_lodge_23"
    },
    price: 4700,
    location: "Iquitos",
    country: "Peru",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-73.2516, -3.7437] }
  },
  {
    title: "Sedona Desert Retreat",
    description: "Modern retreat framed by red rock formations, with a private outdoor firepit.",
    image: {
      url: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/sedona_desert_retreat_24"
    },
    price: 5300,
    location: "Sedona",
    country: "USA",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [-111.7610, 34.8697] }
  },
  {
    title: "Amalfi Coast Villa",
    description: "Terraced villa clinging to the cliffs above the Tyrrhenian Sea, with lemon groves.",
    image: {
      url: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/amalfi_coast_villa_25"
    },
    price: 13400,
    location: "Positano",
    country: "Italy",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [14.4849, 40.6280] }
  },
  {
    title: "Colorado Mountain Lodge",
    description: "Timber-frame lodge with vaulted ceilings, steps from world-class hiking trails.",
    image: {
      url: "https://images.unsplash.com/photo-1518602164578-cd0074062767?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/colorado_mountain_lodge_26"
    },
    price: 7600,
    location: "Aspen",
    country: "USA",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [-106.8175, 39.1911] }
  },
  {
    title: "Houseboat on the Backwaters",
    description: "Traditional Kerala houseboat drifting through palm-lined backwaters.",
    image: {
      url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/houseboat_on_the_backwaters_27"
    },
    price: 4200,
    location: "Alleppey",
    country: "India",
    category: "Boats",
    geometry: { type: "Point", coordinates: [76.3388, 9.4981] }
  },
  {
    title: "New Zealand Countryside Farmstead",
    description: "Green-hilled farmstead with grazing sheep and views of distant snowy peaks.",
    image: {
      url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/new_zealand_countryside_farmstead_28"
    },
    price: 5000,
    location: "Queenstown",
    country: "New Zealand",
    category: "Farms",
    geometry: { type: "Point", coordinates: [168.6626, -45.0312] }
  },
  {
    title: "Barcelona Gothic Quarter Loft",
    description: "Exposed-beam loft in a centuries-old building on a narrow cobblestone street.",
    image: {
      url: "https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/barcelona_gothic_quarter_loft_29"
    },
    price: 6200,
    location: "Barcelona",
    country: "Spain",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [2.1734, 41.3851] }
  },
  {
    title: "Banff National Park Cabin",
    description: "Log cabin surrounded by towering pines and turquoise glacial lakes.",
    image: {
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/banff_national_park_cabin_30"
    },
    price: 6800,
    location: "Banff",
    country: "Canada",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-115.5708, 51.1784] }
  },
  {
    title: "Santorini Blue Dome Suite",
    description: "Iconic blue-domed suite with an infinity pool overlooking the caldera.",
    image: {
      url: "https://images.unsplash.com/photo-1570214476695-19bd467e6f7a?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/santorini_blue_dome_suite_31"
    },
    price: 14200,
    location: "Oia",
    country: "Greece",
    category: "Domes",
    geometry: { type: "Point", coordinates: [25.3753, 36.4620] }
  },
  {
    title: "Big Sur Cliffside Cabin",
    description: "Secluded cabin perched above crashing waves along the rugged Pacific coastline.",
    image: {
      url: "https://images.unsplash.com/photo-1518877593221-1f28583780b4?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/big_sur_cliffside_cabin_32"
    },
    price: 7100,
    location: "Big Sur",
    country: "USA",
    category: "Trending",
    geometry: { type: "Point", coordinates: [-121.8072, 36.2704] }
  },
  {
    title: "Kerala Tea Estate Bungalow",
    description: "Colonial-era bungalow surrounded by rolling emerald tea plantations.",
    image: {
      url: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/kerala_tea_estate_bungalow_33"
    },
    price: 3600,
    location: "Munnar",
    country: "India",
    category: "Farms",
    geometry: { type: "Point", coordinates: [77.0595, 10.0889] }
  },
  {
    title: "Dolomites Mountain Hut",
    description: "Wooden alpine hut with jagged limestone peaks rising just beyond the window.",
    image: {
      url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/dolomites_mountain_hut_34"
    },
    price: 5800,
    location: "South Tyrol",
    country: "Italy",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [11.3548, 46.4983] }
  },
  {
    title: "Zanzibar Beach House",
    description: "Whitewashed beach house steps from powder-soft sand and warm turquoise water.",
    image: {
      url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/zanzibar_beach_house_35"
    },
    price: 5900,
    location: "Zanzibar",
    country: "Tanzania",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [39.1990, -6.1659] }
  },
  {
    title: "Kyoto Bamboo Grove House",
    description: "Serene home bordering a towering bamboo forest, minutes from ancient temples.",
    image: {
      url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/kyoto_bamboo_grove_house_36"
    },
    price: 6400,
    location: "Arashiyama",
    country: "Japan",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [135.6739, 35.0094] }
  },
  {
    title: "Blue Ridge Mountains Cabin",
    description: "Log cabin with a wraparound porch overlooking layered misty mountain ridges.",
    image: {
      url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/blue_ridge_mountains_cabin_37"
    },
    price: 3300,
    location: "Asheville",
    country: "USA",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [-82.5515, 35.5951] }
  },
  {
    title: "Provence Lavender Farmhouse",
    description: "Stone farmhouse surrounded by fragrant lavender fields in full summer bloom.",
    image: {
      url: "https://images.unsplash.com/photo-1684746742697-dd830100ba5c?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/provence_lavender_farmhouse_38"
    },
    price: 6900,
    location: "Provence",
    country: "France",
    category: "Farms",
    geometry: { type: "Point", coordinates: [5.4474, 43.9352] }
  },
  {
    title: "Rio Beachfront Penthouse",
    description: "Sleek penthouse with panoramic views over Copacabana Beach and the Atlantic.",
    image: {
      url: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/rio_beachfront_penthouse_39"
    },
    price: 8100,
    location: "Rio de Janeiro",
    country: "Brazil",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [-43.1729, -22.9068] }
  },
  {
    title: "Patagonia Wilderness Cabin",
    description: "Remote timber cabin at the edge of glaciers, granite peaks, and turquoise lakes.",
    image: {
      url: "https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/patagonia_wilderness_cabin_40"
    },
    price: 5400,
    location: "Torres del Paine",
    country: "Chile",
    category: "Camping",
    geometry: { type: "Point", coordinates: [-73.0392, -50.9423] }
  },
  {
    title: "Savannah Safari Tent",
    description: "Luxury canvas tent overlooking an open savannah where wildlife roams at dawn.",
    image: {
      url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/savannah_safari_tent_41"
    },
    price: 9600,
    location: "Serengeti",
    country: "Tanzania",
    category: "Camping",
    geometry: { type: "Point", coordinates: [34.8333, -2.3333] }
  },
  {
    title: "Amsterdam Canal House",
    description: "Narrow historic canal house with exposed beams and a view of passing boats.",
    image: {
      url: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/amsterdam_canal_house_42"
    },
    price: 7300,
    location: "Amsterdam",
    country: "Netherlands",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [4.9041, 52.3676] }
  },
  {
    title: "Jaipur Heritage Haveli",
    description: "Ornately decorated haveli with carved archways and a rooftop view of the Pink City.",
    image: {
      url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/jaipur_heritage_haveli_43"
    },
    price: 4600,
    location: "Jaipur",
    country: "India",
    category: "Rooms",
    geometry: { type: "Point", coordinates: [75.7873, 26.9124] }
  },
  {
    title: "Whistler Ski-In Chalet",
    description: "Modern chalet with direct slope access and floor-to-ceiling mountain views.",
    image: {
      url: "https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/whistler_ski_in_chalet_44"
    },
    price: 10800,
    location: "Whistler",
    country: "Canada",
    category: "Mountain",
    geometry: { type: "Point", coordinates: [-122.9574, 50.1163] }
  },
  {
    title: "Cyclades Windmill Cottage",
    description: "Converted stone windmill overlooking whitewashed village rooftops and the sea.",
    image: {
      url: "https://images.unsplash.com/photo-1601581875039-e899893d520c?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/cyclades_windmill_cottage_45"
    },
    price: 7800,
    location: "Mykonos",
    country: "Greece",
    category: "Trending",
    geometry: { type: "Point", coordinates: [25.3289, 37.4467] }
  },
  {
    title: "Costa Rica Jungle Villa",
    description: "Open-air villa surrounded by rainforest canopy, with a private infinity pool.",
    image: {
      url: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/costa_rica_jungle_villa_46"
    },
    price: 8300,
    location: "Manuel Antonio",
    country: "Costa Rica",
    category: "Amazing Pools",
    geometry: { type: "Point", coordinates: [-84.1519, 9.3925] }
  },
  {
    title: "Vancouver Island Waterfront Cabin",
    description: "Cedar cabin on a quiet cove, with kayaks and a private dock for exploring the coast.",
    image: {
      url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/vancouver_island_waterfront_cabin_47"
    },
    price: 5700,
    location: "Tofino",
    country: "Canada",
    category: "Boats",
    geometry: { type: "Point", coordinates: [-125.9066, 49.1530] }
  },
  {
    title: "Lisbon Tiled Townhouse",
    description: "Colorful azulejo-tiled townhouse on a steep street in the historic Alfama district.",
    image: {
      url: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/lisbon_tiled_townhouse_48"
    },
    price: 5500,
    location: "Lisbon",
    country: "Portugal",
    category: "Iconic Cities",
    geometry: { type: "Point", coordinates: [-9.1393, 38.7223] }
  },
  {
    title: "Ubud Rice Terrace Villa",
    description: "Open-plan villa overlooking cascading emerald rice paddies at sunrise.",
    image: {
      url: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/ubud_rice_terrace_villa_49"
    },
    price: 4900,
    location: "Ubud",
    country: "Indonesia",
    category: "Farms",
    geometry: { type: "Point", coordinates: [115.2625, -8.5069] }
  },
  {
    title: "Yukon Northern Lights Cabin",
    description: "Remote log cabin with a glass-roofed viewing room for watching the aurora borealis.",
    image: {
      url: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/yukon_northern_lights_cabin_50"
    },
    price: 6600,
    location: "Whitehorse",
    country: "Canada",
    category: "Arctic",
    geometry: { type: "Point", coordinates: [-135.0568, 60.7212] }
  },
  {
    title: "Eilean Donan Lochside Castle",
    description: "A restored stone castle on a small tidal island, framed by misty Scottish lochs.",
    image: {
      url: "https://images.unsplash.com/photo-1618651310924-fca7c57e0120?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/eilean_donan_lochside_castle_51"
    },
    price: 15200,
    location: "Dornie",
    country: "UK",
    category: "Castles",
    geometry: { type: "Point", coordinates: [-5.5147, 57.2739] }
  },
  {
    title: "Bavarian Fairytale Castle",
    description: "Turreted 19th-century castle set against forested hills, with hand-carved interiors.",
    image: {
      url: "https://images.unsplash.com/photo-1546171355-5802ec0212f3?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/bavarian_fairytale_castle_52"
    },
    price: 17800,
    location: "Fussen",
    country: "Germany",
    category: "Castles",
    geometry: { type: "Point", coordinates: [10.7014, 47.5576] }
  },
  {
    title: "Loire Valley Chateau",
    description: "Renaissance-era chateau with manicured gardens and a moat, near the Loire river.",
    image: {
      url: "https://images.unsplash.com/photo-1650062908250-5a69ddebf470?auto=format&fit=crop&w=800&q=80",
      filename: "wanderlust_DEV/loire_valley_chateau_53"
    },
    price: 21500,
    location: "Amboise",
    country: "France",
    category: "Castles",
    geometry: { type: "Point", coordinates: [0.9840, 47.4136] }
  }
];

module.exports = { data: sampleListings };