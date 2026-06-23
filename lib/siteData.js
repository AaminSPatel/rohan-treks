// lib/siteData.js — Central data store for Rohan Treks & Tales

export const siteConfig = {
  name: "Rohan Treks & Tales",
  shortName: "RT&T",
  tagline: "Your guide, not just a tour operator.",
  subTagline: "Walk the Himalayas with someone who calls them home.",
  guideFirstName: "Rohan",
  guideFullName: "Rohan Mehta",
  avatar: "/rohan.jfif",
  logo: "/logo.png",
  founded: 2016,
  trekksCompleted: 340,
  yearsExperience: 9,
  groupsLed: 210,
  contact: {
    email: "rohan@rohantreks.in",
    phone: "+91 98765 43210",
    whatsapp: "+919876543210",
    whatsappMessage: "Hi Rohan! I found your website and I'm interested in trekking with you. Can we talk?",
    instagram: "https://instagram.com/rohantreks",
    youtube: "https://youtube.com/@rohantreks",
    address: "Manali, Himachal Pradesh, India — 175131",
  },
  seo: {
    baseTitle: "Rohan Treks & Tales | Certified Himalayan Trek Guide India",
    baseDescription:
      "Trek the Himalayas with Rohan Mehta — India's trusted certified private trekking guide. Small-group & private guided Himalayan tours in Himachal, Uttarakhand, Ladakh & Sikkim.",
    keywords:
      "Himalayan trek guide India, private trekking guide India, certified trek leader India, small group Himalayan tours, Himalayan trekking packages, Rohan Treks",
  },
};

export const certifications = [
  {
    id: "imf",
    title: "IMF Certified Trek Leader",
    issuer: "Indian Mountaineering Foundation",
    year: 2015,
    icon: "🏔️",
  },
  {
    id: "wfa",
    title: "Wilderness First Aid",
    issuer: "NOLS / Wilderness Medical Associates",
    year: 2017,
    icon: "🩺",
  },
  {
    id: "avalanche",
    title: "Avalanche Safety Level 1",
    issuer: "Himalayan Mountaineering Institute",
    year: 2018,
    icon: "❄️",
  },
  {
    id: "rescue",
    title: "High Altitude Rescue",
    issuer: "ITBP Mountain Rescue",
    year: 2019,
    icon: "🔴",
  },
  {
    id: "tourism",
    title: "Registered Adventure Tour Operator",
    issuer: "Ministry of Tourism, Govt. of India",
    year: 2016,
    icon: "🇮🇳",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    city: "Bengaluru",
    trek: "Hampta Pass",
    text: "Rohan doesn't just show you the mountains — he makes you feel like you belong there. The way he tells stories around the campfire, the local food he arranges, the safety briefings that never feel like briefings… it was the most human travel experience I've ever had.",
    rating: 5,
    year: 2024,
  },
  {
    id: 2,
    name: "Arjun Kapoor",
    city: "Delhi",
    trek: "Stok Kangri",
    text: "I was nervous about a high-altitude summit for the first time. Rohan's acclimatization plan was spot on. He read the mountain and his group perfectly. We summited safely and I felt like I earned every metre. No shortcuts, no drama.",
    rating: 5,
    year: 2024,
  },
  {
    id: 3,
    name: "Sarah Mitchell",
    city: "London, UK",
    trek: "Goecha La, Sikkim",
    text: "As a solo female traveller, finding the right guide mattered enormously. Rohan's professionalism, warmth, and deep respect for local culture made me feel completely safe and welcomed. This trek changed me.",
    rating: 5,
    year: 2023,
  },
  {
    id: 4,
    name: "Vikram & Ananya Nair",
    city: "Mumbai",
    trek: "Valley of Flowers",
    text: "We did our honeymoon trek with Rohan. He arranged everything so thoughtfully — surprise daal-baati dinner at 3,500m, a flower-pressing kit for Ananya, altitude sickness prevention checks every morning. Felt like having a best friend in the mountains.",
    rating: 5,
    year: 2023,
  },
  {
    id: 5,
    name: "Tarun Joshi",
    city: "Ahmedabad",
    trek: "Chadar Trek",
    text: "Rohan is the only guide I would trust with Chadar. He's done it 19 times. He knows every crack in the ice, every campsite story. His safety protocols on frozen river terrain are thorough — I never doubted for a second.",
    rating: 5,
    year: 2024,
  },
];

