// All listings and contact numbers below come from the client's Instagram (@citypinbuilders), posts of Nov 11-27 2026.
export const CONTACT = {
  phones: ["+91 96777 95110"], // the "Call us" number in the Instagram bio; add more numbers here only when the client confirms them
  whatsapp: "919677795110", // used for pre-filled WhatsApp enquiries (same number)
  address: "Dharmapuri, Tamil Nadu",
  instagram: "https://www.instagram.com/citypinbuilders/",
  youtube: "https://www.youtube.com/@citypinbuilders-m",
  followers: "10.7K", // from the Instagram profile (@citypinbuilders)
  posts: 155,         // posts and reels on the Instagram profile
  // Year City Pin Builders started, e.g. 2015. Leave null until the client confirms: the "Years of trust" figure stays hidden.
  since: null,
  // TRUST NUMBERS shown in the bar under the hero.
  // !! PLACEHOLDER VALUES: replace these three with the client's REAL figures before the site goes live. Set a value to null to hide it.
  years: 6,        // years City Pin Builders has been in the field
  plotsSold: 80,   // plots sold so far
  families: 60,    // happy customers
  listed: 60,      // properties listed (shown as is; remove this line to use the number of cards in LISTINGS instead)
  blog: "https://citypinbuilders.blogspot.com/",
};

// The client's official WhatsApp chat link (from their Instagram bio).
export const WA_CHAT = "https://wa.me/message/BNNK225M33QML1";

const IG = (code, reel = true) => `https://www.instagram.com/citypinbuilders/${reel ? "reel" : "p"}/${code}/`;

// status: sale | rent. band powers the Price Range filter. area: null = location not stated on the flyer.
// Photos: drop files at public/media/listings/<id>.jpg to replace the illustrated scenes.
export const LISTINGS = [
  { id: 1, type: "plot", band: "lakh", status: "sale", scene: "survey", title: "Plots from ₹10 Lakhs", ta: "10 லட்சத்தில் வீட்டுமனை", area: "Pennagaram", price: "₹10 Lakhs", detail: "Plots", post: IG("DgRFXMkzl-2"), date: "Nov 27" },
  { id: 2, type: "farm", band: "request", status: "sale", scene: "land", title: "40 Cent Agricultural Land", ta: "40 சென்ட் விவசாய நிலம்", area: null, price: "On request", detail: "40 Cents", post: IG("DgL7bOBMa4k"), date: "Nov 25" },
  { id: 3, type: "house", band: "rent", status: "rent", scene: "keys", title: "2 BHK Ground Floor House", ta: "2 BHK தரை தளம் வீடு (வாடகை)", area: "Nelli Nagar", price: "₹10,000 / month", detail: "Opp. Dharmapuri Railway Station", post: IG("DgJh4eBTz8q", false), date: "Nov 24" },
  { id: 4, type: "commercial", band: "request", status: "sale", scene: "build", title: "Commercial Land For Sale", ta: "வணிக நிலம் விற்பனைக்கு", area: null, price: "On request", detail: "Road access · Clear documents", post: IG("DgGx1afBZpK"), date: "Nov 23" },
  { id: 5, type: "plot", band: "sqft", status: "sale", scene: "survey", title: "22 Cent Land at ₹300 / sq ft", ta: "சதுர அடி ₹300 மட்டுமே", area: null, price: "₹300 / sq ft", detail: "22 Cents", post: IG("DgBoPv2Brkr"), date: "Nov 21" },
  { id: 6, type: "plot", band: "request", status: "sale", scene: "survey", title: "1,144 sq ft Land For Sale", ta: "1,144 சதுர அடி நிலம்", area: null, price: "On request", detail: "1,144 sq ft", post: IG("Df8erkUh0mh"), date: "Nov 19" },
  { id: 7, type: "plot", band: "lakh", status: "sale", scene: "survey", title: "Plots from ₹9 Lakhs", ta: "9 லட்சத்தில் வீட்டுமனை", area: null, price: "₹9 Lakhs", detail: "Plots", post: IG("Df3VHNshnWH"), date: "Nov 17" },
  { id: 8, type: "house", band: "request", status: "sale", scene: "keys", title: "Budget-Friendly House For Sale", ta: "பட்ஜெட்டுக்கு ஏற்ற வீடு", area: null, price: "Low price", detail: "Ready house", post: IG("DfyLjUzBwiq"), date: "Nov 15" },
  { id: 9, type: "plot", band: "request", status: "sale", scene: "survey", title: "Plots in the VIP Area", ta: "VIP ஏரியாவில் பிளாட்டுகள்", area: null, price: "On request", detail: "Plots", post: IG("DftB4p8B87V"), date: "Nov 13" },
  { id: 10, type: "plot", band: "request", status: "sale", scene: "survey", title: "North-Facing Plot near Bus Stand", ta: "வடக்கு திசை பிளாட்", area: null, price: "On request", detail: "150 ft from bus stand", post: IG("Dfn4XxIBY0j"), date: "Nov 11" },
  { id: 11, type: "plot", band: "sqft", status: "sale", scene: "survey", title: "North-Facing Plot, Pennagaram Bypass", ta: "வடக்கு பார்த்த வீட்டுமனை", area: "Chinnathadangam", price: "₹2,200 / sq ft", detail: "1,500 sq ft", post: IG("DfmDZW_TtBR", false), date: "Nov 11" },
  { id: 12, type: "plot", band: "request", status: "sale", scene: "survey", title: "Plot For Sale in Krishnagiri", ta: "கிருஷ்ணகிரியில் பிளாட் விற்பனைக்கு", area: "Krishnagiri", price: "On request", detail: "Plot", post: IG("DgbYMryMOu5"), date: "Dec 2" },
  { id: 13, type: "house", band: "rent", status: "rent", scene: "keys", title: "House For Rent near Pattalamman Koil", ta: "பட்டாளம்மன் கோவில் அருகில் வாடகை வீடு", area: "Dharmapuri", price: "On request", detail: "Near Pattalamman Koil", post: IG("DgY6T8YzOmG", false), date: "Dec 1" },
  { id: 14, type: "plot", band: "request", status: "sale", scene: "survey", title: "2 East-Facing Plots near Collector Bungalow", ta: "கலெக்டர் பங்களா அருகில் 2 வீட்டு மனைகள்", area: "Dharmapuri", price: "On request", detail: "2 plots, east facing", post: IG("DgWTkORTA6T"), date: "Dec 1" },
  { id: 15, type: "house", band: "request", status: "sale", scene: "keys", title: "Budget-Friendly House For Sale", ta: "பட்ஜெட்டுக்கு ஏற்ற வீடு விற்பனைக்கு", area: "Dharmapuri", price: "Low price", detail: "Ready house", post: IG("DfxVFSzT0im", false), date: "Nov 27" },
  { id: 16, type: "commercial", band: "request", status: "sale", scene: "survey", title: "Commercial Land For Sale", ta: "வணிக நிலம் விற்பனைக்கு", area: "Dharmapuri", price: "On request", detail: "Road access", post: IG("Dfiuy0FsTkw"), date: "Nov 24" },
  { id: 17, type: "commercial", band: "rent", status: "rent", scene: "survey", title: "Shop For Rent in Pennagaram", ta: "பென்னாகரத்தில் கடை வாடகைக்கு", area: "Pennagaram", price: "On request", detail: "Commercial shop", post: IG("DfbAUvYMh6c"), date: "Nov 22" },
  { id: 18, type: "plot", band: "request", status: "sale", scene: "survey", title: "1,000 sq ft Plot near New Bus Stand", ta: "பஸ் நிலையம் அருகே 1000 சதுர அடி மனை", area: "Dharmapuri", price: "On request", detail: "1,000 sq ft", post: IG("DfYbjkaMQKn"), date: "Nov 21" },
  { id: 19, type: "house", band: "lakh", status: "sale", scene: "keys", title: "House For Sale at ₹25 Lakhs (DTCP / RERA)", ta: "25 லட்சத்தில் கனவு வீடு", area: "Dharmapuri", price: "₹25 Lakhs", detail: "DTCP & RERA approved", post: IG("DfV20Wlsluc"), date: "Nov 20" },
];