export const destinations = [
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    tagline: "Where every valley tells a different story.",
    region: "Western Himalayas",
    elevation: "2,000m – 6,500m",
    bestMonths: "June – October, Dec – Jan (Chadar)",
    coverImage: "/Himachal.jfif",
    colorAccent: "#D4890A",
    rohanNote:
      "Himachal is my first love. I grew up watching the Beas from Manali town, and the mountains felt like family before I ever climbed them. The trails here range from meadow strolls to serious technical ascents — there's a Himachal trek for every kind of person.",
    highlights: [
      "Hampta Pass crossing",
      "Beas Kund glacial lake",
      "Spiti Valley moonscape",
      "Triund ridge camping",
      "Pin Parvati high route",
    ],
    personalStory: `I first crossed the Hampta Pass at age 19, carrying a borrowed 60L pack that was too heavy by half. It was a group of college friends, zero experience, and far too much confidence. Somewhere between the Chika meadow and Shagoru, when the mist came in and the wind turned cold and one of my friends started crying from altitude headache — I realised that the mountains don't care about your confidence. They only respond to preparation and respect.

That experience shaped everything I do as a guide. I came back to Hampta alone the following year, then with one friend, then with paying clients. Now, nine years later, I've crossed that pass 34 times. Each crossing is different. I've seen it under a blood moon, in fresh October snow, and once in a hailstorm so violent we sheltered under an overhanging boulder for three hours singing old Himachali songs with our porter Raju.

Himachal is layered. The lower Kullu Valley feels almost Mediterranean in summer — apple orchards, riverside cafes, paragliders over Bir. Then you climb, and within a day the air thins, the colours strip back to rock and sky, and you're in a completely different world. The Spiti Valley, especially, feels like being on another planet. Buddhist monasteries clinging to cliffs. Fields of mustard at 3,800m. Monks who've never left the valley and know the mountain weather better than any app.

I guide in Himachal from June through October, and for the Chadar frozen river trek in January–February. Every season I discover something new — a hot spring the map doesn't know about, a shortcut a shepherd showed me, a ridge that catches the alpenglow for exactly four minutes at 5:47pm.

If you come to Himachal with me, I promise you will leave knowing something about yourself you didn't know before.`,
    faqs: [
      {
        q: "Do I need prior trekking experience for Himachal treks?",
        a: "Depends on the trek. Triund and Beas Kund are beginner-friendly. Hampta Pass needs moderate fitness. Pin Parvati is expert-only. I'll help you pick the right one.",
      },
      {
        q: "Is Chadar Trek safe in January?",
        a: "Safe with the right guide and preparation. I've done Chadar 19 times and have never had a serious incident. We carry emergency gear, check ice stability daily, and keep group sizes small.",
      },
      {
        q: "Can I see snow in Himachal in summer?",
        a: "Absolutely. Even in June-July, passes like Hampta and Pin Parvati have significant snow cover. You'll get full mountain views without the extreme cold.",
      },
    ],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    tagline: "The Dev Bhoomi — land of the gods, land of the glacier.",
    region: "Central Himalayas",
    elevation: "1,500m – 7,000m",
    bestMonths: "May – June, September – November",
    coverImage: "/uttarakhand.jfif",
    colorAccent: "#4A7C59",
    rohanNote:
      "Uttarakhand has a spiritual weight that I've never found anywhere else. Even the most irreligious trekker I've guided has gone quiet and thoughtful somewhere on the Kuari Pass or Valley of Flowers. The mountains here ask you something.",
    highlights: [
      "Valley of Flowers UNESCO site",
      "Roopkund mystery lake",
      "Kuari Pass panorama",
      "Kedarkantha summit",
      "Milam Glacier expedition",
    ],
    personalStory: `Uttarakhand changed the way I think about trekking as a profession. I arrived here first in 2017 for a solo reconnaissance of the Roopkund route — scouting it for a group I was planning to bring the following season. I'd heard about the lake of skeletons, the 9th-century mystery, the glacial moraine that hides 800-year-old human remains at 5,029 metres.

What I wasn't prepared for was how the landscape itself would make me feel like a guest. In Himachal, the mountains feel familiar, almost familial. In Uttarakhand — especially on the higher routes toward Nanda Devi, or along the Char Dham corridor — there's a weight to the place. Pilgrims who have walked these paths for centuries. Temples at improbable altitudes. The sound of a conch shell echoing across a valley at dawn.

I've now guided 47 groups through Uttarakhand, from easy meadow treks in Chopta to the serious Milam Glacier expedition in the restricted zone near the Indo-China border. The Valley of Flowers is my most requested route — and for good reason. UNESCO listed it for its floral biodiversity, but what the listing doesn't capture is the smell of it in August: wild lavender and blue poppy and some flower I still haven't been able to name that smells like warm rain on granite.

The Kedarkantha summit in winter is something I personally love leading. Standing on top at sunrise, with a 360-degree view of the entire Garhwal Himalaya — Swargarohini, Bandarpunch, Kala Nag — it's the kind of view that makes people cry. I've seen it 22 times and I still feel it.

Uttarakhand rewards slowing down. I build extra acclimatization days into every itinerary here. We take side detours to villages, drink chai with shepherds, visit forest guest houses that colonial-era travellers slept in. The trek is never just the destination.`,
    faqs: [
      {
        q: "How difficult is the Valley of Flowers trek?",
        a: "It's moderate — suitable for anyone with reasonable fitness. The path is well-maintained. Maximum altitude is around 3,800m. I add a Hemkund Sahib day option for those who want more challenge.",
      },
      {
        q: "Is Roopkund open year-round?",
        a: "No. The ideal windows are May–June and September–October. Monsoon (July–August) is when the valley is most beautiful but also most unstable. I don't guide Roopkund in monsoon season.",
      },
    ],
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    tagline: "High-altitude desert, ancient kingdoms, skies you won't forget.",
    region: "Trans-Himalayan",
    elevation: "3,000m – 6,000m+",
    bestMonths: "June – September",
    coverImage: "/laddakh.jfif",
    colorAccent: "#C2773D",
    rohanNote:
      "Ladakh is not a trek destination. It's a perspective shift. The altitude, the silence, the Buddhist culture, the sheer scale of the landscape — people come for a trek and leave with new questions about how they want to live.",
    highlights: [
      "Markha Valley traverse",
      "Stok Kangri 6,153m summit",
      "Zanskar Valley trek",
      "Nubra-Pangong-Chang La",
      "Frozen Zanskar river walk",
    ],
    personalStory: `My first time in Ladakh I almost turned back. I flew into Leh at 3,514m from Delhi — a jump from near sea level to over 3,500m in 90 minutes — and spent the first day in a dark room with a splitting headache, questioning every life choice that had brought me to this career.

Then on day two I walked to Shanti Stupa at dawn. In the early light, the Indus Valley spread below me like a fever dream — golden barley fields, whitewashed monasteries, the serpentine river, and behind all of it, the Karakoram in full view. I sat there for two hours and said nothing.

That's what Ladakh does. It breaks you open a little, then fills the space with something quieter and wider.

I've been leading groups to Ladakh since 2018. The Markha Valley trek is my signature route here — 8 days crossing high passes, staying in homestays with Ladakhi families who cook tsampa breakfast and tell you about their winters in a way that makes your own problems feel small. The family at Markha village, the Namgyals, always save me the room with the painted walls.

Stok Kangri at 6,153m is the highest I take groups — and I'm extremely selective about who I take there. Altitude, fitness, and mental resilience all matter at that elevation. When we summit, we're standing higher than any peak in the Alps. The Karakoram stretches west, the Zanskar Range east. Nubra Valley below looks like a painting.

Ladakh is also logistically complex — permits, restricted areas, acclimatization schedules, road closures. This is a place where having a knowledgeable, well-connected guide is not a luxury. It's what separates a transformative experience from a medical emergency.`,
    faqs: [
      {
        q: "How many acclimatization days do I need in Ladakh?",
        a: "Minimum 2 full rest days in Leh before any strenuous trekking. I build this into every itinerary. We do light exploration walks, no altitude gain. I also recommend Diamox for most trekkers — I'll advise individually.",
      },
      {
        q: "Is Ladakh suitable for first-time trekkers?",
        a: "Some routes yes, some no. Markha Valley is manageable for fit beginners with proper acclimatization. Stok Kangri is for experienced trekkers only. I'll match you to the right route.",
      },
    ],
  },
  {
    slug: "sikkim",
    name: "Sikkim",
    tagline: "Rhododendrons, monasteries, and Kangchenjunga at every turn.",
    region: "Eastern Himalayas",
    elevation: "1,200m – 5,400m",
    bestMonths: "March – May, October – December",
    coverImage: "/sikkim.jfif",
    colorAccent: "#7B4F9E",
    rohanNote:
      "Sikkim is India's most underrated trekking destination — and that's exactly why I love it. Fewer crowds, richer culture, and the third highest mountain in the world as your constant companion. Come before everyone else figures it out.",
    highlights: [
      "Goecha La base camp (5,140m)",
      "Dzongri plateau camping",
      "Green Lake expedition",
      "Yuksom to Tashiding pilgrimage",
      "Rhododendron forest walks",
    ],
    personalStory: `I discovered Sikkim by accident. In 2019, a group I was supposed to take to Roopkund had to cancel at the last minute — monsoon landslide had cut the road. With a free week, I jumped on a train to New Jalpaiguri and found myself in Yuksom three days later, standing at the trailhead for Goecha La, with nothing but a daypack and a borrowed sleeping bag.

That impulsive solo trek became the most formative trekking experience of my professional life.

Sikkim's mountains don't just tower — they loom. Kangchenjunga at 8,586m is the world's third highest peak, and from the Dzongri plateau you see it in a way that photographs cannot convey. It fills the entire northern horizon. Buddhist prayer flags snap in the wind. The air has a quality of clarity I haven't found anywhere else — something about the moisture off the Bay of Bengal mixing with the Himalayan dryness.

The culture in Sikkim is distinct. The Lepcha people, one of the original communities here, have a relationship with the forest that is genuinely reverent. The monasteries — Pemayangste, Tashiding, Rumtek — are active centers of Tibetan Buddhist practice, not tourist attractions. When you trek the Yuksom-Dzongri route, you follow a path that monks and pilgrims have walked for 400 years.

I've guided Goecha La 11 times now. Each time, when we reach the viewpoint at dawn and Kangchenjunga turns salmon pink with the first light, the group goes silent. Every time. There's nothing to say. The mountain says everything.

I keep my Sikkim groups very small — maximum 6 people — and I am deeply committed to the forest permit regulations that protect this incredible wilderness. We take nothing but photographs, leave nothing but footprints, and I mean that literally.`,
    faqs: [
      {
        q: "Do I need a special permit for Sikkim trekking?",
        a: "Yes. Most treks require an Inner Line Permit (ILP) and some restricted area permits. I handle all permit applications for my groups — it's included in the package. Don't try to navigate this alone.",
      },
      {
        q: "Is Goecha La suitable for beginners?",
        a: "No. This is an 11-12 day trek reaching 5,140m. You need prior trekking experience at altitude. I'll ask for your fitness and experience details before booking.",
      },
    ],
  },
];