// PLACEHOLDER testimonials: Instagram has no reviews to copy. Replace name/role/text with real client feedback before launch.
export const REVIEWS = [
  { name: "Client name", role: "Plot buyer", text: "Sample review: replace with a real client's words about buying a plot." },
  { name: "Client name", role: "House tenant", text: "Sample review: replace with a real client's words about renting a house." },
  { name: "Client name", role: "Land buyer", text: "Sample review: replace with a real client's words about the site visit." },
];

export const AREAS =[...new Set(LISTINGS.map((l) => l.area).filter(Boolean))];
// Towns offered in the top-bar location chooser, then the smaller areas our listings come from.
// All current listings are in or around Dharmapuri, so choosing "Dharmapuri" shows every listing; the other towns
// show listings as soon as one is tagged with that area in LISTINGS.
export const CITIES = ["Dharmapuri", "Krishnagiri", "Salem", "Hosur"];
// Instagram reels for the Videos section. They are their own list, not tied to the featured properties:
// the admin panel's Reels page replaces this built-in list once at least one reel is added there.
export const REELS = LISTINGS.filter((l) => l.post.includes("/reel/")).map((l) => ({
  id: `b${l.id}`, title: l.title, ta: l.ta, post: l.post, image: `/media/listings/${l.id}.jpg`, scene: l.scene, date: l.date, price: l.price,
}));
export const LOCATIONS =[...CITIES, ...AREAS.filter((a) => !CITIES.includes(a))];

const en = {
  nav: ["Home", "About Us", "Services", "Plots", "How it works", "Videos", "Contact"],
  // Story timeline for About Us. Add a real `year` (e.g. "2016") to any step once the client confirms it; steps without a year show their label.
  timeline: [
    { label: "Our start", title: "Plots around Dharmapuri", text: "City Pin Builders began helping families buy residential plots in and around Dharmapuri." },
    { label: "Growing", title: "More ways to own", text: "We widened to farm land, commercial land, and houses for sale and rent." },
    { label: "Online", title: "Reels people trust", text: "Our plot walkthroughs and reels now reach more than 10K followers on Instagram." },
    { label: "Today", title: "With you at every step", text: "Call or WhatsApp us, visit the land first, and we guide you through to registration." },
  ],
  aboutPoints: [
    "Local knowledge of Dharmapuri and the villages around it",
    "Clear details and documents shared before you decide",
    "Honest guidance from the first call to registration",
  ],
  cta: "Get Property Details",
  kicker: "PLOTS · FARM LAND · HOMES",
  heroA: "Your Dream Plot",
  heroB: "Awaits",
  sub: "Residential plots, farm land and houses in and around Dharmapuri, with clear details and a site visit before you decide.",
  explore: "Explore Properties",
  fType: "Property Type", fLoc: "Location", fPrice: "Price Range", fAnyType: "Any", fAnyLoc: "Any Location", fAnyPrice: "Any Price",
  types: ["Plot", "Farm land", "House", "Commercial"],
  prices: [["lakh", "Plots ₹9–10 Lakhs"], ["sqft", "₹300–₹2,200 per sq ft"], ["rent", "For rent"], ["request", "Price on request"]],
  search: "Search Properties",
  searchShort: "Search",
  chooseLoc: "Choose location", allLoc: "All locations", findTitle: "Find your plot in 3 clicks",
  callUs: "Call us",
  tiles: ["Ready plots", "Future homes on your plot", "Meet City Pin", "Our new layout", "Farm land"],
  playTalk: "Watch: who we are",
  brandKicker: "Who we are", brandTitle: "City Pin Builders Land & Home's",
  brandText: "Plot specialists in and around Dharmapuri. We help families buy land with clear details, a site visit and honest guidance.",
  yearsLabel: "Years in the field", followersLabel: "Instagram followers", listedLabel: "Properties listed", plotsLabel: "Plots sold", familiesLabel: "Happy customers", postsLabel: "Posts & reels",
  howKicker: "How buying works", howTitle: "Buy your plot in 4 simple steps", howSub: "No hidden steps. We stay with you from the first call to registration.", plotToHome: ["Your plot", "Your home", "From an empty plot to the home you build on it"],
  steps: [
    ["Enquiry", "Call or WhatsApp us. Tell us your budget and preferred area."],
    ["Site visit", "We take you to the plot so you can see the land, the road and the surroundings."],
    ["Document check", "We go through the papers together, so you decide with full clarity."],
    ["Registration", "We guide you through registration and hand over your plot."],
  ],
  enqKicker: "Contact us", enqTitle: "Get Property Details", enqSub: "Tell us what you are looking for and we will call you back. You can also call or chat with us directly.",
  callNow: "Call now", chatWa: "Chat on WhatsApp", visitDate: "Preferred visit date (optional)", badPhone: "Please enter a 10-digit phone number.", sendHint: "We will call you back soon.",
  videos: "Watch Our Videos", videosSub: "Shorts and walkthroughs of our latest plots and homes.", viewChannel: "See all on YouTube",
  clear: "Clear",
  trust: [
    ["Clear Documents", "Checked before you buy"],
    ["Road Access", "Easy to reach"],
    ["Honest Price", "Shared up front"],
    ["Site Visit", "See the land first"],
  ],
  featured: "Featured Properties",
  featuredSub: "Fresh from our Instagram. Tap a card to enquire.",
  forSale: "For Sale", forRent: "For Rent",
  none: "No properties match. Try another filter.",
  viewAll: "See all on Instagram",
  reviews: "What Our Clients Say",
  reviewsSub: "Real stories from happy homeowners and investors.",
  insights: "Latest Insights",
  insightsTitle: "Real Estate Tips, Trends & More",
  insightsText: "Stay updated with our latest listings, reels and property news.",
  readBlog: "Read Our Blog",
  readMore: "Read More",
  why: ["City Pin Builders", "Why buy from ", "us"],
  whyText: "We list every property with its details up front, and guide you from the first call to registration.",
  whyDesc: [
    "Land and homes in well-placed locations, with the area and price shown up front.",
    "Plots and commercial land that are easy to reach, with proper road access.",
    "Papers are checked before you buy, so you can invest with confidence.",
    "Honest prices on land and homes that can grow in value over time.",
  ],
  learn: "Contact Us",
  locUnknown: "Location on request",
  aboutKicker: "About City Pin",
  aboutTitle: "Building Dreams, Creating Value",
  aboutText: "City Pin Builders Land & Home's specialises in residential plots around Dharmapuri. We also list farm land, commercial land and houses for sale or rent, and guide you from the first call to registration.",
  stats: ["Instagram Followers", "Properties Listed", "Property Types"],
  story: "Watch Our Reels",
  know: "Know More",
  servicesKicker: "Our Services",
  servicesTitle: "Comprehensive Real Estate Solutions",
  servicesText: "From the first call to the final paperwork, we are with you at every step.",
  exploreServices: "Explore Services",
  services: [
    ["Residential Plots", "From ₹9 Lakhs"],
    ["Farm Land", "Agricultural land by the cent"],
    ["Houses", "For sale and for rent"],
    ["Commercial Land", "Road access, clear documents"],
  ],
  ctaKicker: "Let's Build a Brighter Tomorrow Together",
  ctaTitle: ["Your Next Home. ", "Our Promise."],
  contactUs: "Contact Us",
  contactTitle: "Let's find your place",
  contactSub: "Send us your details and we will call you back.",
  name: "Your name", phone: "Phone number", looking: "I am looking for", message: "Anything else?", send: "Submit",
  enquire: "Enquire on WhatsApp", enquireShort: "Enquire",
  quick: "Quick Links", resources: "Resources", contactCol: "Contact Us", follow: "Follow Us",
  resList: ["Instagram", "Reels", "WhatsApp", "Old Blog", "Contact"],
  newsletter: "Subscribe to Our Newsletter",
  newsSub: "Get the latest updates and property insights.",
  email: "Enter your email",
  whyLink: "Why Choose Us",
  legal: ["Privacy Policy", "Terms & Conditions", "Sitemap"],
  tag: "Dream. Invest. Live Better.",
  rights: "© 2026 City Pin Builders. All Rights Reserved.",
  talk: { kicker: "Watch: who we are", title: "Meet City Pin Builders", sub: "See our plots and hear from us directly. We show you the land, explain the documents and help you decide with confidence.", more: "More videos", soundOff: "Tap for sound", soundOn: "Sound on" },
  owner: {
    kicker: "For owners", heading: "Sell or Rent Your Property", headingSub: "Own a plot, house or land? Send us the details and we will call you.", property: "Property type", kinds: ["Plot", "House", "Farm land", "Commercial", "Other"],
    location: "Location (village / town)", size: "Size (e.g. 1200 sq.ft)",
    badName: "Please enter your name.", failed: "We could not send your details. Please call", thanks: "Thank you! We have your property details and will call you back soon.", again: "Send another property", sending: "Sending…",
    sell: { kicker: "For owners", title: "Sell Your Property", sub: "Have a plot, house or land to sell? Call us and we will take it forward.", price: "Expected price", steps: ["Send us your property details", "We call you and visit the property", "We bring you the right buyer"], wa: "Hello City Pin Builders, I want to sell my property.", button: "Send to sell" },
    rent: { kicker: "For owners", title: "Rent Your Property", sub: "Want to rent out your house, shop or land? Call us and we will take it forward.", price: "Expected monthly rent", steps: ["Send us your property details", "We call you and visit the property", "We bring you the right tenant"], wa: "Hello City Pin Builders, I want to rent out my property.", button: "Send to rent" },
  },
};