export const packages = [
  {
    slug: "hampta-pass-crossing",
    name: "Hampta Pass Crossing",
    destination: "himachal-pradesh",
    region: "Himachal Pradesh",
    duration: "6 Days / 5 Nights",
    difficulty: "Moderate",
    elevation: "4,270m",
    groupSize: "2–8 people",
    price: 18500,
    priceUnit: "per person",
    startPoint: "Manali",
    endPoint: "Chatru / Kaza",
    bestSeason: "June – September",
    coverImage: "/hampta.jfif",
    gallery: ["/hampta-1.jfif", "/hampta-2.jfif", "/hampta-3.jfif"],
    tags: ["cross-pass", "camping", "beginner-friendly", "himachal"],
    featured: true,
    rohanNote:
      "Hampta Pass is where I fell in love with guiding. The contrast is extraordinary — you start in lush Kullu Valley green and emerge into the moonscape of Lahaul. In one day's walk you cross between two completely different worlds. I've done this 34 times and I still get excited at the pass.",
    highlights: [
      "Dramatic landscape shift from green Kullu to arid Lahaul",
      "Crossing at 4,270m with panoramic Himalayan views",
      "Night camping at Balu Ka Ghera beside glacial streams",
      "Option to continue to Chandrataal lake (additional day)",
      "Rohan's signature campfire storytelling sessions",
    ],
    itinerary: [
      {
        day: 1,
        title: "Manali to Jobra / Chika",
        elevation: "3,150m",
        distance: "4 km",
        description:
          "We drive from Manali to Jobra trailhead through the Kullu Valley, stopping at a local market for last supplies. Trek begins through dense forest of walnut and birch. Camp at Chika meadow beside the Rani Nala stream.",
      },
      {
        day: 2,
        title: "Chika to Balu Ka Ghera",
        elevation: "3,600m",
        distance: "9 km",
        description:
          "Gradual ascent through alpine meadows. The valley opens up and the first snow peaks come into view. We reach Balu Ka Ghera by afternoon — a wide flat camp beside a glacial tributary. I'll brief the group on tomorrow's high pass crossing over dinner.",
      },
      {
        day: 3,
        title: "Hampta Pass Crossing",
        elevation: "4,270m",
        distance: "14 km",
        description:
          "Summit day. Early start, crampons if required. The pass itself takes 3–4 hours to reach from camp. Views from the top stretch from Deo Tibba to the Spiti Range. Descent into Lahaul side to Shagoru camp — a complete world change underfoot.",
      },
      {
        day: 4,
        title: "Shagoru to Chatru",
        elevation: "3,360m",
        distance: "8 km",
        description:
          "Easy walk down the Lahaul side. Barren, beautiful, lunar. We reach Chatru by noon — a small cluster of dhabas at the road head. Hot lunch, rest, and if we're continuing to Chandrataal this is base camp.",
      },
      {
        day: 5,
        title: "Chandrataal Lake (Optional) / Drive to Manali",
        elevation: "4,300m",
        distance: "6 km",
        description:
          "For those who've booked the Chandrataal extension: a morning hike to the stunning crescent-shaped lake at 4,300m — one of the most beautiful sights in the Himalayas. Drive back to Manali in the evening via Rohtang.",
      },
      {
        day: 6,
        title: "Departure from Manali",
        elevation: "2,050m",
        distance: "—",
        description:
          "Breakfast at a Manali café I love — warm parathas and the best chai in town. Trek certificates presented. Farewell and departure.",
      },
    ],
    included: [
      "Professional certified guide (Rohan personally leads this trek)",
      "All camping equipment (tents, sleeping bags, mats)",
      "All meals on trek (from Day 1 dinner to Day 5 breakfast)",
      "Experienced local support staff and porters",
      "First aid kit and emergency oxygen",
      "Manali pickup and drop",
      "All permits and forest fees",
      "Trek certificate",
    ],
    excluded: [
      "Travel to/from Manali",
      "Personal trekking gear (boots, clothing)",
      "Travel insurance (strongly recommended)",
      "Personal expenses and snacks",
      "Porter charges for personal bags beyond 7kg",
    ],
    faqs: [
      {
        q: "Do I need crampons for Hampta Pass?",
        a: "In June-July yes, often. We carry them as group equipment. From August onwards typically not needed but we assess conditions on the day.",
      },
      {
        q: "What's the fitness requirement?",
        a: "You should be able to walk 10-14km comfortably. Prior trekking experience helps but isn't mandatory. Cardio fitness — running, cycling — is more important than gym strength.",
      },
      {
        q: "Is this suitable for someone over 50?",
        a: "Absolutely. Several of my best trekkers have been 55-65. Age is not the barrier — overall fitness and attitude are. I'll discuss individually.",
      },
    ],
  },
  {
    slug: "stok-kangri-summit",
    name: "Stok Kangri Summit",
    destination: "ladakh",
    region: "Ladakh",
    duration: "9 Days / 8 Nights",
    difficulty: "Challenging",
    elevation: "6,153m",
    groupSize: "2–6 people",
    price: 38000,
    priceUnit: "per person",
    startPoint: "Leh",
    endPoint: "Leh",
    bestSeason: "July – September",
    coverImage: "/laddakh.jfif",
    gallery: [],
    tags: ["summit", "high-altitude", "technical", "ladakh"],
    featured: true,
    rohanNote:
      "This is the most serious trek I lead. I'm selective about who joins this — not to be elitist, but because the mountain demands it. At 6,153m you're higher than Mont Blanc, in a remote Ladakhi valley, and there's no helicopter-accessible LZ nearby. We succeed because we prepare meticulously and I know this mountain deeply.",
    highlights: [
      "Summit at 6,153m — higher than any Alpine peak",
      "360° view of Karakoram and Zanskar ranges",
      "Acclimatization built into every day",
      "Base camp at 5,100m with Milky Way overhead",
      "Rohan's personal summit success rate: 78%",
    ],
    itinerary: [
      { day: 1, title: "Arrive Leh — Rest Day", elevation: "3,514m", distance: "—", description: "Arrival and complete rest. Leh altitude acclimatization begins. Gentle walk to Leh Market in the evening. Hotel accommodation." },
      { day: 2, title: "Leh Acclimatization", elevation: "3,514m – 3,900m", distance: "5 km", description: "Easy hike to Leh Palace and Namgyal Tsemo monastery. Back by noon. Altitude lecture and gear check in the afternoon." },
      { day: 3, title: "Leh to Stok Village", elevation: "3,700m", distance: "Drive + 4 km", description: "Short drive to Stok. Register at the trail head. Afternoon acclimatization walk. Stay in homestay with the Namgyal family — the best home-cooked Ladakhi dinner of your life." },
      { day: 4, title: "Stok to Mankorma", elevation: "4,400m", distance: "10 km", description: "Trek up through the Stok Valley. Camp at Mankorma beside a glacial stream." },
      { day: 5, title: "Mankorma to Base Camp", elevation: "5,100m", distance: "8 km", description: "Significant altitude gain today. We move slowly, deliberately. Base camp has spectacular views of Stok Kangri's North Face. Acclimatization walk to 5,400m and back." },
      { day: 6, title: "Rest & Acclimatization at Base Camp", elevation: "5,100m", distance: "2 km", description: "Full rest day at base camp. Gear check, crampon and ice axe technique refresher, weather briefing. Early bed." },
      { day: 7, title: "Summit Push — Stok Kangri 6,153m", elevation: "6,153m", distance: "12 km", description: "Midnight start. Headlamps, crampons, rope. The final 400m is on snow and ice requiring technical movement. Summit typically by 7-8am. Descend fully to Base Camp by afternoon." },
      { day: 8, title: "Base Camp to Stok Village to Leh", elevation: "3,514m", distance: "18 km + drive", description: "Long descent. Tired legs, big smiles. Celebration dinner in Leh." },
      { day: 9, title: "Departure from Leh", elevation: "3,514m", distance: "—", description: "Breakfast, summit certificates, departure." },
    ],
    included: [
      "Rohan leads personally (no sub-guides for this summit)",
      "All camping and technical equipment",
      "Crampons, ice axes, ropes, harnesses",
      "All meals on trek",
      "Leh hotel for 2 nights (arrival and return)",
      "Inner Line Permit and all fees",
      "Pulse oximeters for every trekker",
      "Emergency satellite communicator",
    ],
    excluded: [
      "Flights to/from Leh",
      "Travel insurance (mandatory for this trek)",
      "Personal high-altitude gear",
      "Medical evacuation costs (covered by insurance)",
    ],
    faqs: [
      {
        q: "What's the summit success rate?",
        a: "My success rate is 78% — higher than the 65% industry average. The main reason for turnaround is weather, not group fitness. I never take risks at the summit. A safe descent is always the goal.",
      },
      {
        q: "Do I need prior high-altitude experience?",
        a: "Yes, strongly. You should have completed a trek above 4,500m before attempting this. Hampta Pass or Kedarkantha in winter are good prerequisites.",
      },
    ],
  },
  {
    slug: "valley-of-flowers",
    name: "Valley of Flowers & Hemkund Sahib",
    destination: "uttarakhand",
    region: "Uttarakhand",
    duration: "7 Days / 6 Nights",
    difficulty: "Easy–Moderate",
    elevation: "4,329m",
    groupSize: "2–10 people",
    price: 15500,
    priceUnit: "per person",
    startPoint: "Haridwar / Rishikesh",
    endPoint: "Haridwar / Rishikesh",
    bestSeason: "July – September",
    coverImage: "/Uttarakhand.jfif",
    gallery: [],
    tags: ["UNESCO", "flowers", "easy", "uttarakhand", "spiritual"],
    featured: true,
    rohanNote:
      "This is my most emotionally resonant trek to lead. Something about 300+ species of wildflowers in bloom, the distant sound of Hemkund Sahib's prayers, and the simplicity of walking through colour — it moves people. I've seen hardened executives weep in the Valley of Flowers. It's not weakness. It's the mountain working on you.",
    highlights: [
      "UNESCO World Heritage Site — 300+ wildflower species",
      "Hemkund Sahib Gurudwara at 4,329m",
      "Bhyundar village local culture immersion",
      "Roaring Pushpawati river valley walks",
      "Best July–August for peak bloom",
    ],
    itinerary: [
      { day: 1, title: "Haridwar to Govindghat / Ghangaria", elevation: "3,050m", distance: "Drive + 13 km trek", description: "Drive to Govindghat. Begin trek through pine and oak forest. Arrive at Ghangaria — the base village for both Valley of Flowers and Hemkund Sahib." },
      { day: 2, title: "Valley of Flowers — Day 1", elevation: "3,658m", distance: "8 km", description: "Enter the Valley of Flowers National Park. Spend the full day exploring. I'll name flowers as we walk — my personal favourite is the blue Himalayan Poppy, found only here." },
      { day: 3, title: "Valley of Flowers — Day 2 (deeper exploration)", elevation: "3,700m", distance: "10 km", description: "Venture deeper into the valley on the second day. Fewer tourists, more wildlife. We might see Himalayan Tahr or Bharal." },
      { day: 4, title: "Hemkund Sahib", elevation: "4,329m", distance: "12 km", description: "An early start for the climb to Hemkund Sahib — a sacred Sikh shrine beside a glacial lake, ringed by seven snow peaks. The Gurudwara serves free langar. One of the most moving experiences on any trek." },
      { day: 5, title: "Ghangaria to Govindghat to Joshimath", elevation: "1,890m", distance: "13 km + drive", description: "Descend and drive to Joshimath. Celebrate with a hot dinner. Optional Auli chairlift in the evening." },
      { day: 6, title: "Joshimath to Haridwar", elevation: "314m", distance: "Drive", description: "Drive back to Haridwar. Ganga Aarti at Har Ki Pauri at sunset." },
      { day: 7, title: "Haridwar Departure", elevation: "314m", distance: "—", description: "Breakfast and departure. Trek memories and flower-pressed bookmarks to take home." },
    ],
    included: [
      "Certified guide — Rohan leads personally",
      "All accommodation (guesthouses/camps on trek)",
      "All meals on trek",
      "Valley of Flowers permit",
      "Transport Haridwar–Govindghat–Haridwar",
      "First aid and emergency kit",
    ],
    excluded: ["Travel to/from Haridwar", "Personal items", "Pony/porter charges if required", "Travel insurance"],
    faqs: [
      {
        q: "When are the flowers in peak bloom?",
        a: "Mid-July to mid-August is the absolute peak — 300+ species in simultaneous bloom. September is also beautiful, with fewer visitors and a different set of late-season flowers.",
      },
      {
        q: "Can children do this trek?",
        a: "Yes, the Valley of Flowers itself is accessible to children above 10 with good fitness. Hemkund Sahib is more demanding. I'll advise based on your child's age and fitness.",
      },
    ],
  },
  {
    slug: "goecha-la-base-camp",
    name: "Goecha La Base Camp — Sikkim",
    destination: "sikkim",
    region: "Sikkim",
    duration: "11 Days / 10 Nights",
    difficulty: "Challenging",
    elevation: "5,140m",
    groupSize: "2–6 people",
    price: 32000,
    priceUnit: "per person",
    startPoint: "NJP / Bagdogra",
    endPoint: "NJP / Bagdogra",
    bestSeason: "March – May, Oct – Dec",
    coverImage: "/sikkim.jfif",
    gallery: [],
    tags: ["kangchenjunga", "summit-view", "challenging", "sikkim", "rhododendron"],
    featured: true,
    rohanNote:
      "I keep this group very small — maximum 6 — because I want every person to have the full Kangchenjunga sunrise experience without feeling like we're on a highway. When you stand at Goecha La viewpoint at dawn and the world's third highest mountain ignites in alpenglow, I want you to have space to breathe it in. This trek is about quality of experience, not volume of footfall.",
    highlights: [
      "Kangchenjunga sunrise at 5,140m viewpoint",
      "March-April rhododendron bloom in primary forest",
      "Dzongri plateau — 360° Himalayan panorama",
      "Homestay with Lepcha communities",
      "Sacred Samiti Lake at 4,700m",
    ],
    itinerary: [
      { day: 1, title: "NJP / Bagdogra to Yuksom", elevation: "1,780m", distance: "Drive", description: "Pick up and drive to Yuksom — the historical coronation site of the first Chogyal of Sikkim." },
      { day: 2, title: "Yuksom to Sachen", elevation: "2,490m", distance: "10 km", description: "Trek begins through ancient rhododendron forests. Sachen camp in a clearing." },
      { day: 3, title: "Sachen to Tshoka", elevation: "3,050m", distance: "7 km", description: "Climb through dense forest. Tshoka is a small Sherpa settlement with incredible views of Kanchenjunga on a clear day." },
      { day: 4, title: "Tshoka to Dzongri", elevation: "4,030m", distance: "8 km", description: "Alpine zone begins. Views expand dramatically. Dzongri plateau is one of the finest viewpoints in the Eastern Himalayas." },
      { day: 5, title: "Dzongri acclimatization — Dzongri Top sunrise", elevation: "4,530m", distance: "4 km", description: "Full acclimatization day. Pre-dawn hike to Dzongri Top for the Kangchenjunga sunrise — the signature moment of the trek." },
      { day: 6, title: "Dzongri to Thansing", elevation: "3,930m", distance: "12 km", description: "Descend slightly into the Prek Chu valley before climbing again to Thansing." },
      { day: 7, title: "Thansing to Samiti Lake to Lamuney", elevation: "4,700m – 4,200m", distance: "10 km", description: "Sacred Samiti Lake. Views of Talung, Kangchenjunga, and Kabru. Descend to Lamuney camp." },
      { day: 8, title: "Lamuney to Goecha La Viewpoint and back", elevation: "5,140m", distance: "14 km", description: "The summit day. 3am start. Glacier crossing. Goecha La viewpoint at 5,140m with Kangchenjunga filling the sky. Return to Lamuney camp." },
      { day: 9, title: "Lamuney to Tshoka", elevation: "3,050m", distance: "19 km", description: "Long descent on tired but happy legs." },
      { day: 10, title: "Tshoka to Yuksom", elevation: "1,780m", distance: "17 km", description: "Final day of trekking. Forest smells, birdsong, lower altitude ease." },
      { day: 11, title: "Yuksom to NJP / Bagdogra — Departure", elevation: "—", distance: "Drive", description: "Drive out. Certificates, farewells, and the long journey home with a Kangchenjunga-sized memory." },
    ],
    included: [
      "Rohan personally leads all Goecha La groups",
      "All camping equipment",
      "All meals throughout the trek",
      "All permits (ILP, National Park, restricted area)",
      "Camping crew and porters",
      "First aid and emergency kit",
      "NJP/Bagdogra pickup and drop",
    ],
    excluded: [
      "Flights/trains to NJP / Bagdogra",
      "Travel insurance",
      "Personal gear",
      "Tips for support staff (appreciated)",
    ],
    faqs: [
      {
        q: "What makes this trek different from other Kangchenjunga view treks?",
        a: "Most operators do Goecha La in larger groups of 10-15. I cap at 6. You're not in a convoy at 3am. You have the viewpoint with space. That's the only way I'll do this trek.",
      },
      {
        q: "Is the glacier crossing dangerous?",
        a: "We use crampons for the glacier section. I assess conditions every year and adjust the route. In 11 times I've done this, we've always found a safe line.",
      },
    ],
  },
  {
    slug: "kedarkantha-winter-summit",
    name: "Kedarkantha Winter Summit",
    destination: "uttarakhand",
    region: "Uttarakhand",
    duration: "6 Days / 5 Nights",
    difficulty: "Moderate",
    elevation: "3,810m",
    groupSize: "2–10 people",
    price: 14000,
    priceUnit: "per person",
    startPoint: "Dehradun",
    endPoint: "Dehradun",
    bestSeason: "December – April",
    coverImage: "/gangotri.jfif",
    gallery: [],
    tags: ["winter", "summit", "snow", "uttarakhand", "moderate"],
    featured: false,
    rohanNote:
      "Every December I do at least 3 Kedarkantha trips and I look forward to every single one. Fresh snow on the oaks of Sankri, the camp at Kedarkantha base under a billion stars, and then that 360-degree sunrise from the summit. Perfect winter trek.",
    highlights: [
      "360° Himalayan panorama from summit",
      "Snow camping experience",
      "Oak and rhododendron forest walks",
      "Sankri village cultural stopover",
      "One of India's finest winter treks",
    ],
    itinerary: [
      { day: 1, title: "Dehradun to Sankri", elevation: "1,920m", distance: "Drive 200km", description: "Scenic drive through Mussoorie to Sankri village. Overnight at trek base camp." },
      { day: 2, title: "Sankri to Juda ka Talab", elevation: "2,950m", distance: "6 km", description: "Trek through dense oak and rhododendron forest. Juda ka Talab is a frozen lake in winter — a magical campsite." },
      { day: 3, title: "Juda ka Talab to Kedarkantha Base", elevation: "3,400m", distance: "4 km", description: "Shorter day allowing acclimatization. Afternoon snowshoeing practice. Clear nights offer spectacular stargazing." },
      { day: 4, title: "Kedarkantha Summit and descent", elevation: "3,810m", distance: "8 km", description: "Pre-dawn summit push. The 360° view at sunrise is one of India's finest winter mountain views. Descend to Sankri." },
      { day: 5, title: "Sankri to Dehradun", elevation: "640m", distance: "Drive", description: "Drive back to Dehradun. Hot spring visit at Naitwar optional en route." },
      { day: 6, title: "Departure", elevation: "640m", distance: "—", description: "Certificates and departure." },
    ],
    included: ["Guide (Rohan or certified team guide)", "All camping equipment", "All meals on trek", "Transport Dehradun–Sankri–Dehradun", "All permits", "Snowshoes and gaiters"],
    excluded: ["Travel to Dehradun", "Personal winter gear", "Travel insurance"],
    faqs: [
      {
        q: "How cold does it get at the summit?",
        a: "Expect -10°C to -20°C at night and at the summit in January. We provide high-quality sleeping bags rated to -15°C. You need good thermals and a down jacket — I'll send a detailed gear list.",
      },
    ],
  },
  {
    slug: "markha-valley-traverse",
    name: "Markha Valley Traverse",
    destination: "ladakh",
    region: "Ladakh",
    duration: "9 Days / 8 Nights",
    difficulty: "Moderate–Challenging",
    elevation: "5,150m",
    groupSize: "2–8 people",
    price: 28500,
    priceUnit: "per person",
    startPoint: "Leh",
    endPoint: "Leh",
    bestSeason: "June – September",
    coverImage: "/him.jfif",
    gallery: [],
    tags: ["traverse", "ladakh", "cultural", "homestay", "moderate"],
    featured: false,
    rohanNote:
      "Markha Valley is Ladakh distilled. Ancient monasteries, Ladakhi homestays, wild camping by the Markha River, and a high pass finish at Kongmaru La. I love this route because it's genuinely remote — you feel the distance from the city after day 2 — but always with the warmth of Ladakhi hospitality.",
    highlights: [
      "Kongmaru La pass at 5,150m",
      "Markha village 11th-century monastery",
      "Ladakhi homestay experience",
      "Hemis National Park wildlife",
      "Remote canyon landscapes",
    ],
    itinerary: [
      { day: 1, title: "Leh arrival & rest", elevation: "3,514m", distance: "—", description: "Arrival and complete rest for acclimatization." },
      { day: 2, title: "Leh acclimatization", elevation: "3,900m", distance: "5 km", description: "Light walk. Gear check. Ladakhi cultural briefing." },
      { day: 3, title: "Leh to Chiling to Skiu", elevation: "3,080m", distance: "Drive + 9 km", description: "Drive to Chiling, cross the Zanskar River suspension bridge. Trek to Skiu village — the start of Markha Valley." },
      { day: 4, title: "Skiu to Markha Village", elevation: "3,700m", distance: "14 km", description: "Spectacular canyon landscapes. Rocky terrain. River crossings. Arrive at Markha village and stay with the Namgyal family — my regular host." },
      { day: 5, title: "Markha to Thochungtse", elevation: "4,150m", distance: "11 km", description: "Altitude increases steadily. Views of Kang Yatse peak ahead." },
      { day: 6, title: "Thochungtse to Nimaling", elevation: "4,700m", distance: "8 km", description: "High-altitude plateau camp at Nimaling — a summer grazing ground for Ladakhi nomads. Yaks wander freely." },
      { day: 7, title: "Nimaling to Kongmaru La to Shang Sumdo", elevation: "5,150m – 3,900m", distance: "16 km", description: "Summit Kongmaru La at 5,150m. Vast views of the Karakoram. Long descent to Shang Sumdo." },
      { day: 8, title: "Shang Sumdo to Leh", elevation: "3,514m", distance: "Drive", description: "Drive to Leh. Celebration dinner at a rooftop restaurant overlooking the palace." },
      { day: 9, title: "Departure from Leh", elevation: "3,514m", distance: "—", description: "Breakfast and departure. Thank you for trekking with me." },
    ],
    included: ["Guide — Rohan leads or trusted associate for parallel groups", "All camping equipment", "Homestay accommodation where indicated", "All meals", "Leh transfers", "All permits"],
    excluded: ["Flights to Leh", "Travel insurance", "Personal gear"],
    faqs: [
      {
        q: "How many river crossings are there?",
        a: "Typically 5–8 crossings of the Markha River depending on water levels. Most are knee-deep. I provide trekking poles for balance. In high water (June–July) we use local bridges where possible.",
      },
    ],
  },
];