const ta = {
  nav: ["முகப்பு", "எங்களைப் பற்றி", "சேவைகள்", "மனைகள்", "எப்படி வாங்குவது", "வீடியோக்கள்", "தொடர்பு"],
  timeline: [
    { label: "தொடக்கம்", title: "தர்மபுரி சுற்றுவட்டார மனைகள்", text: "தர்மபுரி மற்றும் சுற்றுவட்டாரத்தில் குடும்பங்கள் வீட்டு மனை வாங்க City Pin Builders உதவத் தொடங்கியது." },
    { label: "வளர்ச்சி", title: "சொந்தமாக்க பல வழிகள்", text: "விவசாய நிலம், வணிக நிலம், வீடுகள் விற்பனை மற்றும் வாடகைக்கும் விரிவாக்கினோம்." },
    { label: "ஆன்லைன்", title: "மக்கள் நம்பும் ரீல்ஸ்", text: "எங்கள் மனை வீடியோக்கள் Instagram-இல் 10K-க்கும் மேற்பட்டோரை சென்றடைகின்றன." },
    { label: "இன்று", title: "ஒவ்வொரு படியிலும் உங்களுடன்", text: "அழையுங்கள் அல்லது வாட்ஸ்அப் செய்யுங்கள், நிலத்தை முதலில் பாருங்கள், பதிவு வரை வழிகாட்டுவோம்." },
  ],
  aboutPoints: [
    "தர்மபுரி மற்றும் சுற்றுவட்டார கிராமங்கள் பற்றிய உள்ளூர் அறிவு",
    "முடிவுக்கு முன் தெளிவான விவரங்கள், ஆவணங்கள்",
    "முதல் அழைப்பிலிருந்து பதிவு வரை நேர்மையான வழிகாட்டல்",
  ],
  cta: "சொத்து விவரங்கள் பெற",
  kicker: "மனைகள் · விவசாய நிலம் · வீடுகள்",
  heroA: "உங்கள் கனவு மனை",
  heroB: "காத்திருக்கிறது",
  sub: "தர்மபுரி மற்றும் சுற்றுவட்டாரத்தில் வீட்டு மனைகள், விவசாய நிலம், வீடுகள். தெளிவான விவரங்கள், முடிவுக்கு முன் நேரில் பார்வை.",
  explore: "சொத்துகளைப் பாருங்கள்",
  fType: "சொத்து வகை", fLoc: "இடம்", fPrice: "விலை வரம்பு", fAnyType: "எதுவும்", fAnyLoc: "எந்த இடமும்", fAnyPrice: "எந்த விலையும்",
  types: ["மனை", "விவசாய நிலம்", "வீடு", "வணிக நிலம்"],
  prices: [["lakh", "மனை ₹9–10 லட்சம்"], ["sqft", "சதுர அடி ₹300–₹2,200"], ["rent", "வாடகைக்கு"], ["request", "விலை கேட்டு"]],
  search: "தேடுங்கள்",
  searchShort: "தேடு",
  chooseLoc: "இடத்தைத் தேர்வு செய்க", allLoc: "அனைத்து இடங்கள்", findTitle: "3 கிளிக்கில் உங்கள் மனையைக் கண்டறியுங்கள்",
  callUs: "அழையுங்கள்",
  tiles: ["தயார் மனைகள்", "உங்கள் மனையில் எதிர்கால வீடுகள்", "City Pin-ஐ அறிந்து கொள்ளுங்கள்", "எங்கள் புதிய லேஅவுட்", "விவசாய நிலம்"],
  playTalk: "பாருங்கள்: நாங்கள் யார்",
  brandKicker: "நாங்கள் யார்", brandTitle: "City Pin Builders Land & Home's",
  brandText: "தர்மபுரி சுற்றுவட்டாரத்தில் மனை விற்பனை நிபுணர்கள். தெளிவான விவரங்கள், நேரடி பார்வை, நேர்மையான வழிகாட்டல்.",
  yearsLabel: "ஆண்டுகள் அனுபவம்", followersLabel: "Instagram பின்தொடர்பவர்கள்", listedLabel: "பட்டியலிட்ட சொத்துகள்", plotsLabel: "விற்ற மனைகள்", familiesLabel: "மகிழ்ச்சியான குடும்பங்கள்", postsLabel: "பதிவுகள் & ரீல்ஸ்",
  howKicker: "எப்படி வாங்குவது", howTitle: "4 எளிய படிகளில் உங்கள் மனையை வாங்குங்கள்", howSub: "மறைவான படிகள் இல்லை. முதல் அழைப்பிலிருந்து பதிவு வரை உங்களுடன்.", plotToHome: ["உங்கள் மனை", "உங்கள் வீடு", "காலி மனையிலிருந்து நீங்கள் கட்டும் வீடு வரை"],
  steps: [
    ["விசாரணை", "அழையுங்கள் அல்லது வாட்ஸ்அப் செய்யுங்கள். பட்ஜெட், விரும்பும் இடம் சொல்லுங்கள்."],
    ["நேரடி பார்வை", "நிலம், சாலை, சுற்றுப்புறத்தை நேரில் பார்க்க அழைத்துச் செல்வோம்."],
    ["ஆவணச் சரிபார்ப்பு", "ஆவணங்களை சேர்ந்து பார்ப்போம். தெளிவாக முடிவெடுங்கள்."],
    ["பதிவு", "பதிவில் வழிகாட்டி, மனையை உங்களிடம் ஒப்படைப்போம்."],
  ],
  enqKicker: "தொடர்பு", enqTitle: "சொத்து விவரங்களைப் பெறுங்கள்", enqSub: "உங்கள் தேவையைச் சொல்லுங்கள், நாங்கள் அழைப்போம். நேரடியாக அழைக்கலாம் அல்லது வாட்ஸ்அப் செய்யலாம்.",
  callNow: "இப்போது அழைக்க", chatWa: "வாட்ஸ்அப்பில் பேச", visitDate: "விரும்பும் பார்வை தேதி (விருப்பம்)", badPhone: "10 இலக்க தொலைபேசி எண்ணை உள்ளிடுங்கள்.", sendHint: "உங்கள் விவரங்களுடன் வாட்ஸ்அப் திறக்கும்.",
  videos: "எங்கள் வீடியோக்கள்", videosSub: "எங்கள் புதிய மனைகள், வீடுகளின் ரீல்ஸ்.", viewChannel: "Instagram-இல் அனைத்தும்",
  clear: "அழி",
  trust: [
    ["தெளிவான ஆவணங்கள்", "வாங்கும் முன் சரிபார்ப்பு"],
    ["சாலை வசதி", "எளிதில் அடையலாம்"],
    ["நேர்மையான விலை", "முன்பே தெரியும்"],
    ["நேரடி பார்வை", "நிலத்தை முதலில் பாருங்கள்"],
  ],
  featured: "சிறப்பு சொத்துகள்",
  featuredSub: "எங்கள் Instagram-இலிருந்து புதியவை. கார்டைத் தொடுங்கள்.",
  forSale: "விற்பனைக்கு", forRent: "வாடகைக்கு",
  none: "பொருந்தும் சொத்துகள் இல்லை.",
  viewAll: "Instagram-இல் காண",
  reviews: "வாடிக்கையாளர்கள் சொல்வது",
  reviewsSub: "மகிழ்ச்சியான குடும்பங்களின் அனுபவங்கள்.",
  insights: "சமீபத்திய தகவல்கள்",
  insightsTitle: "ரியல் எஸ்டேட் குறிப்புகள் & மேலும்",
  insightsText: "எங்கள் புதிய பட்டியல்கள், ரீல்ஸ், சொத்து செய்திகள்.",
  readBlog: "வலைப்பதிவு",
  readMore: "மேலும் படிக்க",
  why: ["City Pin Builders", "எங்களிடம் ஏன் ", "வாங்க வேண்டும்"],
  whyText: "ஒவ்வொரு சொத்தின் விவரங்களையும் முன்பே தருகிறோம். முதல் அழைப்பிலிருந்து பதிவு வரை வழிகாட்டுகிறோம்.",
  whyDesc: [
    "சிறந்த இடங்களில் நிலம், வீடுகள். இடமும் விலையும் முன்பே தெரியும்.",
    "எளிதில் அடையக்கூடிய மனை, வணிக நிலம். சரியான சாலை வசதி.",
    "வாங்கும் முன் ஆவணங்கள் சரிபார்ப்பு. நம்பிக்கையுடன் முதலீடு செய்யுங்கள்.",
    "நேர்மையான விலை. காலப்போக்கில் மதிப்பு உயரும் நிலம், வீடு.",
  ],
  learn: "தொடர்பு",
  locUnknown: "இடம் கேட்டு அறிக",
  aboutKicker: "City Pin பற்றி",
  aboutTitle: "கனவுகளை உருவாக்கி மதிப்பைப் பெருக்குகிறோம்",
  aboutText: "தர்மபுரி சுற்றுவட்டாரத்தில் வீட்டு மனைகள் எங்கள் சிறப்பு. விவசாய நிலம், வணிக நிலம், வீடுகள் விற்பனை மற்றும் வாடகைக்கும் உதவுகிறோம்.",
  stats: ["Instagram பின்தொடர்பவர்கள்", "பட்டியலிட்ட சொத்துகள்", "சொத்து வகைகள்"],
  story: "எங்கள் ரீல்ஸ்",
  know: "மேலும் அறிக",
  servicesKicker: "எங்கள் சேவைகள்",
  servicesTitle: "முழுமையான ரியல் எஸ்டேட் தீர்வுகள்",
  servicesText: "முதல் அழைப்பிலிருந்து ஆவணங்கள் வரை உங்களுடன்.",
  exploreServices: "சேவைகள்",
  services: [
    ["குடியிருப்பு மனைகள்", "₹9 லட்சம் முதல்"],
    ["விவசாய நிலம்", "சென்ட் கணக்கில்"],
    ["வீடுகள்", "விற்பனை மற்றும் வாடகை"],
    ["வணிக நிலம்", "சாலை வசதி, தெளிவான ஆவணம்"],
  ],
  ctaKicker: "ஒன்றாக ஒளிமயமான நாளை அமைப்போம்",
  ctaTitle: ["உங்கள் அடுத்த வீடு. ", "எங்கள் உறுதி."],
  contactUs: "தொடர்பு கொள்ளுங்கள்",
  contactTitle: "உங்கள் இடத்தைத் தேடுவோம்",
  contactSub: "செய்தி அனுப்புங்கள். வாட்ஸ்அப்பில் திறக்கும்.",
  name: "உங்கள் பெயர்", phone: "தொலைபேசி எண்", looking: "நான் தேடுவது", message: "வேறு ஏதேனும்?", send: "வாட்ஸ்அப்பில் அனுப்பு",
  enquire: "வாட்ஸ்அப்பில் கேளுங்கள்", enquireShort: "விசாரிக்க",
  quick: "விரைவு இணைப்புகள்", resources: "வளங்கள்", contactCol: "தொடர்பு", follow: "பின்தொடருங்கள்",
  resList: ["Instagram", "ரீல்ஸ்", "WhatsApp", "பழைய வலைப்பதிவு", "தொடர்பு"],
  newsletter: "செய்திமடலுக்குப் பதிவு செய்க",
  newsSub: "புதிய தகவல்கள், சொத்து விவரங்கள் பெறுங்கள்.",
  email: "மின்னஞ்சல் முகவரி",
  whyLink: "ஏன் நாங்கள்",
  legal: ["தனியுரிமை", "விதிமுறைகள்", "தளவரைபடம்"],
  tag: "கனவு. முதலீடு. சிறப்பாக வாழ்.",
  rights: "© 2026 City Pin Builders. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  talk: { kicker: "பாருங்கள்: நாங்கள் யார்", title: "City Pin Builders-ஐ சந்தியுங்கள்", sub: "எங்கள் மனைகளைப் பாருங்கள், எங்களிடமிருந்தே கேளுங்கள். நிலத்தைக் காட்டி, ஆவணங்களை விளக்கி, நம்பிக்கையுடன் முடிவெடுக்க உதவுகிறோம்.", more: "மேலும் வீடியோக்கள்", soundOff: "ஒலி கேட்க", soundOn: "ஒலி உள்ளது" },
  owner: {
    kicker: "உரிமையாளர்களுக்கு", heading: "உங்கள் சொத்தை விற்க / வாடகைக்கு விட", headingSub: "மனை, வீடு அல்லது நிலம் உள்ளதா? விவரங்களை அனுப்புங்கள், நாங்கள் அழைக்கிறோம்.", property: "சொத்து வகை", kinds: ["மனை", "வீடு", "விவசாய நிலம்", "வணிகச் சொத்து", "மற்றவை"],
    location: "இடம் (ஊர் / நகரம்)", size: "அளவு (எ.கா. 1200 ச.அடி)",
    badName: "உங்கள் பெயரை உள்ளிடவும்.", failed: "விவரங்களை அனுப்ப முடியவில்லை. தயவுசெய்து அழைக்கவும்", thanks: "நன்றி! உங்கள் சொத்து விவரங்கள் கிடைத்தன. விரைவில் உங்களை அழைக்கிறோம்.", again: "மற்றொரு சொத்தை அனுப்ப", sending: "அனுப்பப்படுகிறது…",
    sell: { kicker: "உரிமையாளர்களுக்கு", title: "உங்கள் சொத்தை விற்க", sub: "மனை, வீடு அல்லது நிலத்தை விற்க வேண்டுமா? எங்களை அழையுங்கள், மீதியை நாங்கள் பார்த்துக்கொள்கிறோம்.", price: "எதிர்பார்க்கும் விலை", steps: ["உங்கள் சொத்து விவரங்களை அனுப்புங்கள்", "நாங்கள் அழைத்து சொத்தைப் பார்வையிடுகிறோம்", "சரியான வாங்குபவரை அழைத்து வருகிறோம்"], wa: "வணக்கம் City Pin Builders, என் சொத்தை விற்க விரும்புகிறேன்.", button: "விற்பனைக்கு அனுப்பு" },
    rent: { kicker: "உரிமையாளர்களுக்கு", title: "உங்கள் சொத்தை வாடகைக்கு விட", sub: "வீடு, கடை அல்லது நிலத்தை வாடகைக்கு விட வேண்டுமா? எங்களை அழையுங்கள், மீதியை நாங்கள் பார்த்துக்கொள்கிறோம்.", price: "எதிர்பார்க்கும் மாத வாடகை", steps: ["உங்கள் சொத்து விவரங்களை அனுப்புங்கள்", "நாங்கள் அழைத்து சொத்தைப் பார்வையிடுகிறோம்", "சரியான வாடகைதாரரை அழைத்து வருகிறோம்"], wa: "வணக்கம் City Pin Builders, என் சொத்தை வாடகைக்கு விட விரும்புகிறேன்.", button: "வாடகைக்கு அனுப்பு" },
  },
};

export const T = { en, ta: { ...en, ...ta } };

export const waLink = (text, number = CONTACT.whatsapp) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
