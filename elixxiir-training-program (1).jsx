import { useState } from "react";

const BRAND = {
  gold: "#C9A84C", goldDark: "#8B6914", obsidian: "#0D0D0D",
  charcoal: "#1A1A1A", graphite: "#2E2E2E", ash: "#8A8A8A",
  pearl: "#F5F3EF", white: "#FFFFFF", roseGold: "#B76E79",
  sage: "#6B8C7D", slate: "#5A6A7A",
  correct: "#4CAF50", wrong: "#E53935", unanswered: "#2E2E2E"
};

const teams = [
  { id: "hair", label: "Hairstylists", icon: "✂️", color: BRAND.gold },
  { id: "skin", label: "Skin Care", icon: "✨", color: BRAND.roseGold },
  { id: "nail", label: "Nail Artists", icon: "💅", color: BRAND.sage },
  { id: "mgmt", label: "Management", icon: "📋", color: BRAND.slate },
];

const quizData = {
  hair: [
    {
      questions: [
        { q: "What developer strength is used for a 1–2 level lift?", options: ["10 vol", "20 vol", "30 vol", "40 vol"], answer: 1 },
        { q: "Which system does L'Oréal INOA use that eliminates ammonia?", options: ["ODS Technology", "Bond Multiplier", "SmartBond", "ColorSync"], answer: 0 },
        { q: "A client has Level 4 hair and wants Level 7. How many levels of lift is that?", options: ["2 levels", "3 levels", "4 levels", "5 levels"], answer: 1 },
        { q: "Warm tonal families include which of the following?", options: ["Ash, Silver, Violet", "Gold, Copper, Red", "Blue, Green, Pearl", "Beige, Champagne, Platinum"], answer: 1 },
        { q: "Patch test must be done how many hours before a colour service?", options: ["12 hours", "24 hours", "48 hours", "72 hours"], answer: 2 },
        { q: "Which developer is NEVER used for toning or glossing services?", options: ["10 vol", "20 vol", "30 vol", "40 vol"], answer: 3 },
        { q: "Wella Koleston Perfect ME+ is known for reducing which risk?", options: ["Colour fading", "PPD allergic reactions", "Brassiness", "Grey coverage failure"], answer: 1 },
        { q: "A '7/3' Wella shade code means?", options: ["Level 7, Golden tone", "Level 3, Natural", "7 parts colour, 3 parts developer", "Shade 7 from range 3"], answer: 0 },
        { q: "Which of these is the correct mixing ratio for most Wella Koleston shades?", options: ["1:1", "1:1.5", "1:2", "2:1"], answer: 2 },
        { q: "COSHH stands for?", options: ["Control of Substances Hazardous to Health", "Chemical Operations Safety & Hygiene Handbook", "Colour Operations Standard Handling Handbook", "None of the above"], answer: 0 },
      ]
    },
    {
      questions: [
        { q: "Balayage is a French word meaning?", options: ["To paint", "To sweep", "To lighten", "To blend"], answer: 1 },
        { q: "Foilyage differs from open-air balayage because?", options: ["It uses no bleach", "Foils create more heat = more lift", "It's only for dark hair", "It removes brassiness faster"], answer: 1 },
        { q: "What grit sandpaper-style backcombing creates the best balayage blend?", options: ["Backcombing the root area before sweeping", "Applying colour to soaking wet hair", "Using 40vol developer always", "Skipping base colour first"], answer: 0 },
        { q: "For a seamless root melt, which technique is used at the root zone?", options: ["Full saturation at root", "Feathering/blending with a brush tip", "Applying toner first", "Leaving 3cm root gap always"], answer: 1 },
        { q: "Schwarzkopf BlondMe bleach is best known for?", options: ["Fastest lift speed", "Integrated bond protection during lightening", "No mixing required", "Single-use sachets"], answer: 1 },
        { q: "A client with very fine hair needs balayage. You should:", options: ["Use 40vol for speed", "Use fewer, more strategic sections", "Start from the roots", "Apply to wet hair to dilute strength"], answer: 1 },
        { q: "Canvas preparation before balayage means?", options: ["Applying a primer spray", "Pre-lightening the hair if it is too dark for direct balayage", "Cutting the hair first always", "Adding filler colour"], answer: 1 },
        { q: "The 'money piece' in balayage refers to?", options: ["The most expensive part of the service", "Face-framing highlights at the front sections", "The final toning step", "The tip lightening technique"], answer: 1 },
        { q: "Open-air balayage processing time is approximately?", options: ["5–10 mins", "15–20 mins", "30–45 mins", "60–90 mins"], answer: 2 },
        { q: "Which hair type is MOST challenging for balayage?", options: ["Fine, straight hair", "Thick, coarse, resistant hair", "Highlighted hair", "Short pixie cuts"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Olaplex works by repairing which type of bond in hair?", options: ["Hydrogen bonds", "Disulfide bonds", "Peptide bonds", "Salt bonds"], answer: 1 },
        { q: "K18 Leave-In Molecular Repair Mask targets?", options: ["Disulfide bonds only", "Keratin chains and disulfide bonds", "Hair cuticle sealing only", "Scalp microbiome"], answer: 1 },
        { q: "Olaplex No.1 is used?", options: ["At home by client", "Mixed into colour/bleach in salon", "As a standalone treatment after colour", "As a shampoo replacement"], answer: 1 },
        { q: "K18 protocol requires leaving the mask on for?", options: ["1 minute", "4 minutes", "10 minutes", "20 minutes"], answer: 1 },
        { q: "Which Olaplex product is the client's at-home weekly treatment?", options: ["No.2", "No.3", "No.4", "No.6"], answer: 1 },
        { q: "Bond builders CANNOT reverse which type of damage?", options: ["Chemical damage", "Heat damage (structural breakage)", "Mechanical (brushing) damage", "All damage is reversible"], answer: 1 },
        { q: "How do you identify bond damage during a consultation?", options: ["Hair feels rough and dry only", "Hair stretches and does not spring back, snaps easily", "Client says hair feels 'heavy'", "Hair is shiny but weak"], answer: 1 },
        { q: "When added to bleach, Olaplex No.1 allows for?", options: ["Faster processing time", "Safer lift with reduced breakage risk", "Higher developer strength with no risk", "Permanent wave to hold longer"], answer: 1 },
        { q: "Olaplex No.4 Bond Maintenance Shampoo is classified as?", options: ["A protein treatment", "A clarifying shampoo", "A bond-maintaining retail shampoo", "A scalp treatment"], answer: 2 },
        { q: "The best way to present K18 as an upsell is?", options: ["Tell clients it replaces conditioner", "Demonstrate the 4-min treatment and show before/after feel", "Only recommend it for very damaged hair", "Include it silently without charging"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Kérastase Nutritive range is designed for?", options: ["Oily scalp", "Dry to very dry hair", "Colour-treated blonde hair", "Thinning hair"], answer: 1 },
        { q: "Kérastase Blond Absolu is formulated specifically for?", options: ["Dark hair strengthening", "Lightened, highlighted, blonde hair", "Scalp sensitivity", "Curly hair definition"], answer: 1 },
        { q: "The Kérastase Resistance range targets?", options: ["Dandruff", "Weakened, over-processed hair", "Fine, flat hair", "Frizzy hair"], answer: 1 },
        { q: "In a Kérastase consultation, the FIRST step is?", options: ["Recommending a product", "Diagnosing scalp type and hair fibre condition", "Mentioning the price", "Doing a porosity test"], answer: 1 },
        { q: "The most effective way to move from service to retail close is?", options: ["Ask if they want to buy anything at checkout", "Prescribe homecare during the service explaining why each product is needed", "Leave products on the station and wait", "Hand them a catalogue"], answer: 1 },
        { q: "Kérastase Initialiste is used for?", options: ["Scalp stimulation and hair growth", "Deep conditioning", "Colour protection", "Anti-dandruff"], answer: 0 },
        { q: "A client with a dry scalp AND dry hair lengths needs which Kérastase range?", options: ["Specifique for scalp + Nutritive for lengths", "Nutritive for both", "Resistance for both", "Blond Absolu for scalp"], answer: 0 },
        { q: "Prescription card completion after every service helps the salon with?", options: ["COSHH compliance", "Tracking client preferences, improving retention and enabling any stylist to serve them next visit", "Inventory management only", "Social media content"], answer: 1 },
        { q: "Which phrase best opens the retail conversation without being pushy?", options: ["'Do you want to buy something today?'", "'I noticed your hair needs X — this is exactly what I used today and why it worked'", "'We have a sale on this week'", "'Most people buy this'"], answer: 1 },
        { q: "Kérastase Genesis range is designed for?", options: ["Curly hair", "Hair prone to falling due to breakage and mechanical damage", "Scalp oiliness", "Highlighted hair"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "For a North Indian bridal updo, which technique creates the most secure foundation?", options: ["Teasing/backcombing the base sections", "Applying strong hold spray first only", "Using extensions only", "Blow-drying straight before pinning"], answer: 0 },
        { q: "Gajra is traditionally worn by?", options: ["North Indian brides only", "South Indian brides primarily, now pan-India", "West Indian brides only", "International bridal looks"], answer: 1 },
        { q: "For Indian climate (humidity), which setting product is best for an all-day bridal style?", options: ["Light shine serum", "Flexible hold mousse", "Strong-hold lacquer/hairspray + anti-humidity spray", "Leave-in conditioner"], answer: 2 },
        { q: "A bridal appointment typically requires how much time for hair (updo + finishing)?", options: ["30–45 mins", "1–1.5 hours", "2–3 hours", "4+ hours for hair alone"], answer: 1 },
        { q: "Heat styling tools — for long-lasting bridal waves, which temperature range is safest?", options: ["100–120°C", "150–160°C", "180–200°C", "220°C+"], answer: 1 },
        { q: "A bridal consultation should happen?", options: ["On the wedding day", "1–2 days before", "At least 2–4 weeks before with a trial run", "Same week as wedding"], answer: 2 },
        { q: "Fresh flower integration in bridal hair requires?", options: ["Wiring flowers for longevity", "Pinning flowers directly into loose hair", "Applying flowers only at the end, no prep", "Using silk flowers as substitutes always"], answer: 0 },
        { q: "The correct approach to a veil attachment is?", options: ["Pin into the updo base before adding flowers", "Clip onto finished style at the very end", "Sew into hair for security", "Use glue dots for fast service"], answer: 0 },
        { q: "A 'trial run' appointment benefits the salon because?", options: ["It adds no revenue", "It confirms the look, avoids day-of surprises, and enables upselling of additional services", "It is only for the bride's peace of mind", "Trials are optional and rarely done"], answer: 1 },
        { q: "Setting spray should be applied in Indian conditions?", options: ["Before curling/waving", "After every layer and as final seal", "Only at the very end", "It is unnecessary in humid climates"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "The 2025 global hair trend 'Undone Chic' refers to?", options: ["Over-styled, structured looks", "Effortless, textured, low-manipulation styles", "Sleek, flat-ironed finishes", "Heavily volumised blowouts"], answer: 1 },
        { q: "Which tool creates 'Wet Look' hair that is trending globally?", options: ["Curling iron + hairspray", "Pomade, gel or serum applied to damp hair and left to dry", "Straightener at high heat", "Diffuser attachment"], answer: 1 },
        { q: "Micro-fringes (baby bangs) are best suited for which face shape?", options: ["All face shapes equally", "Oval and heart-shaped faces primarily", "Round and square faces always", "Only works on straight hair"], answer: 1 },
        { q: "When translating runway trends for Indian clients, the most important adaptation is?", options: ["Making the colour brighter", "Adjusting for skin tone undertones, texture of Indian hair, and lifestyle wearability", "Always recreating exactly as seen on the runway", "Only using Indian models as reference"], answer: 1 },
        { q: "The best platform for showcasing trend-inspired salon work in India currently is?", options: ["Facebook", "Instagram Reels + Pinterest", "LinkedIn", "Twitter/X"], answer: 1 },
        { q: "'Bronde' describes which colour result?", options: ["Bright blonde with orange tones", "A warm blend between brunette and blonde", "Dark brown with red reflects", "Platinum with beige tones"], answer: 1 },
        { q: "K-Beauty's influence on Indian salon hair trends in 2025 is most visible in?", options: ["Afro textured styles", "Glass hair, scalp care, and ultra-glossy finishes", "Braided styles", "Vibrant fashion colours"], answer: 1 },
        { q: "To present trends during a client consultation, you should?", options: ["Show images and ask them to pick one", "Show 3 curated images relevant to their hair type and discuss which is most achievable for them", "Never show images, describe verbally only", "Only show images if client asks"], answer: 1 },
        { q: "India's festive bridal hair colour trend for 2025 is?", options: ["Icy platinum blonde", "Warm balayage — bronde, copper, golden tones for Indian skin tones", "Jet black always", "Blue-black with violet shimmer"], answer: 1 },
        { q: "'Sculpted waves' as a trend means?", options: ["Natural, beachy loose waves", "Defined, finger-wave-inspired set waves with longevity", "Random heat-curled waves", "Overnight braid waves"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "FORM consultation stands for?", options: ["Features, Options, Results, Maintenance", "Feel, Outcome, Reality, Maintain", "Find, Observe, Recommend, Monitor", "Finish, Offer, Rebook, Market"], answer: 1 },
        { q: "When a client asks for a colour correction, the FIRST step is?", options: ["Start bleaching immediately", "Set a realistic timeline and expectation — often multiple sessions", "Refuse if hair is too dark", "Quote a price before assessing"], answer: 1 },
        { q: "Upsell language that works best is?", options: ["'This is our most expensive treatment'", "'I recommend this specifically for you because I noticed X during your service'", "'Everyone is getting this done'", "'It's on offer this week'"], answer: 1 },
        { q: "A client is unhappy with their colour result. Your FIRST action is?", options: ["Offer a full refund immediately", "Get defensive and explain what you did correctly", "Listen fully, acknowledge their feeling, then assess options calmly", "Ask them to come back another day"], answer: 2 },
        { q: "The consultation close — what is the final thing you should always do before a client leaves?", options: ["Ask how they'll pay", "Rebook their next appointment, prescribe homecare, and ensure they're happy", "Say goodbye and move to the next client", "Take a photo of the result"], answer: 1 },
        { q: "Average ticket value (ATV) is most increased by?", options: ["Reducing prices", "Adding service add-ons identified during consultation", "Speeding up service time", "Offering discounts"], answer: 1 },
        { q: "A client says 'I'll just buy the products online.' The best response is?", options: ["'OK, that's fine!'", "'Our prices are the same online'", "'When you buy here, I can show you exactly how to use it for your specific hair — and you get my ongoing advice'", "'We can't help you if you buy elsewhere'"], answer: 2 },
        { q: "De-escalation means?", options: ["Reducing the price of a service", "Calming a tense situation by staying composed, listening and problem-solving", "Ending the appointment early", "Involving the manager immediately always"], answer: 1 },
        { q: "What is the main goal of a consultation BEFORE starting any chemical service?", options: ["To fill time before mixing colour", "To establish history, assess hair condition, align on outcome, and agree on a plan", "To sell retail products", "To confirm payment method"], answer: 1 },
        { q: "A structured consultation on average increases the client bill by?", options: ["5%", "10%", "28%", "50%"], answer: 2 },
      ]
    },
    {
      questions: [
        { q: "The minimum pass score for Elixxiir knowledge checks is?", options: ["50%", "60%", "70%", "80%"], answer: 2 },
        { q: "A 'peer skill-share' session requires each stylist to?", options: ["Watch a video alone", "Teach one technique they excel in to the rest of the team", "Sit an exam together", "Only observe a senior stylist"], answer: 1 },
        { q: "The Elixxiir 'Level 1 Certified' badge is awarded after?", options: ["Completing Week 1 only", "Completing all 8 weeks of the cycle with 70%+ scores", "Passing the quiz in Week 8 only", "Working at Elixxiir for 6 months"], answer: 1 },
        { q: "A training passport at Elixxiir tracks?", options: ["Hours worked only", "Quiz scores, practical submissions, and manager observation results across all modules", "Only attendance records", "Retail sales only"], answer: 1 },
        { q: "Which of the following is a core purpose of the 8-week rolling cycle?", options: ["To replace HR reviews", "To maintain consistent skill standards across all current and future Elixxiir outlets", "To reduce staffing levels", "For marketing purposes only"], answer: 1 },
        { q: "A personal development goal at the end of Week 8 should be?", options: ["Vague and aspirational only", "Specific, measurable and tied to next cycle's focus area", "Set by the owner only", "Optional for senior staff"], answer: 1 },
        { q: "What happens if a stylist scores below 70% on a quiz?", options: ["They are dismissed", "They must re-attempt before the next week begins", "They skip the module", "Score is ignored if practical is good"], answer: 1 },
        { q: "A '40-question cumulative quiz' in Week 8 draws from?", options: ["Only Week 7 content", "All 7 previous weeks' themes", "Random general knowledge", "Product catalogues only"], answer: 1 },
        { q: "Re-attempting the weakest module is encouraged because?", options: ["It fills time", "Revisiting weak areas converts knowledge gaps into lasting competence", "It is mandatory for all staff regardless", "It increases the quiz average artificially"], answer: 1 },
        { q: "What is the Elixxiir training program's ultimate goal for new outlets?", options: ["Reduce training costs", "Ensure every new outlet opens with a team meeting the same certified standard", "Replace brand training from product companies", "Limit training to senior staff only"], answer: 1 },
      ]
    },
  ],
  skin: [
    {
      questions: [
        { q: "The Fitzpatrick Scale classifies skin based on?", options: ["Age and gender", "Response to UV light and melanin level", "Hydration levels", "Skin thickness"], answer: 1 },
        { q: "Most Indian skin falls within which Fitzpatrick types?", options: ["Types I–II", "Types III–V", "Types V–VI only", "Types I–III"], answer: 1 },
        { q: "Dehydrated skin is different from dry skin because?", options: ["Dehydrated is a skin type; dry is a condition", "Dehydrated lacks water (temporary condition); dry lacks oil (skin type)", "They are the same", "Dehydrated skin is always flaky"], answer: 1 },
        { q: "Dermalogica Face Mapping divides the face into how many zones?", options: ["5", "10", "14", "20"], answer: 2 },
        { q: "A skin contraindication means?", options: ["The client needs more product", "A condition that prevents or limits the safe delivery of a treatment", "Client is allergic to fragrance", "Skin is too oily for treatment"], answer: 1 },
        { q: "Combination skin is characterised by?", options: ["Oiliness across the entire face", "Dryness across the entire face", "Oily T-zone with dry or normal cheeks", "Even hydration with occasional breakouts"], answer: 2 },
        { q: "The Fitzpatrick Type VI skin has which characteristic?", options: ["Burns easily, never tans", "Rarely burns, deeply pigmented, highest melanin", "Moderate tanning, occasional burns", "Very sensitive to UV always"], answer: 1 },
        { q: "A patch test for a new product should be done?", options: ["On the forehead", "Behind the ear or inner arm 24–48 hrs before treatment", "Directly on the face first", "Only if client has known allergies"], answer: 1 },
        { q: "Sensitised skin is?", options: ["A permanent skin type", "A temporary reactive state triggered by environment, products, or stress", "Only caused by allergies", "Always red and inflamed permanently"], answer: 1 },
        { q: "The primary goal of Dermalogica's consultation model is?", options: ["To sell retail products", "To diagnose accurately and customise each treatment", "To determine skin age", "To recommend the most expensive range"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "The double cleanse method means?", options: ["Cleansing twice with the same product", "First cleanse removes makeup/SPF; second cleanse addresses skin type", "Using a cleanser and toner together", "Cleansing morning and night"], answer: 1 },
        { q: "Effleurage in facial massage is?", options: ["Deep pinching movements", "Light, gliding strokes that warm the tissue and relax the client", "Tapping movements to stimulate circulation", "Kneading movements on muscles"], answer: 1 },
        { q: "Enzyme exfoliation works by?", options: ["Physical buffing", "Breaking down the protein (keratin) in dead skin cells — no acid needed", "Using AHAs to dissolve bonds", "Steam only"], answer: 1 },
        { q: "A hydrogel mask is best used for?", options: ["Oily, congested skin", "Immediate intense hydration and calming", "Deep pore cleansing", "Anti-aging only"], answer: 1 },
        { q: "After a facial, SPF must be applied because?", options: ["It's part of the retail upsell only", "Exfoliation and treatments increase photosensitivity — UV protection is essential", "It makes skin look better", "Clients expect it"], answer: 1 },
        { q: "Petrissage massage technique involves?", options: ["Light effleurage strokes", "Kneading and rolling movements that work deeper into the tissue", "Tapping with fingertips", "Vibration on the face"], answer: 1 },
        { q: "Clay masks are best suited for?", options: ["Dry, dehydrated skin", "Sensitive, reactive skin", "Oily, congested skin prone to breakouts", "Mature, aging skin only"], answer: 2 },
        { q: "A glass skin facial is primarily based on which philosophy?", options: ["Single-product minimalism", "Layered hydration with multiple thin, lightweight product applications", "Aggressive exfoliation weekly", "Oil-free skincare only"], answer: 1 },
        { q: "A correct facial sequence order is?", options: ["Tone → Cleanse → Exfoliate → Mask → Moisturise", "Cleanse → Exfoliate → Tone → Serum → Mask → Moisturise → SPF", "Mask → Cleanse → Exfoliate → Tone", "Moisturise → Cleanse → Exfoliate → Mask"], answer: 1 },
        { q: "During a facial, gloves should be changed when?", options: ["Only at the start", "Every 30 minutes", "When moving between extractions and massage, and when handling open skin", "Never — continuous glove use is standard"], answer: 2 },
      ]
    },
    {
      questions: [
        { q: "AHA stands for?", options: ["Advanced Hydration Agent", "Alpha Hydroxy Acid", "Active Healing Antioxidant", "Amino Hydroxyl Activator"], answer: 1 },
        { q: "Lactic acid is preferred for Indian skin over glycolic acid because?", options: ["It is stronger", "It has a larger molecular size — gentler and less likely to cause PIH", "It works faster", "It has no exfoliating effect"], answer: 1 },
        { q: "PHAs (Polyhydroxy Acids) are considered skin-friendly because?", options: ["They work at very low pH only", "They have the largest molecular size — gentler, humectant, and barrier-friendly", "They are the strongest acid available", "They don't exfoliate at all"], answer: 1 },
        { q: "After a superficial peel, the client MUST?", options: ["Use exfoliating scrub within 24 hours", "Apply SPF 50+ and avoid sun exposure, no AHA/retinol for 5–7 days", "Have a steam facial the same day", "Wash the face with hot water"], answer: 1 },
        { q: "BHA (Salicylic Acid) is unique because?", options: ["It only works on dry skin", "It is oil-soluble, allowing it to penetrate pores and reduce congestion", "It brightens skin faster than Vitamin C", "It works without any skin preparation"], answer: 1 },
        { q: "The pH of an effective chemical exfoliant is?", options: ["pH 7 (neutral)", "pH 3–4 (acidic)", "pH 8–9 (alkaline)", "pH 5.5 only"], answer: 1 },
        { q: "When should you NOT perform a chemical exfoliation?", options: ["On normal, healthy skin", "On skin that is sunburned, has open wounds, or active eczema/psoriasis", "On dehydrated skin", "On combination skin"], answer: 1 },
        { q: "A peel must be neutralised when?", options: ["After exactly 10 minutes always", "When tingling begins always", "According to the manufacturer's protocol and visible skin reaction", "Only if the client complains"], answer: 2 },
        { q: "Mandelic acid is particularly suitable for Indian skin because?", options: ["It is the strongest AHA", "It is derived from almonds, gentle, and has lower risk of causing PIH", "It only treats acne", "It is a physical exfoliant"], answer: 1 },
        { q: "The therapist's responsibility after a peel is?", options: ["Book the next appointment only", "Give clear written aftercare, confirm SPF, and schedule follow-up", "Apply another treatment immediately", "Suggest the client rest for a week"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "PIH stands for?", options: ["Pigment Induced Healing", "Post-Inflammatory Hyperpigmentation", "Primary Intrinsic Hyperpigmentation", "Partial Irreversible Hyperpigmentation"], answer: 1 },
        { q: "The main difference between PIH and melasma is?", options: ["PIH appears on hands only", "PIH follows skin trauma/inflammation; melasma is hormonally triggered and appears in patches", "Melasma only affects men", "They are the same condition"], answer: 1 },
        { q: "Niacinamide helps with pigmentation by?", options: ["Accelerating melanin production", "Inhibiting the transfer of melanin from melanocytes to skin cells", "Acting as a physical UV block", "Exfoliating dead skin cells"], answer: 1 },
        { q: "Vitamin C (L-ascorbic acid) brightens skin by?", options: ["Increasing cell turnover only", "Inhibiting tyrosinase enzyme, reducing melanin synthesis", "Removing melanin physically", "Boosting collagen with no brightening effect"], answer: 1 },
        { q: "A 'progressive brightening series' for Indian skin typically takes?", options: ["1–2 sessions", "4–6 sessions over 4–6 weeks minimum", "One intensive treatment", "Only at-home products"], answer: 1 },
        { q: "Sun protection in a pigmentation treatment plan is?", options: ["Optional for darker skin tones", "Non-negotiable — UV triggers melanin production and reverses treatment progress", "Only needed in summer", "Less important if treated in-salon regularly"], answer: 1 },
        { q: "Kojic Acid is derived from?", options: ["Citrus fruits", "Fermented fungi/rice during sake production", "Sugar cane", "Milk proteins"], answer: 1 },
        { q: "The 2025 skin aesthetic trend 'lit from within' means clients want?", options: ["Bleached or lightened skin tones", "Natural radiance, luminosity and even tone — not a whitened look", "Heavy highlight makeup", "Matte, flat skin finish"], answer: 1 },
        { q: "Why must a therapist manage client expectations on pigmentation timelines?", options: ["To avoid treatment", "Because pigmentation responds slowly — rushing can lead to irritation and disappointment", "To increase the number of sessions booked artificially", "Indian skin always responds in 1 session"], answer: 1 },
        { q: "Before/after documentation of pigmentation clients must include?", options: ["Only written descriptions", "Standardised photos in same lighting, same angle, same distance at every session", "Only final result", "Doctor sign-off only"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Hard wax is preferred for which areas?", options: ["Large areas like legs and back", "Sensitive areas — face, underarms, bikini — as it grips hair not skin", "All areas equally", "Areas with long hair only"], answer: 1 },
        { q: "The correct wax application temperature should feel?", options: ["Very hot (burns slightly)", "Cold", "Comfortably warm — like warm honey", "Room temperature"], answer: 2 },
        { q: "Before any waxing service, the therapist must?", options: ["Apply wax immediately to save time", "Check for contraindications, medications (Roaccutane, retinoids) and patch test if new client", "Apply baby powder first always", "Steam the area for 5 minutes"], answer: 1 },
        { q: "Post-wax redness is best treated with?", options: ["Hot towel compress", "Aloe vera gel or soothing azulene lotion + SPF if facial area", "Immediate exfoliating scrub", "Nothing — it resolves in 10 mins always"], answer: 1 },
        { q: "Double dipping (using the same spatula twice in the wax pot) must be avoided because?", options: ["It wastes product", "It cross-contaminates the wax pot with client bacteria, posing infection risk", "It makes wax cool faster", "It causes uneven application"], answer: 1 },
        { q: "The correct hair removal for a brow threading service is in which direction?", options: ["Random direction", "Against the direction of hair growth using thread tension", "With hair growth always", "Vertically only"], answer: 1 },
        { q: "A client on Roaccutane (isotretinoin) should?", options: ["Have waxing done with care", "Not have waxing on the face — skin is fragile, may lift", "Have threading only", "Be given extra-strong wax"], answer: 1 },
        { q: "Brow lamination is a trend add-on that?", options: ["Permanently changes brow shape", "Temporarily straightens and lifts brow hairs for a fluffy, groomed look (4–8 weeks)", "Removes brow hair", "Is a tinting service only"], answer: 1 },
        { q: "Strip wax is best suited for?", options: ["Facial and bikini areas", "Large, less sensitive areas — legs, arms, back", "Extremely sensitive skin", "Short, stubble-length hair"], answer: 1 },
        { q: "The minimum hair length for waxing to be effective is?", options: ["1 mm", "3–5 mm (approx. rice grain length)", "1 cm", "2 cm"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "The Dermalogica skin bar model is built around?", options: ["Selling only, no service", "An open, transparent consultation where clients can see products being used and explained", "A private treatment room only", "Online consultations"], answer: 1 },
        { q: "A 3-step basic homecare routine for most clients includes?", options: ["Cleanser, SPF, night cream", "Cleanser, moisturiser, SPF — the non-negotiable minimum", "Toner, serum, mask", "Exfoliator, oil, spot treatment"], answer: 1 },
        { q: "Barrier-based selling means?", options: ["Hard selling with pressure", "Explaining what happens to skin WITHOUT consistent homecare — consequence-led education", "Offering a money-back guarantee", "Selling the most expensive product always"], answer: 1 },
        { q: "When a client says 'I'll buy it online', the best response is?", options: ["'Go ahead, same product'", "'Online products may be counterfeit — I can ensure authenticity here, plus I'll show you exactly how to use it'", "'Our products aren't available online'", "Say nothing and move on"], answer: 1 },
        { q: "Retail conversion rate is calculated as?", options: ["Retail sales ÷ total clients × 100", "Number of products sold ÷ number of services × 100", "Revenue per hour", "Average basket size"], answer: 0 },
        { q: "The best moment to recommend homecare is?", options: ["At the checkout counter", "During the facial while applying the product and explaining its benefit on their skin", "At the start before treatment", "Via WhatsApp message after they leave"], answer: 1 },
        { q: "Top performing salons maintain a retail-to-service revenue ratio of?", options: ["2–5%", "8–10%", "15–22%", "30–40%"], answer: 2 },
        { q: "A Dermalogica product prescription should be personalised by?", options: ["Using standard printed leaflets", "Handwriting or digitally noting the client's specific concerns and how each product addresses them", "Handing the full range catalogue", "Asking them to choose themselves"], answer: 1 },
        { q: "How many retail products should you recommend per client at most?", options: ["As many as possible", "1–3 targeted products per visit — quality over quantity builds trust", "10 products minimum", "Only 1 always"], answer: 1 },
        { q: "Retained clients who buy homecare retail rebook within what timeframe vs those who don't?", options: ["Same time — no difference", "Faster — within 3 weeks vs 5+ weeks for non-retail buyers", "Slower — they feel they don't need to come back", "No correlation established"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "The average spend on a pre-bridal skin program in urban India in 2025 is?", options: ["₹2,000–₹5,000", "₹8,000–₹15,000", "₹25,000–₹80,000", "₹1,00,000+"], answer: 2 },
        { q: "A 3-month bridal skin program should begin with?", options: ["A peel in session 1", "A thorough consultation and baseline skin assessment with photos", "Immediately addressing the most urgent skin concern", "Selling the full package without assessment"], answer: 1 },
        { q: "Progressive treatment sequencing in bridal programs means?", options: ["Intense treatments every week from the start", "Starting gentle, building intensity over weeks as skin adapts", "Doing the same treatment each session", "Only facials, no exfoliation"], answer: 1 },
        { q: "The most common skin concern Indian brides seek to address pre-wedding is?", options: ["Aging and fine lines", "Pigmentation, uneven skin tone, and dullness", "Severe acne only", "Excessive oiliness"], answer: 1 },
        { q: "A back facial is an effective upsell for bridal clients because?", options: ["It takes the most time", "Brides wear open-back blouses and lehengas — back skin is visible and often neglected", "It's cheaper to provide", "It requires no skill"], answer: 1 },
        { q: "Bridal consultation documentation should include?", options: ["Just the bride's name and wedding date", "Standardised photos, skin analysis, treatment plan, product prescription, and signed consent", "Only treatment list", "A selfie on the phone"], answer: 1 },
        { q: "The final facial session before the wedding should be scheduled?", options: ["The day before the wedding", "2–5 days before — never on wedding day to allow skin to settle", "1 week before", "2 weeks before minimum"], answer: 1 },
        { q: "A body brightening treatment as part of a bridal package adds value because?", options: ["It replaces the facial", "It addresses visible skin on arms and décolletage for low-neckline outfits", "It takes the least time", "It is expected for free"], answer: 1 },
        { q: "Pre-bridal programs are India's fastest growing salon segment — the key to selling them is?", options: ["Discounting heavily", "Starting the conversation early (6+ months before wedding) and showing a clear transformation roadmap", "Only contacting brides who enquire first", "Waiting for the bride to ask"], answer: 1 },
        { q: "Eye zone treatments in a bridal program are important because?", options: ["They are the most expensive service", "Brides wear heavy eye makeup — hydrated, smooth under-eyes improve makeup application and appearance", "Only included in luxury packages", "They take the most time"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Elixxiir's minimum knowledge check pass score is?", options: ["50%", "60%", "70%", "85%"], answer: 2 },
        { q: "A specialist scoring below 70% on any module must?", options: ["Be placed on a warning", "Re-attempt that module before moving to the next week", "Skip the topic", "Wait until the next cycle"], answer: 1 },
        { q: "The peer teach-back format in Week 8 requires each specialist to?", options: ["Watch a product video", "Demonstrate and explain one technique they excel in to their colleagues", "Sit a written exam together", "Complete a self-assessment only"], answer: 1 },
        { q: "The Elixxiir 'Skin Certified Level 1' credential is awarded after?", options: ["Completing Week 4 only", "Completing all 8 weeks with 70%+ on all three assessment layers", "Attending product training from Dermalogica only", "Working for 1 year at Elixxiir"], answer: 1 },
        { q: "Before/after photo documentation across the 8-week program helps with?", options: ["Social media content only", "Tracking individual skill development, client results, and building portfolio for new outlets", "HR compliance only", "Nothing — it is optional"], answer: 1 },
        { q: "The training passport for a skin specialist tracks?", options: ["Attendance only", "Quiz scores, practical submissions, and manager observation across every module", "Only the final Week 8 result", "Product sales figures"], answer: 1 },
        { q: "A CPD (Continued Professional Development) goal should be?", options: ["Vague and non-committal", "Specific, measurable, and tied to next cycle skills (e.g. 'achieve 85%+ on peel protocols')", "Set by owner only", "Optional for all staff"], answer: 1 },
        { q: "The 8-week rolling cycle structure for skin care specialists supports new outlets by?", options: ["Providing a ready-made, consistent training standard regardless of team experience level", "Reducing the need for any manager", "Replacing brand (Dermalogica) training entirely", "Being a one-time, non-repeating program"], answer: 0 },
        { q: "Manager observation checklists are most effective when?", options: ["Done only once per month", "Done consistently, in real-time during live client services, not just quiz days", "Done by the stylist themselves", "Done annually at appraisal"], answer: 1 },
        { q: "The ultimate goal of the Elixxiir training program across all outlets is?", options: ["To reduce staff headcount", "To ensure every client in every outlet receives the same high standard of service", "To replace product company certifications", "To create a social media following"], answer: 1 },
      ]
    },
  ],
  nail: [
    {
      questions: [
        { q: "The nail matrix is responsible for?", options: ["Giving the nail its pink colour", "Producing new nail cells that become the nail plate", "Anchoring the nail to the finger", "Protecting the free edge"], answer: 1 },
        { q: "Which nail condition should ALWAYS result in declining service?", options: ["Healthy nail with slight ridging", "Fungal nail infection (Onychomycosis)", "Bitten nails", "Dry cuticles"], answer: 1 },
        { q: "Correct buffing grit for natural nails before gel application is?", options: ["80 grit", "150 grit", "240 grit", "400 grit"], answer: 2 },
        { q: "The hyponychium is?", options: ["The half-moon at the base of the nail", "The skin under the free edge that seals the nail bed", "The cuticle skin fold", "The nail plate surface"], answer: 1 },
        { q: "A nail dehydrator is applied before primer to?", options: ["Moisturise the nail plate", "Remove moisture and oils for maximum product adhesion", "Add shine to bare nails", "Soften cuticles"], answer: 1 },
        { q: "Onycholysis refers to?", options: ["Nail plate thickening", "Separation of the nail plate from the nail bed", "Ingrown nail", "Nail discolouration only"], answer: 1 },
        { q: "Before any nail service, a client consultation must check for?", options: ["Nail length preference only", "Contraindications, medications, and nail/skin health issues", "Budget only", "Colour preference"], answer: 1 },
        { q: "The lunula (half moon) is actually?", options: ["Dead nail tissue", "The visible part of the nail matrix — still forming new nail cells", "A protein deposit", "Purely decorative"], answer: 1 },
        { q: "Primer in gel nail application serves to?", options: ["Add colour", "Create a chemical or mechanical bond between the nail plate and gel product", "Seal the finished gel", "Replace the base coat"], answer: 1 },
        { q: "Which scenario requires IMMEDIATE nail service refusal?", options: ["Client has painted nails from a previous salon", "Client has an open wound or active infection around the nail area", "Client has short nails", "Client has artificial nails from another brand"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "CND Shellac base coat must be applied leaving a gap of how much from skin?", options: ["No gap needed", "0.5mm from the skin", "1mm from skin (the '1mm free edge' rule)", "2mm from skin"], answer: 2 },
        { q: "Shellac colour coats should be applied?", options: ["In one thick coat for full opacity", "In thin, even coats — usually 2 coats", "Flooding the cuticle area for full coverage", "Mixed with topcoat for efficiency"], answer: 1 },
        { q: "'Capping the edge' in Shellac application means?", options: ["Applying extra topcoat on the nail surface only", "Running the top coat along the free edge of the nail to seal and prevent chipping", "Using a cap tool at the nail tip", "Applying foil to the tip"], answer: 1 },
        { q: "CND Shellac uses which curing light?", options: ["UV only", "LED or UV lamp (both compatible)", "No curing required", "Sunlight only"], answer: 1 },
        { q: "Shellac is classified as?", options: ["A hard gel", "A hybrid gel polish — not a hard gel, not regular polish", "A dip powder", "A builder gel"], answer: 1 },
        { q: "Flooding (product touching skin) in Shellac causes?", options: ["Stronger adhesion", "Lifting — the product peels away from the edge first", "Better colour payoff", "Faster cure"], answer: 1 },
        { q: "CND Shellac LED cure time for colour coats is approximately?", options: ["30 seconds", "60 seconds", "2 minutes", "5 minutes"], answer: 0 },
        { q: "The 'Glazed Donut' nail trend requires which finishing technique?", options: ["Matte topcoat only", "Shellac topcoat followed by chrome/mirror powder buffed over top", "Foil transfer", "Glitter in topcoat"], answer: 1 },
        { q: "Shellac lasts on average how long on natural nails?", options: ["3–5 days", "1 week", "2–3 weeks", "6 weeks"], answer: 2 },
        { q: "Before applying CND Shellac, the nail must be?", options: ["Damp from handwashing", "Completely dehydrated — no water, no oils on the nail plate", "Lightly buffed with 80 grit", "Pre-soaked in acetone"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "BIAB stands for?", options: ["Base In A Bottle", "Builder In A Bottle", "Bond Infused Application Base", "Brush-In Acrylic Base"], answer: 1 },
        { q: "BIAB is primarily used for?", options: ["Nail art only", "Strengthening and rebuilding natural nails with a self-levelling gel overlay", "Hard gel extensions", "Dip powder alternatives"], answer: 1 },
        { q: "The apex of the nail refers to?", options: ["The free edge tip", "The highest point of the nail — over the stress point — which provides structural strength", "The base coat layer", "The cuticle zone"], answer: 1 },
        { q: "OPI GelColor is cured under?", options: ["UV only", "LED only", "Both UV and LED lamps", "No curing light"], answer: 2 },
        { q: "Jelly Nails trend requires which product property?", options: ["Opaque, full coverage gel", "Sheer, translucent tinted gel with high gloss finish", "Matte gel texture", "Chrome finish only"], answer: 1 },
        { q: "Safe e-file speed for gel removal on natural nails is generally?", options: ["30,000 RPM for speed", "5,000–10,000 RPM — low and controlled", "20,000 RPM minimum", "Speed does not matter"], answer: 1 },
        { q: "Soak-off removal of gel/BIAB requires?", options: ["Peeling or forcing off the product", "Pure acetone, foil wrap, 10–15 minutes — then gently slid off", "Hot water only", "Filing completely off every time"], answer: 1 },
        { q: "Self-levelling in BIAB gels means?", options: ["The product sets without curing", "The product spreads and finds its own even level when applied correctly", "No apex is needed", "It can be applied with any brush"], answer: 1 },
        { q: "Before applying BIAB, the natural nail should be?", options: ["Soaked in water", "Prepped, dehydrated and base-coated as per protocol", "Buffed aggressively with 80 grit", "Oiled generously"], answer: 1 },
        { q: "The correct bead size for BIAB application on a medium nail is?", options: ["Very small — pea-sized", "One medium bead placed at the centre and worked back toward cuticle and forward to free edge", "Multiple small beads across the nail", "As much product as possible"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "A nail art liner brush is held?", options: ["At the very tip of the bristles for control", "Like a pen, with light pressure, using the full length of the bristles", "Flat against the nail", "Perpendicular to the nail at 90°"], answer: 1 },
        { q: "Nail stamping plates require?", options: ["Applying polish thickly into the design, scraping off excess, and quickly transferring to the stamper", "Thin polish only", "Gel polish always — not regular polish", "Heating the plate first"], answer: 0 },
        { q: "Foil transfer in nail art works by?", options: ["Heat activation only", "Applying a gel/foil adhesive, partially curing, pressing foil, then peeling in one direction", "Pre-applying foil before any base coat", "Using a hot tool to press foil"], answer: 1 },
        { q: "Negative space nail design means?", options: ["Dark colour only", "Intentionally leaving parts of the natural nail or base visible as part of the design", "Extremely small, minimal art", "No topcoat application"], answer: 1 },
        { q: "Aura nails (the blended gradient cloud effect) are created using?", options: ["Stamping plates", "A small sponge or brush to feather and blend two or more gel colours together before curing", "Foil transfers", "A single colour with glitter"], answer: 1 },
        { q: "Consistency across a 5-nail set in nail art means?", options: ["Every nail is a different design", "The same design, size, placement and colour depth is replicated on all 5 nails", "Only the accent nail has art", "Art is applied freehand without planning"], answer: 1 },
        { q: "For time management, a full nail art set should be completed?", options: ["Within the booked appointment time — no overruns unless client consented", "However long it takes regardless", "Only if the salon isn't busy", "In a second appointment always"], answer: 0 },
        { q: "Gelish nail polish is categorised as?", options: ["Hard builder gel", "A soak-off gel polish system", "Dip powder", "Regular air-dry polish"], answer: 1 },
        { q: "Before starting nail art, the coloured base should be?", options: ["Tacky from incomplete cure", "Fully cured and non-tacky to avoid smearing during art application", "Still wet for blending", "Primed again"], answer: 1 },
        { q: "A dotting tool is used for?", options: ["Cuticle pushing", "Creating uniform dots, flower centres, and geometric elements in nail art", "Applying base coat", "Shaping the free edge"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "For a North Indian bridal nail set, which colours are most requested?", options: ["Neon colours only", "Ivory, mauve, deep red, and gold tones", "Pastel blue and green", "Black and charcoal"], answer: 1 },
        { q: "3D gel embellishments are secured on the nail by?", options: ["Super glue only", "Applying over a non-cured gel layer or using gel adhesive, then curing to set", "Pressing into topcoat", "Using nail glue from below the embellishment"], answer: 1 },
        { q: "Mehndi-inspired nail art typically uses which tools?", options: ["Stamping plates only", "Fine liner brush + dotting tool for intricate henna-pattern-style detailing", "Stencils only", "Spray gun for the pattern"], answer: 1 },
        { q: "The ideal nail shape for most Indian brides is?", options: ["Stiletto always", "Almond or oval — elegant and timeless, less risk of breakage during wedding events", "Coffin shape", "Square with sharp corners"], answer: 1 },
        { q: "Bridal nail documentation (photos on hand) helps the salon by?", options: ["Creating social media content and portfolio for future bridal clients", "Meeting legal requirements", "Replacing client cards", "Nothing — it is purely for the client"], answer: 0 },
        { q: "Pearls and gems on bridal nails must be cured/sealed with?", options: ["Regular topcoat only", "Non-wipe gel topcoat layered over the gems to seal and extend longevity", "No sealing needed", "UV resin only"], answer: 1 },
        { q: "For longevity of bridal nails through mehendi, sangeet, and wedding events, which product should be used?", options: ["Regular nail polish", "Gel system (CND Shellac or OPI GelColor) with no-wipe topcoat", "Dip powder with air-dry topcoat", "Press-on nails"], answer: 1 },
        { q: "The 'Saree Drape Nails' trend involves?", options: ["Painting sarees on nails", "Custom nail art that complements the bride's specific outfit colour and embroidery motifs", "Only sari-coloured polish", "Draping fabric around nails"], answer: 1 },
        { q: "A bridal nail consultation brief should capture?", options: ["Price only", "Outfit colours, skin tone, stone/embellishment preferences, nail shape, and length desired", "Just the colour name", "What other brides have chosen"], answer: 1 },
        { q: "Nail art pricing for a full bridal set should be?", options: ["Same as regular gel service", "Calculated based on time, complexity, and materials used — communicated clearly upfront", "Free as part of any gel service", "Only charged if art takes over 30 minutes"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Over-filing the natural nail causes?", options: ["Better adhesion for gel", "Thinning, weakening, sensitivity, and increased risk of delamination", "Faster growth", "Healthier nail bed"], answer: 1 },
        { q: "The correct acetone soak-off time for standard gel polish is?", options: ["2–3 minutes", "5 minutes", "10–15 minutes", "30+ minutes"], answer: 2 },
        { q: "E-file barrel bits used for gel removal are?", options: ["Diamond bits for natural nail surface", "Carbide or ceramic cone bits for bulk removal without touching the natural nail", "Any bit available", "Only metal mandrel bits"], answer: 1 },
        { q: "Nail delamination refers to?", options: ["Gel lifting at the cuticle", "Layers of the natural nail plate splitting horizontally", "Free edge chipping", "Gel discolouration"], answer: 1 },
        { q: "After gel removal, the nail health must be restored by?", options: ["Immediately applying new gel", "Applying cuticle oil and a nail strengthener or BIAB overlay if nails are compromised", "Soaking in water for 20 minutes", "Using hand cream only"], answer: 1 },
        { q: "When should a nail artist PAUSE a removal service?", options: ["Never — always complete the service", "If significant thinning or damage is identified mid-removal — client consultation before proceeding", "Only when the client asks", "Only at the end to assess"], answer: 1 },
        { q: "Cuticle oil should be applied?", options: ["Only before gel application", "At the end of every nail service — and clients instructed to use daily at home", "Never — it causes lifting", "Only during massage step"], answer: 1 },
        { q: "Correct e-file angle during removal is?", options: ["90° perpendicular to nail", "Flat — nearly parallel to nail plate to avoid heat or friction damage", "45° angle always", "Random depending on technician preference"], answer: 1 },
        { q: "A nail health consultation as a premium add-on includes?", options: ["Only recommending a nail polish colour", "Assessment of nail condition, tailored treatment recommendation and homecare plan", "Free products only", "A 2-minute visual check"], answer: 1 },
        { q: "A client returns with lifting within 3 days of a gel service. The most likely cause is?", options: ["The brand's product quality", "Prep error — insufficient dehydration, cuticle on the nail plate, or flooding at application", "Client washing hands", "Lamp malfunction"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "OPI Nail Envy is categorised as?", options: ["A gel topcoat", "A nail strengthening treatment for weak, thin, or brittle nails", "A base coat replacement", "A cuticle oil"], answer: 1 },
        { q: "The best moment to recommend nail homecare is?", options: ["At the start of the appointment", "During the service while explaining what products were used and why", "Via a text message the next day", "Only if client asks"], answer: 1 },
        { q: "A paraffin wax add-on to a nail service benefits the client by?", options: ["Strengthening nails chemically", "Deep hydrating hands and softening skin — a sensory luxury service", "Removing product faster", "Adding colour to nails"], answer: 1 },
        { q: "Rebooking at checkout should be done?", options: ["Only if the client initiates", "Always — suggest the next appointment time before they leave, based on gel wear time (2–3 weeks)", "Once a month only", "Via app only"], answer: 1 },
        { q: "Photography of nail work for social content is best done?", options: ["After the client leaves only", "Just before the client leaves — in good light, with clean hands and a neutral background prop", "During gel curing with lamp visible", "Only for bridal clients"], answer: 1 },
        { q: "Clients who purchase nail homecare rebook within what timeframe?", options: ["Longer — they maintain nails themselves", "Approximately 3 weeks vs 5+ weeks for non-buyers — retail drives return visits", "Same time regardless", "Never return — they continue home treatment"], answer: 1 },
        { q: "Retail attach rate measures?", options: ["How many products are in stock", "The percentage of clients who purchase retail following a service", "Total retail shelf value", "Number of products per invoice"], answer: 1 },
        { q: "When recommending OPI products at checkout, the most effective approach is?", options: ["Listing every product you have", "Recommending 1–2 specific products addressing what you observed about their nails during the service", "Offering a bundle discount always", "Placing products in a bag without explanation"], answer: 1 },
        { q: "A nail cuticle treatment add-on can be priced at approximately?", options: ["Free as part of every service", "₹150–₹300 as a short, targeted add-on", "₹2,000+ minimum", "Same price as a full gel set"], answer: 1 },
        { q: "The rebooking script at payment should include?", options: ["Just the total price", "'Your gel will be perfect for about 3 weeks — shall I book you in now so you get your preferred slot?'", "Only a loyalty points reminder", "Nothing — clients will rebook when ready"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Elixxiir 'Nail Certified Level 1' credential is earned after?", options: ["Completing Week 1 only", "Passing all 8 weeks with 70%+ on quizzes, practicals, and manager observation", "Attending 3 brand trainings", "Working at Elixxiir for 6 months"], answer: 1 },
        { q: "A nail artist's portfolio at the end of Week 8 should contain?", options: ["Any 3 photos from the cycle", "10 best photos selected from the cycle — varied techniques shown", "Only bridal nail sets", "Before/after removal photos only"], answer: 1 },
        { q: "The portfolio card for client display at Elixxiir is used for?", options: ["CV purposes only", "Displaying certified nail artist's work at the station — builds client trust and inspires bookings", "Internal HR record only", "Social media only"], answer: 1 },
        { q: "In Week 8, re-attempting the weakest module is valuable because?", options: ["It is mandatory for all regardless of score", "Addressing the weakest area directly builds lasting competence before the next cycle", "It fills time", "Scores from re-attempts override previous scores automatically"], answer: 1 },
        { q: "Next cycle specialisation options for a nail artist include?", options: ["Only colour application", "3D gel art, nail extensions, or advanced gel art — based on Level 1 foundation", "Nail removal techniques only", "Skin care cross-training"], answer: 1 },
        { q: "The three assessment layers — quiz, practical, and manager observation — each measure?", options: ["The same skill in different formats", "Knowledge recall, applied technique skill, and real-world floor performance respectively", "Only the final result of the service", "Brand product knowledge only"], answer: 1 },
        { q: "When a nail artist joins a new Elixxiir outlet, the 8-week program ensures?", options: ["They start from Week 8 only", "They complete the same standard cycle from Week 1, building the same certified foundation", "They are assessed only by observation", "Training is skipped for experienced artists"], answer: 1 },
        { q: "A cumulative 40-question quiz in Week 8 is structured to?", options: ["Test only recent memory", "Assess retention and integration across all 7 previous topic areas", "Fill the training session with activity", "Replace the practical submission"], answer: 1 },
        { q: "Manager observation during a live client service measures what quiz scores cannot?", options: ["Product knowledge", "Real-world application — speed, hygiene, client interaction, protocol adherence under pressure", "Brand knowledge", "Retail sales only"], answer: 1 },
        { q: "The Elixxiir training program is designed to be?", options: ["A one-time induction only", "A repeating, scalable 8-week cycle that raises standards consistently across all outlets over time", "Only for senior staff", "Replaced by brand training from OPI and CND entirely"], answer: 1 },
      ]
    },
  ],
  mgmt: [
    {
      questions: [
        { q: "Elixxiir's brand tone of voice is best described as?", options: ["Loud and promotional", "Warm, expert, and aspirational", "Formal and clinical", "Casual and trendy only"], answer: 1 },
        { q: "The 5-touchpoint client journey begins with?", options: ["The service itself", "The greeting at the door — first impression sets the brand experience", "Payment at the end", "Pre-booking online"], answer: 1 },
        { q: "A brand audit checklist for Elixxiir should cover?", options: ["Revenue only", "Dress code, station presentation, hygiene standards, greeting scripts, and product display", "Social media only", "Staff attendance"], answer: 1 },
        { q: "On-brand behaviour at Elixxiir means?", options: ["Any approach the stylist prefers", "Consistently delivering the Elixxiir client experience standard at every interaction", "Only following technical protocols", "Adapting completely to each client's preference with no standard"], answer: 1 },
        { q: "The opening checklist for an Elixxiir outlet must be completed by?", options: ["End of day", "Before the first client arrives — stations, front desk, hygiene, product display all confirmed", "Manager only, not team", "The last staff member to arrive"], answer: 1 },
        { q: "Brand consistency across multiple Elixxiir outlets is maintained by?", options: ["Individual manager preference at each outlet", "Standardised SOPs, training programs, and brand audit scores monitored centrally", "Social media presence only", "Same interior design only"], answer: 1 },
        { q: "Top luxury salons score what percentage on brand consistency audits?", options: [">60%", ">75%", ">92%", "100% always"], answer: 2 },
        { q: "A 'non-negotiable brand standard' at a salon means?", options: ["It is suggested but optional", "It is a fixed requirement across every outlet, every shift, every day", "Only applies to senior staff", "Applied during peak season only"], answer: 1 },
        { q: "The closing checklist at Elixxiir serves to?", options: ["Just switch off the lights", "Ensure hygiene, security, stock levels, equipment shutdown, and next-day prep are all confirmed", "Be completed by the last stylist optionally", "Track revenue only"], answer: 1 },
        { q: "Elixxiir brand standards training is relevant for new outlet opening because?", options: ["Standards vary per city", "Every outlet must open at the same brand standard — consistency builds Elixxiir's reputation", "It replaces service training", "Only the manager needs to know standards"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "Chair utilisation rate is calculated as?", options: ["Revenue ÷ number of chairs", "Actual booked hours ÷ total available chair hours × 100", "Number of clients per day", "Staff hours ÷ chair hours"], answer: 1 },
        { q: "A 10% improvement in chair utilisation adds approximately what to monthly revenue?", options: ["2–3%", "5–8%", "15–18%", "30%+"], answer: 2 },
        { q: "Double-booking strategy is best applied to which service?", options: ["Colour processing time — client processing under heat while chair is used for another blow-dry", "Hair cutting always", "Every service type equally", "Nail services only"], answer: 0 },
        { q: "The most effective way to reduce no-shows is?", options: ["Charging full price if they no-show after the fact", "Sending automated WhatsApp/SMS reminders 48 hours and 2 hours before appointment", "No action needed — it resolves itself", "Overbooking all slots by 50%"], answer: 1 },
        { q: "Capacity planning for Diwali season at Elixxiir should begin?", options: ["1 week before Diwali", "3–4 weeks before — staffing, retail stock, appointment grid pre-filling", "The day demand increases", "Only if last year was busy"], answer: 1 },
        { q: "A waitlist strategy helps with?", options: ["Nothing — cancelled slots are always lost revenue", "Converting cancellations into filled appointments from a maintained client waitlist", "Increasing walk-in traffic only", "HR scheduling only"], answer: 1 },
        { q: "The booking system at Elixxiir should allow managers to see?", options: ["Revenue totals only", "Real-time appointment grid, staff availability, chair utilisation, and future capacity gaps", "Client names only", "Social media posts"], answer: 1 },
        { q: "Festive wedding season in India that requires peak capacity planning runs approximately?", options: ["January–March only", "October–December (festive) and November–February (wedding season)", "June–August only", "All year equally"], answer: 1 },
        { q: "The best response when a client calls for a same-day appointment in a fully booked salon is?", options: ["'We're fully booked, sorry'", "'We're full today but I have [time] on [date] — shall I hold that for you, and I'll add you to our cancellation list for today?'", "'Come in and wait'", "'Check our Instagram for updates'"], answer: 1 },
        { q: "Scheduling efficiency is most improved by?", options: ["Reducing opening hours", "Reviewing the appointment grid weekly, identifying low-utilisation patterns, and acting on them", "Hiring more staff immediately", "Limiting service menu"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "ATV stands for?", options: ["Annual Total Value", "Average Transaction Value", "Actual Trade Volume", "Appointment Time Value"], answer: 1 },
        { q: "RPH in salon KPIs means?", options: ["Revenue Per Hour", "Rate Per Head", "Retail Profit Headline", "Revenue Per Head"], answer: 0 },
        { q: "Retail % KPI measures?", options: ["Total products in stock", "Retail revenue as a percentage of total salon revenue", "Number of products sold", "Retail margin per product"], answer: 1 },
        { q: "Top performing Indian salons maintain retail-to-service revenue ratio of?", options: ["2–5%", "8–10%", "15–22%", "30–40%"], answer: 2 },
        { q: "When identifying an underperforming stylist using KPI data, the correct approach is?", options: ["Announce it in a team meeting", "Have a private, constructive conversation using specific data — and ask what support they need", "Reduce their hours immediately", "Ignore it if they're popular with clients"], answer: 1 },
        { q: "A weekly KPI report for Elixxiir management should include?", options: ["Social media follower count only", "ATV, RPH, retail %, chair utilisation, and rebooking rate at minimum", "Only total daily revenue", "HR disciplinary records"], answer: 1 },
        { q: "Setting team targets with an incentive structure improves performance because?", options: ["It replaces salary", "Linking effort to reward creates motivation, clarity on expectations, and healthy competition", "It reduces the need for training", "Targets should be secret to avoid stress"], answer: 1 },
        { q: "Rebooking rate is measured as?", options: ["Clients who rebook on the day ÷ total clients served × 100", "Total appointments in a month", "Number of repeat clients only", "Online bookings ÷ walk-ins"], answer: 0 },
        { q: "A daily revenue dashboard should be reviewed?", options: ["Monthly only", "Weekly", "Daily — ideally at end of each shift for same-day insight", "Quarterly"], answer: 2 },
        { q: "To increase ATV without raising prices, the most effective action is?", options: ["Adding new services to the menu", "Training staff on consistent service add-on recommendations during consultations", "Removing cheaper services", "Offering heavy discounts to attract more clients"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "The 3R client retention strategy stands for?", options: ["Reward, Retain, Refer", "Rebook, Retail, Refer", "Review, Rebook, Reward", "Respond, Retain, Report"], answer: 1 },
        { q: "Retained clients spend how much more than new clients over 12 months?", options: ["10% more", "30% more", "67% more", "Same as new clients"], answer: 2 },
        { q: "The best time to secure a rebooking is?", options: ["Via email after 2 weeks", "At the checkout — before the client leaves while they're happy with results", "On social media", "Only after the client initiates"], answer: 1 },
        { q: "A WhatsApp follow-up message after a colour service is best sent?", options: ["Same day, immediately", "24–48 hours after — ask how the hair is feeling, reinforce homecare", "1 week later", "Only if client complains"], answer: 1 },
        { q: "A loyalty programme for Elixxiir is most effective when?", options: ["It offers maximum discounts always", "It rewards frequency with meaningful benefits — upgrades, priority booking, exclusive events", "It replaces service quality", "Points expire very quickly"], answer: 1 },
        { q: "Client data capture at Elixxiir should collect at minimum?", options: ["Name only", "Name, contact, birthday, service history, product preferences, and stylist preference", "Email and phone only", "Just phone number for reminders"], answer: 1 },
        { q: "A birthday campaign for existing Elixxiir clients could include?", options: ["A spam email only", "A personalised WhatsApp message with a complimentary add-on offer valid in their birthday month", "Nothing — clients don't expect this", "A mass SMS to all clients"], answer: 1 },
        { q: "The reason new client acquisition costs more than retention is?", options: ["False — retention always costs more", "Acquiring a new client requires marketing spend; retained clients return from relationship and trust", "Both cost the same", "New clients spend more so it evens out"], answer: 1 },
        { q: "A referral programme incentivises existing clients to?", options: ["Buy more retail", "Bring in new clients in exchange for a reward (discount, free treatment, etc.)", "Increase appointment frequency", "Follow on social media"], answer: 1 },
        { q: "The most important signal that a client is at risk of churning (not returning) is?", options: ["They gave a 5-star review", "They have not rebooked and it has been beyond their typical return interval", "They purchased retail", "They brought a friend"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "A daily team briefing (stand-up) at Elixxiir should last?", options: ["1 hour minimum", "10 minutes — focused on the day's targets, team energy, and any key notes", "30 minutes", "Only weekly, not daily"], answer: 1 },
        { q: "The SBI feedback model stands for?", options: ["Strategy, Behaviour, Improvement", "Situation, Behaviour, Impact", "Staff, Benchmark, Incentive", "Standard, Brief, Implement"], answer: 1 },
        { q: "Salons with structured daily briefings report what staff turnover reduction?", options: ["5% lower", "15% lower", "31% lower", "No measurable impact"], answer: 2 },
        { q: "When two team members have a conflict on the floor, the manager's FIRST action is?", options: ["Ignore it and let them resolve it", "Address privately with each party separately before any group discussion", "Announce it in the team meeting", "Immediately escalate to owner"], answer: 1 },
        { q: "Signs of creative team burnout include?", options: ["High energy and increasing retail sales", "Declining quality, short temper, increased absenteeism, emotional withdrawal", "Requesting more clients", "Improving punctuality"], answer: 1 },
        { q: "The correct way to give constructive feedback using SBI is?", options: ["'You always do this wrong'", "'In the situation [X], I observed [specific behaviour], and the impact was [specific outcome]. Let's discuss how to improve this'", "'Everyone thinks you need to improve'", "'Just do better next time'"], answer: 1 },
        { q: "A mid-level stylist underperforming in sales needs?", options: ["A warning letter immediately", "A coaching conversation — role-play upselling techniques and set a clear short-term target", "Fewer clients", "To be moved to a different team"], answer: 1 },
        { q: "Preventing burnout in a creative salon team requires?", options: ["Longer shifts to increase income", "Recognising achievements, varying client types, scheduling adequate breaks, and checking in regularly", "Ignoring complaints as 'part of the job'", "Only financial incentives"], answer: 1 },
        { q: "A succession plan at Elixxiir means?", options: ["Planning for outlet closure", "Identifying and developing potential future team leads and senior stylists from within the current team", "Hiring externally for all senior roles always", "Only relevant for large chains"], answer: 1 },
        { q: "The daily briefing should cover at minimum?", options: ["Today's revenue target only", "Today's bookings and targets, any product or service updates, team energy check, and one recognition", "Only staff absences", "Social media posts for the day"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "88% of Indian beauty consumers check which platform before booking a new salon?", options: ["Facebook", "YouTube", "Instagram", "Google Maps only"], answer: 2 },
        { q: "The 4 Elixxiir content pillars for Instagram are?", options: ["Promotions, Discounts, Products, Events", "Education, Transformation, Behind The Scenes (BTS), Trend", "Before/After only", "Staff photos, Product photos, Awards, Reviews"], answer: 1 },
        { q: "Google My Business optimisation for local SEO includes?", options: ["Posting product prices only", "Accurate address, hours, categories, regular posts, photo uploads, and responding to all reviews", "Only adding the phone number", "Buying Google Ads"], answer: 1 },
        { q: "The ethical way to encourage Google reviews is?", options: ["Offering a discount in exchange for a 5-star review", "Asking satisfied clients personally if they'd be willing to share their experience online", "Posting fake reviews", "Only responding to negative reviews"], answer: 1 },
        { q: "An Instagram Reel for Elixxiir should ideally be?", options: ["Over 5 minutes for detailed content", "15–30 seconds for maximum reach — trend audio, transformation hook, salon branding in caption", "Static image turned into a Reel", "Only product demonstrations"], answer: 1 },
        { q: "A micro-creator partnership for Elixxiir means?", options: ["Partnering with a celebrity with 10M+ followers", "Collaborating with local creators with 5K–50K engaged followers in Elixxiir's city", "Paying for national TV campaigns", "Only international brand ambassadors"], answer: 1 },
        { q: "Responding to a negative Google review should be done?", options: ["Never — ignore negative reviews", "Promptly, calmly and professionally — acknowledge, apologise if warranted, invite resolution offline", "With a lengthy defensive explanation online", "Only if other clients can see it"], answer: 1 },
        { q: "An Education content post for Elixxiir could be?", options: ["A staff birthday post", "'Why your scalp needs attention before your hair can thrive' — with a Kérastase diagnostic tip", "A price list repost", "A competitor comparison"], answer: 1 },
        { q: "Posting consistently on Instagram improves which algorithm factor?", options: ["Follower count immediately", "Reach and content discovery — the algorithm favours accounts that post regularly", "Only engagement from existing followers", "Google search ranking directly"], answer: 1 },
        { q: "BTS (Behind The Scenes) content is valuable for Elixxiir because?", options: ["It replaces service photos", "It humanises the brand, builds trust, and shows the craft and care behind each service", "It is only for internal staff", "Clients are not interested in BTS"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "PAR level in inventory management refers to?", options: ["The highest possible stock level", "The minimum stock level that triggers a reorder", "The price point of a product", "The average retail price"], answer: 1 },
        { q: "FIFO in dispensary management stands for?", options: ["First In, First Out — oldest stock is used or sold before newer deliveries", "First Invoice, Final Output", "Full Inventory For Outlets", "Final In, First Out"], answer: 0 },
        { q: "Salons lose what % of product revenue annually to untracked wastage?", options: ["1–3%", "5%", "8–12%", "20%+"], answer: 2 },
        { q: "Product shrinkage in a salon context refers to?", options: ["Products that expire and shrink", "Loss of product through theft, spillage, over-dispensing, or untracked usage", "Product returned by clients", "Products discounted in sale"], answer: 1 },
        { q: "An effective supplier negotiation should aim to secure?", options: ["The highest possible credit limit only", "Best price per unit, payment terms, return policy, and preferred delivery schedule", "Free products only", "Exclusivity in all cases"], answer: 1 },
        { q: "OPI, CND, and Kérastase stock at Elixxiir should be counted?", options: ["Annually only", "Weekly (fast-moving items) and monthly (full inventory) — with variance tracked", "Only when placing orders", "By supplier representatives only"], answer: 1 },
        { q: "A stock count variance means?", options: ["Products were delivered correctly", "The actual stock count differs from the system record — requires investigation", "Prices have changed", "Supplier has sent a new range"], answer: 1 },
        { q: "The dispensary at Elixxiir should be organised to prevent?", options: ["Staff choosing which products to use", "Expired stock being used on clients and over-dispensing errors", "Clients seeing backstage", "Product colour fading"], answer: 1 },
        { q: "Retail margin is highest when?", options: ["Products are heavily discounted", "Products are sold at recommended retail price (RRP) without frequent discounting", "Stock is overordered", "Products are sold below cost to attract clients"], answer: 1 },
        { q: "Credit terms with a supplier typically mean?", options: ["You pay before receiving stock", "You receive stock now and pay within an agreed period (e.g. 30–60 days)", "Products are on consignment", "No payment ever required"], answer: 1 },
      ]
    },
    {
      questions: [
        { q: "An outlet replication SOP checklist for a new Elixxiir store covers?", options: ["Only the interior design", "Brand standards, team training status, inventory setup, booking system, SOPs, and opening checklist", "Only recruitment", "Social media setup only"], answer: 1 },
        { q: "A '1-page Outlet Readiness Report' for a new Elixxiir location should include?", options: ["Revenue projections only", "Team certified status, SOP readiness, inventory levels, system setup, and opening date", "Only lease details", "Marketing plan only"], answer: 1 },
        { q: "Elixxiir 'Salon Manager Certified' credential is required for?", options: ["All stylists", "All new outlet heads — ensuring every location is led by a trained, certified manager", "Only the flagship location manager", "Only regional directors"], answer: 1 },
        { q: "Succession planning identifies?", options: ["Stylists to be made redundant", "Team members with potential to take on leadership roles as Elixxiir expands", "Only external hire candidates", "Only financial successors"], answer: 1 },
        { q: "The 8-week management program's Week 8 practical deliverable is?", options: ["A revenue report only", "A 1-page Outlet Readiness Report for a hypothetical new Elixxiir location", "A staff rota", "A product order form"], answer: 1 },
        { q: "A manager's individual KPI scorecard in Week 8 measures?", options: ["Their personal service revenue only", "Their management of team KPIs, client retention metrics, retail performance, and team wellbeing", "Only attendance", "Social media follower growth"], answer: 1 },
        { q: "The KPI that best reflects a manager's impact on team performance is?", options: ["Their own ATV", "Team ATV, retail %, rebooking rate, and chair utilisation — the team's combined results", "Their personal client list size", "Number of social media posts"], answer: 1 },
        { q: "Next cycle leadership targets for a manager should focus on?", options: ["Maintaining the current level", "One specific KPI improvement, one people development goal, and one operational enhancement", "Only revenue targets", "Being set by the owner, not the manager"], answer: 1 },
        { q: "Elixxiir's 8-week management program supports brand expansion by?", options: ["Reducing costs at headquarters", "Creating a pipeline of certified outlet managers ready to open and operate new locations consistently", "Replacing the need for an owner", "Being completed once and never repeated"], answer: 1 },
        { q: "The most important quality of an Elixxiir outlet head manager is?", options: ["Technical skill in hair or beauty", "The ability to maintain brand standards, develop the team, and grow the business consistently", "Having the most Instagram followers", "Being the most experienced stylist technically"], answer: 1 },
      ]
    },
  ],
};

function QuizView({ teamId, weekIndex, teamColor }) {
  const questions = quizData[teamId][weekIndex].questions;
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = submitted
    ? questions.filter((q, i) => selected[i] === q.answer).length
    : 0;

  const handleSelect = (qi, oi) => {
    if (submitted) return;
    setSelected(prev => ({ ...prev, [qi]: oi }));
  };

  const handleSubmit = () => {
    if (Object.keys(selected).length < questions.length) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
  };

  const pct = submitted ? Math.round((score / questions.length) * 100) : 0;
  const passed = pct >= 70;

  return (
    <div>
      <div style={{ fontSize: 12, color: BRAND.ash, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>
        Knowledge Check Quiz · 10 Questions · Pass = 70%
      </div>

      {submitted && (
        <div style={{
          background: passed ? "#1A2A1A" : "#2A1A1A",
          border: `1px solid ${passed ? BRAND.correct : BRAND.wrong}55`,
          borderRadius: 10, padding: "16px 20px", marginBottom: 20,
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12
        }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: passed ? BRAND.correct : BRAND.wrong }}>
              {score}/{questions.length} — {pct}%
            </div>
            <div style={{ fontSize: 13, color: BRAND.ash, fontFamily: "sans-serif", marginTop: 4 }}>
              {passed ? "✅ PASSED — Well done! Move to the next week." : "❌ Below 70% — Please review and re-attempt before progressing."}
            </div>
          </div>
          <button onClick={handleReset} style={{
            background: BRAND.graphite, border: `1px solid ${BRAND.ash}44`, color: BRAND.pearl,
            padding: "9px 18px", borderRadius: 7, cursor: "pointer", fontSize: 13, fontFamily: "sans-serif"
          }}>
            Re-attempt
          </button>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {questions.map((q, qi) => {
          const isAnswered = selected[qi] !== undefined;
          const isCorrect = submitted && selected[qi] === q.answer;
          const isWrong = submitted && isAnswered && selected[qi] !== q.answer;
          return (
            <div key={qi} style={{
              background: BRAND.graphite,
              border: `1px solid ${submitted ? (isCorrect ? BRAND.correct + "55" : isWrong ? BRAND.wrong + "55" : BRAND.graphite) : BRAND.graphite}`,
              borderRadius: 10, padding: "16px 18px"
            }}>
              <div style={{ fontSize: 13, color: BRAND.pearl, fontFamily: "sans-serif", fontWeight: 600, marginBottom: 12, lineHeight: 1.5 }}>
                <span style={{ color: teamColor, marginRight: 8 }}>Q{qi + 1}.</span>{q.q}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {q.options.map((opt, oi) => {
                  const isSelected = selected[qi] === oi;
                  const isCorrectOpt = submitted && oi === q.answer;
                  const isWrongOpt = submitted && isSelected && oi !== q.answer;
                  let bg = BRAND.obsidian;
                  let border = "#3A3A3A";
                  let color = BRAND.ash;
                  if (!submitted && isSelected) { bg = `${teamColor}22`; border = teamColor; color = BRAND.pearl; }
                  if (isCorrectOpt) { bg = "#1A2A1A"; border = BRAND.correct; color = BRAND.correct; }
                  if (isWrongOpt) { bg = "#2A1A1A"; border = BRAND.wrong; color = BRAND.wrong; }
                  return (
                    <button key={oi} onClick={() => handleSelect(qi, oi)} style={{
                      background: bg, border: `1px solid ${border}`, color,
                      padding: "10px 14px", borderRadius: 7, cursor: submitted ? "default" : "pointer",
                      textAlign: "left", fontSize: 13, fontFamily: "sans-serif", lineHeight: 1.4,
                      display: "flex", alignItems: "center", gap: 10, transition: "all 0.15s"
                    }}>
                      <span style={{
                        minWidth: 22, height: 22, borderRadius: "50%",
                        background: isCorrectOpt ? BRAND.correct : isWrongOpt ? BRAND.wrong : (!submitted && isSelected ? teamColor : "#3A3A3A"),
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700,
                        color: (isCorrectOpt || isWrongOpt || (!submitted && isSelected)) ? BRAND.obsidian : BRAND.ash
                      }}>
                        {isCorrectOpt ? "✓" : isWrongOpt ? "✗" : String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && isWrong && (
                <div style={{ marginTop: 10, fontSize: 12, color: BRAND.correct, fontFamily: "sans-serif", paddingLeft: 4 }}>
                  ✓ Correct answer: {q.options[q.answer]}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <button onClick={handleSubmit}
          disabled={Object.keys(selected).length < questions.length}
          style={{
            marginTop: 24, width: "100%",
            background: Object.keys(selected).length < questions.length ? BRAND.graphite : `linear-gradient(135deg, ${teamColor}, ${BRAND.goldDark})`,
            color: Object.keys(selected).length < questions.length ? BRAND.ash : BRAND.obsidian,
            border: "none", padding: "14px", borderRadius: 9, cursor: Object.keys(selected).length < questions.length ? "not-allowed" : "pointer",
            fontSize: 14, fontWeight: 700, fontFamily: "sans-serif", letterSpacing: 1, transition: "all 0.2s"
          }}>
          {Object.keys(selected).length < questions.length
            ? `Answer all questions to submit (${Object.keys(selected).length}/${questions.length})`
            : "Submit Quiz"}
        </button>
      )}
    </div>
  );
}

const weekThemes = {
  hair: ["Color Science", "Balayage", "Bond Builders", "Kérastase Retail", "Bridal Hair", "Runway Trends", "Consultation", "Review & Certify"],
  skin: ["Skin Analysis", "Facial Protocol", "Peels & Exfoliation", "Pigmentation", "Hair Removal", "Retail Prescriptions", "Bridal Skin", "Review & Certify"],
  nail: ["Nail Anatomy & Prep", "CND Shellac", "OPI & BIAB", "Nail Art Basics", "Bridal Nails", "Safe Removal", "Upselling & Retail", "Review & Certify"],
  mgmt: ["Brand Standards", "Scheduling", "KPIs & Revenue", "Client Retention", "Team Leadership", "Social & Marketing", "Inventory", "Review & Certify"],
};

const weekFocus = {
  hair: ["Technical", "Technical", "Technical + Sales", "Sales + Technical", "Trends + Technical", "Trends", "Sales", "Consolidation"],
  skin: ["Technical", "Technical", "Technical", "Technical + Trends", "Technical", "Sales", "Trends + Sales", "Consolidation"],
  nail: ["Technical", "Technical", "Technical", "Technical + Trends", "Trends + Technical", "Technical", "Sales", "Consolidation"],
  mgmt: ["Operations", "Operations", "Sales Leadership", "Sales", "People Management", "Brand + Sales", "Operations", "Consolidation"],
};

const weekPractical = {
  hair: [
    "Submit a colour wheel swatch board photo with annotations",
    "Submit before/after balayage on mannequin head (video under 60 sec)",
    "Roleplay: Recommend a bond builder mid-colour service (video submission)",
    "Complete a Kérastase prescription card for 2 different hair profiles",
    "Submit a bridal updo photo on mannequin or model",
    "Style & photograph a trend-inspired look; share with team",
    "Roleplay a full consultation from greeting to service close (video, 3 min)",
    "Full client journey simulation — consultation to finish",
  ],
  skin: [
    "Conduct a face mapping session and document findings on a skin chart",
    "Submit a timed facial video (compress to key steps, under 3 min)",
    "Demonstrate a prep-to-peel-to-neutralise sequence on mannequin",
    "Create a 4-week brightening treatment plan for a given client profile",
    "Submit a brow threading shape video (before/after)",
    "Roleplay: prescribe homecare to a post-facial client (video)",
    "Submit completed bridal consultation card with treatment plan",
    "Full client skin journey — consultation to homecare close",
  ],
  nail: [
    "Submit a prep-stage video: cuticle work, shape, dehydration sequence",
    "Submit a Shellac set on natural nails — top & side shots",
    "Submit a BIAB overlay with colour — showing apex & sidewall control",
    "Submit a nail art set of 5 nails — one design, all five consistent",
    "Submit full 10-nail bridal set — photo on hand",
    "Demonstrate e-file removal on gel tip — video submission",
    "Roleplay: checkout conversation including rebooking + retail suggest",
    "Signature nail set — artist's choice, best work submitted",
  ],
  mgmt: [
    "Conduct a mock salon walk-through using the Elixxiir brand audit checklist",
    "Submit a screenshot of a fully optimised weekly appointment grid",
    "Create a simple weekly KPI tracker for Elixxiir's team",
    "Write 3 WhatsApp follow-up message templates for different service types",
    "Deliver a 5-minute team briefing — video submission",
    "Plan a 4-week Instagram content calendar for Elixxiir",
    "Complete an inventory audit using the Elixxiir stock count template",
    "Present a 1-page 'Outlet Readiness Report' for a hypothetical new Elixxiir location",
  ],
};

const weekObservation = {
  hair: [
    "Manager checks: Correct product measurement & mixing ratios on a live client",
    "Manager observation checklist: Sectioning consistency & backcombing precision",
    "Manager checks retail recommendation rate on client cards",
    "Manager tracks retail conversion % weekly",
    "Manager reviews bridal consultation form completion quality",
    "Manager reviews client consultation trend-talk frequency",
    "Manager uses consultation quality scorecard during live floor observation",
    "Manager conducts structured 1:1 performance review",
  ],
  skin: [
    "Manager reviews 5 completed consultation cards for accuracy",
    "Manager checks for hygiene protocol, glove changes & tool sterilisation",
    "Manager checks: client is never left unattended during active peel",
    "Manager reviews before/after photo documentation quality",
    "Manager checks wax pot hygiene: no double-dipping policy audit",
    "Manager tracks retail conversion rate per therapist weekly",
    "Manager reviews bridal package conversion from consultations",
    "Manager conducts structured 1:1 skills appraisal",
  ],
  nail: [
    "Manager checks: correct file grit used per service type",
    "Manager checks: no skin flooding on any completed service (floor audit)",
    "Manager reviews: e-file speed settings observed during removal service",
    "Manager checks: time management — nail art sets completed within booked time",
    "Manager reviews bridal nail booking conversion from consultations",
    "Manager audits: client nails post-removal for damage signs",
    "Manager tracks: retail attach rate & rebooking % per nail artist weekly",
    "Manager conducts 1:1 portfolio + skills review",
  ],
  mgmt: [
    "Regional manager / owner reviews completed floor audit form",
    "Owner reviews: chair utilisation % report at week-end",
    "Owner reviews: manager's weekly KPI report quality & accuracy",
    "Manager tracks: rebooking rate % before and after implementing scripts",
    "Owner reviews: staff satisfaction pulse check results",
    "Owner reviews: Google rating trend & review response quality",
    "Owner reviews: product wastage log & retail margin report",
    "Owner / Director conducts structured 1:1 management appraisal",
  ],
};

const trendLinks = {
  hair: [
    "Trending: 'Naked Blonde' — ultra-natural Level 9–10 with cool beige tones (global 2025 trend)",
    "Trend: 'Bronde Cascade' — warm balayage for Indian skin tones, festive season ready",
    "Client insight: 70% of colour clients in urban India have compromised bonds — a key upsell window",
    "Trend: Scalp-first hair care — leads with 'glass hair' finish (K-Beauty influence)",
    "Trend: 'Modern Mekhela' — Assamese bridal look crossing into pan-India demand 2025",
    "Global 2025: 'Undone Chic' — effortless, textured, low-manipulation styling dominates",
    "Business insight: A structured consultation increases average bill by 28% (industry benchmark)",
    "Milestone: Stylists completing all 8 weeks earn Elixxiir 'Level 1 Certified' badge",
  ],
  skin: [
    "Trend: 'Skin Streaming' — minimal, targeted routine for Indian humidity & pollution exposure",
    "Trend: 'Glass Skin Facial' — layered hydration technique from K-Beauty, now mainstream in Tier 1 India",
    "Trend: PHAs (Polyhydroxy Acids) — gentler, humidity-friendly exfoliation rising in India 2025",
    "Trend: 'Lit-from-within' — natural luminosity over bleached brightness is the 2025 skin aesthetic",
    "Trend: 'Brow Lamination' — next natural add-on service with 60%+ attachment rate in metros",
    "Business data: Salons with active retail prescriptions generate 35% higher revenue per client",
    "Market: Pre-bridal skin programs are India's fastest growing salon segment — average spend ₹25,000–₹80,000",
    "Milestone: Specialists earn Elixxiir 'Skin Certified Level 1' credential",
  ],
  nail: [
    "Trend: 'Quiet Luxury Nails' — flawless prep is the look; sheer, glossy, immaculate finish",
    "Trend: 'Glazed Donut' (Hailey Bieber) — Shellac Top Coat + Chrome Powder technique",
    "Trend: 'Jelly Nails' — sheer BIAB tinted builds with ultra-gloss finish dominating 2025",
    "Trend: 'Aura Nails' — blended gradient clouds; India's most requested nail art in 2024–25",
    "Trend: 'Saree Drape Nails' — custom nail art matching bridal look is a viral niche in 2025",
    "Business: Nail health consultations add ₹300–₹500 per visit as a premium add-on service",
    "Insight: 65% of nail clients who buy homecare rebook within 3 weeks vs 40% who don't",
    "Milestone: Artists earn Elixxiir 'Nail Certified Level 1' + portfolio card for client display",
  ],
  mgmt: [
    "Benchmark: Top luxury salons score >92% on brand consistency audits monthly",
    "Operational insight: A 10% improvement in chair utilisation adds 15–18% to monthly revenue",
    "Industry: Top-performing salons in India maintain 15–22% retail-to-service revenue ratio",
    "Data: Retained clients spend 67% more than new clients over a 12-month period",
    "Insight: Salons with structured daily briefings report 31% lower staff turnover annually",
    "Data: 88% of Indian beauty consumers check Instagram before booking a new salon",
    "Operational: Salons lose 8–12% of product revenue annually to untracked wastage",
    "Milestone: Managers earn Elixxiir 'Salon Manager Certified' — required credential for all new outlet heads",
  ],
};

const focusColors = {
  "Technical": { bg: "#1A2218", text: "#7EBF7E", border: "#3A5A3A" },
  "Sales": { bg: "#2A1818", text: "#BF7E7E", border: "#5A3A3A" },
  "Technical + Sales": { bg: "#1A1A28", text: "#7E9EBF", border: "#3A3A5A" },
  "Sales + Technical": { bg: "#1A1A28", text: "#7E9EBF", border: "#3A3A5A" },
  "Trends + Technical": { bg: "#2A2A18", text: "#BFBB7E", border: "#5A5A3A" },
  "Trends": { bg: "#281A28", text: "#BF9EBF", border: "#5A3A5A" },
  "Trends + Sales": { bg: "#281A28", text: "#BF9EBF", border: "#5A3A5A" },
  "Sales Leadership": { bg: "#2A1818", text: "#BF7E7E", border: "#5A3A3A" },
  "Operations": { bg: "#181A2A", text: "#7EAABF", border: "#3A4A5A" },
  "Brand + Sales": { bg: "#2A181A", text: "#BF7E9E", border: "#5A3A4A" },
  "People Management": { bg: "#2A2818", text: "#BFBA7E", border: "#5A5A3A" },
  "Consolidation": { bg: "#222222", text: "#AFAFAF", border: "#444444" },
};

export default function App() {
  const [activeTeam, setActiveTeam] = useState("hair");
  const [activeWeek, setActiveWeek] = useState(0);
  const [tab, setTab] = useState("topics");

  const teamColor = teams.find(t => t.id === activeTeam).color;
  const focus = weekFocus[activeTeam][activeWeek];
  const fc = focusColors[focus] || focusColors["Technical"];
  const themes = weekThemes[activeTeam];

  const keyTopicsData = {
    hair: [
      ["Lift levels 1–10 demystified", "Warm vs cool tonal families", "Developer strengths & timing", "Patch test protocol & COSHH compliance"],
      ["Section size & saturation control", "Foilyage vs open-air balayage", "Root melt blending techniques", "Canvas preparation (pre-lightener logic)"],
      ["Maleic acid vs peptide science (simplified)", "Olaplex No.1–No.6 service map", "K18 4-minute protocol steps", "How to identify bond damage during consultation"],
      ["Scalp types: oily, dry, sensitised, dandruff", "Kérastase range navigation (Nutritive, Resistance, Blond Absolu)", "Prescription card completion", "From chair to retail shelf — the consultation close"],
      ["Pin curl foundation for updos", "Gajra integration & fresh flower work", "Heat styling tools: tension & temperature control", "Setting sprays & longevity techniques for humid climates"],
      ["2025 key trends: Wet look, micro-fringes, sculpted waves", "Adapting editorial looks for everyday wearability", "How to present trend images during consultation", "Social media content creation for trend marketing"],
      ["The FORM consultation method (Feel, Outcome, Reality, Maintain)", "Managing colour correction expectations", "Upsell language: 'add-on' vs 'prescription'", "Handling unhappy clients — de-escalation scripts"],
      ["Individual score review from all 7 knowledge checks", "Peer skill-share: each stylist teaches one technique", "Re-attempt weakest module quiz", "Goal setting for next 8-week cycle"],
    ],
    skin: [
      ["6 Fitzpatrick types — Indian skin spectrum (Types III–V dominant)", "Oily, dry, combination, dehydrated vs dry distinction", "Sensitivity triggers & contraindication mapping", "Dermalogica Face Mapping® zones"],
      ["Double cleanse method & emulsification technique", "Enzyme vs AHA/BHA exfoliation selection", "Massage manipulation: effleurage, petrissage, tapotement", "Masking: clay, enzyme, hydrogel — when to use each"],
      ["Acid strengths & pH science (simplified)", "Glycolic vs lactic vs mandelic — Indian skin suitability", "Patch testing non-negotiables", "Post-peel homecare instruction & sun protection mandate"],
      ["PIH vs melasma vs sun damage — diagnosis difference", "Niacinamide, Vitamin C, Kojic Acid — mechanisms", "Treatment planning: progressive brightening series", "Managing client expectations on timelines"],
      ["Hard wax vs strip wax — when to use which", "Temperature testing & skin stretch technique", "Threading tension control for brow shaping", "Post-hair-removal calming & SPF protocol"],
      ["3-step basic routine vs full prescription", "Barrier-based selling: 'what happens without homecare'", "The Dermalogica skin bar experience model", "Handling 'I'll buy online' objection professionally"],
      ["3-month vs 6-month bridal program design", "Progressive treatment sequencing", "Bridal consultation form & photo documentation", "Upselling: body treatments, back facials, eye zone"],
      ["Individual score review across all 7 modules", "Peer teach-back: each specialist demos one technique", "Re-attempt weakest knowledge check", "Personal CPD goals for next cycle"],
    ],
    nail: [
      ["Nail anatomy: plate, bed, matrix, cuticle, hyponychium", "Common nail disorders — what to treat vs refuse service", "Correct buffing: 240 grit rule", "Dehydrator + primer science for adhesion"],
      ["Base coat: 1mm free edge rule", "Colour application: thin coats & flood prevention", "Top coat: capping the edge for longevity", "LED vs UV cure times — CND specific"],
      ["BIAB consistency: bead size & self-levelling", "Apex placement for strength & structure", "OPI GelColor layering for depth & opacity", "Removal: soak-off vs e-file safely"],
      ["Liner brush control: pressure & angle", "Stamping plate alignment & transfer speed", "Foil adhesive timing & direction", "Negative space design planning"],
      ["3D gel embellishment: flowers, pearls, gems", "Bridal colour palette: Ivory, Mauve, Deep Red, Gold", "Mehndi motif nail art — dotting & detailing tools", "Nail set photography: client photo keepsake"],
      ["Acetone soak: correct saturation time", "E-file: bit selection, speed control, angle", "Identifying over-filed nails — when to pause service", "Post-removal nourishment: cuticle oil & nail strengthener"],
      ["Homecare kit recommendation at checkout", "Add-on services: paraffin wax, cuticle treatment, nail strengthening", "Photography for social content during nail services", "Client rebooking script at payment"],
      ["Individual score review from all 7 modules", "Nail art portfolio build: select best 10 photos", "Re-attempt weakest knowledge check", "Next cycle goals: specialisation choice (3D / extensions / gel art)"],
    ],
    mgmt: [
      ["Brand tone of voice: warm, expert, aspirational", "5-touchpoint client journey map", "Dress code, station presentation & hygiene SOP", "Opening & closing checklist management"],
      ["Double-booking strategy for blow-dry slots", "No-show policy communication scripts", "Festive season capacity planning (Diwali, wedding season)", "Salon POS / booking software navigation"],
      ["Key KPIs: ATV, RPH, Retail %", "Reading daily / weekly revenue dashboards", "Identifying underperforming stylists without blame culture", "Setting team targets with incentive structure"],
      ["The 3R strategy: Rebook, Retail, Refer", "Client data capture: what to collect & how to use it", "Loyalty programme design at Elixxiir's scale", "WhatsApp follow-up messaging cadence"],
      ["Daily team briefing structure (10 min stand-up)", "Giving feedback: SBI model (Situation, Behaviour, Impact)", "Handling interpersonal conflict on the floor", "Recognising and preventing burnout in creative teams"],
      ["Content pillars for a salon Instagram: Edu / Transformation / BTS / Trend", "Google My Business optimisation for local SEO", "Encouraging reviews without incentivising (ethical practice)", "Influencer & micro-creator partnerships in local markets"],
      ["PAR level setting for Wella, Kérastase, OPI stock", "First-in-first-out (FIFO) dispensary management", "Supplier negotiation basics & credit terms", "Shrinkage tracking: product theft & spillage monitoring"],
      ["Outlet replication SOP checklist (for new Elixxiir stores)", "Individual management KPI scorecard review", "Succession planning: who is your next senior stylist / team lead?", "8-week targets for the next cycle"],
    ],
  };

  return (
    <div style={{ background: BRAND.obsidian, minHeight: "100vh", fontFamily: "Georgia, serif", color: BRAND.pearl, maxWidth: 860, margin: "0 auto", paddingBottom: 60 }}>

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${BRAND.charcoal}, ${BRAND.graphite})`, borderBottom: `1px solid ${BRAND.gold}33`, padding: "28px 28px 20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 180, height: 180, background: `radial-gradient(circle, ${BRAND.gold}12 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <div style={{ width: 4, height: 30, background: `linear-gradient(180deg, ${BRAND.gold}, ${BRAND.goldDark})`, borderRadius: 2 }} />
          <div>
            <div style={{ fontSize: 10, letterSpacing: 4, color: BRAND.gold, textTransform: "uppercase", fontFamily: "sans-serif" }}>Elixxiir Salon</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.white, letterSpacing: 0.5 }}>Staff Upskilling Program</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: BRAND.ash, fontFamily: "sans-serif", marginLeft: 16 }}>8-Week Rolling Cycle · Digital Self-Paced · All Outlets</div>
      </div>

      {/* Team Tabs */}
      <div style={{ background: BRAND.charcoal, borderBottom: `1px solid ${BRAND.graphite}`, padding: "16px 28px 0" }}>
        <div style={{ fontSize: 10, letterSpacing: 3, color: BRAND.ash, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 12 }}>Select Team</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {teams.map(t => {
            const active = activeTeam === t.id;
            return (
              <button key={t.id} onClick={() => { setActiveTeam(t.id); setActiveWeek(0); setTab("topics"); }} style={{
                background: active ? `${t.color}18` : "transparent",
                border: `1px solid ${active ? t.color : BRAND.graphite}`,
                borderBottom: active ? `2px solid ${t.color}` : "1px solid transparent",
                color: active ? t.color : BRAND.ash,
                padding: "9px 16px", borderRadius: "7px 7px 0 0",
                cursor: "pointer", fontSize: 12, fontFamily: "sans-serif",
                fontWeight: active ? 700 : 400, display: "flex", alignItems: "center", gap: 7,
                transition: "all 0.2s", marginBottom: active ? -1 : 0
              }}>
                <span>{t.icon}</span><span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "22px 28px" }}>

        {/* Week Pills */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: BRAND.ash, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 10 }}>Week Navigator</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {themes.map((th, i) => {
              const active = activeWeek === i;
              const isLast = i === 7;
              return (
                <button key={i} onClick={() => { setActiveWeek(i); setTab("topics"); }} style={{
                  background: active ? (isLast ? BRAND.gold : teamColor) : BRAND.graphite,
                  color: active ? BRAND.obsidian : BRAND.ash,
                  border: "none", padding: "7px 13px", borderRadius: 6,
                  cursor: "pointer", fontSize: 11, fontFamily: "sans-serif",
                  fontWeight: active ? 700 : 400, transition: "all 0.2s"
                }}>
                  {isLast ? "W8 ✦" : `W${i + 1}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Week Card */}
        <div style={{ background: BRAND.charcoal, borderRadius: 12, border: `1px solid ${BRAND.graphite}`, overflow: "hidden" }}>

          {/* Week Header */}
          <div style={{ background: `linear-gradient(135deg, ${teamColor}15, ${teamColor}05)`, borderBottom: `1px solid ${teamColor}33`, padding: "18px 22px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ background: teamColor, color: BRAND.obsidian, fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 4, fontFamily: "sans-serif", letterSpacing: 1, textTransform: "uppercase" }}>
                    Week {activeWeek + 1}
                  </span>
                  <span style={{ background: fc.bg, color: fc.text, border: `1px solid ${fc.border}`, fontSize: 10, padding: "3px 9px", borderRadius: 4, fontFamily: "sans-serif", letterSpacing: 1, textTransform: "uppercase" }}>
                    {focus}
                  </span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: BRAND.white }}>{themes[activeWeek]}</div>
              </div>
              <div style={{ background: `${teamColor}18`, border: `1px solid ${teamColor}44`, borderRadius: 8, padding: "8px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: teamColor }}>{activeWeek + 1}</div>
                <div style={{ fontSize: 9, color: BRAND.ash, fontFamily: "sans-serif", letterSpacing: 1 }}>OF 8</div>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div style={{ display: "flex", borderBottom: `1px solid ${BRAND.graphite}` }}>
            {[
              { id: "topics", label: "📚 Topics" },
              { id: "quiz", label: "🧠 Quiz" },
              { id: "practical", label: "🎬 Practical" },
              { id: "trend", label: "🌐 Trend Pulse" },
            ].map(s => (
              <button key={s.id} onClick={() => setTab(s.id)} style={{
                flex: 1, background: tab === s.id ? BRAND.graphite : "transparent",
                border: "none", borderBottom: tab === s.id ? `2px solid ${teamColor}` : "2px solid transparent",
                color: tab === s.id ? BRAND.white : BRAND.ash,
                padding: "11px 6px", cursor: "pointer", fontSize: 11, fontFamily: "sans-serif",
                fontWeight: tab === s.id ? 600 : 400, transition: "all 0.15s"
              }}>{s.label}</button>
            ))}
          </div>

          <div style={{ padding: 22 }}>

            {tab === "topics" && (
              <div>
                <div style={{ fontSize: 11, color: BRAND.ash, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>This Week's Learning Topics · 15–30 min session</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {keyTopicsData[activeTeam][activeWeek].map((topic, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, background: BRAND.graphite, padding: "12px 15px", borderRadius: 8, border: `1px solid ${BRAND.obsidian}` }}>
                      <div style={{ minWidth: 24, height: 24, background: `${teamColor}20`, border: `1px solid ${teamColor}55`, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: teamColor, fontFamily: "sans-serif" }}>{i + 1}</div>
                      <span style={{ fontSize: 13, color: BRAND.pearl, lineHeight: 1.5, fontFamily: "sans-serif" }}>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "quiz" && (
              <QuizView teamId={activeTeam} weekIndex={activeWeek} teamColor={teamColor} />
            )}

            {tab === "practical" && (
              <div>
                <div style={{ fontSize: 11, color: BRAND.ash, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Two-Layer Assessment</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ background: "#1A2A1A", border: "1px solid #3A5A3A", borderRadius: 10, padding: "16px 18px", display: "flex", gap: 14 }}>
                    <span style={{ fontSize: 20 }}>🎬</span>
                    <div>
                      <div style={{ fontSize: 11, color: "#7EBF7E", fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>Practical Submission</div>
                      <div style={{ fontSize: 14, color: BRAND.pearl, lineHeight: 1.6, fontFamily: "sans-serif" }}>{weekPractical[activeTeam][activeWeek]}</div>
                    </div>
                  </div>
                  <div style={{ background: "#2A2218", border: `1px solid ${BRAND.gold}44`, borderRadius: 10, padding: "16px 18px", display: "flex", gap: 14 }}>
                    <span style={{ fontSize: 20 }}>👁</span>
                    <div>
                      <div style={{ fontSize: 11, color: BRAND.gold, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>Manager Observation</div>
                      <div style={{ fontSize: 14, color: BRAND.pearl, lineHeight: 1.6, fontFamily: "sans-serif" }}>{weekObservation[activeTeam][activeWeek]}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "trend" && (
              <div>
                <div style={{ fontSize: 11, color: BRAND.ash, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14 }}>Trend & Business Intelligence Tie-In</div>
                <div style={{ background: `linear-gradient(135deg, ${teamColor}15, ${teamColor}05)`, border: `1px solid ${teamColor}44`, borderRadius: 12, padding: "22px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 10, right: 14, fontSize: 42, opacity: 0.07 }}>🌐</div>
                  <div style={{ fontSize: 12, color: teamColor, fontFamily: "sans-serif", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Why This Matters Right Now</div>
                  <div style={{ fontSize: 15, color: BRAND.pearl, lineHeight: 1.8, fontFamily: "sans-serif" }}>{trendLinks[activeTeam][activeWeek]}</div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Progress */}
        <div style={{ marginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
            <span style={{ fontSize: 10, color: BRAND.ash, fontFamily: "sans-serif", letterSpacing: 2, textTransform: "uppercase" }}>Cycle Progress</span>
            <span style={{ fontSize: 10, color: teamColor, fontFamily: "sans-serif" }}>Week {activeWeek + 1} of 8</span>
          </div>
          <div style={{ background: BRAND.graphite, borderRadius: 4, height: 5, overflow: "hidden" }}>
            <div style={{ width: `${((activeWeek + 1) / 8) * 100}%`, height: "100%", background: `linear-gradient(90deg, ${teamColor}, ${BRAND.gold})`, borderRadius: 4, transition: "width 0.4s ease" }} />
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 22, padding: "14px 18px", background: `${BRAND.gold}08`, border: `1px solid ${BRAND.gold}22`, borderRadius: 8, fontSize: 12, color: BRAND.ash, fontFamily: "sans-serif", lineHeight: 1.7 }}>
          <span style={{ color: BRAND.gold, fontWeight: 600 }}>Assessment Standard · </span>
          Pass = 70% minimum on all three layers: Quiz + Practical + Manager Observation. Below 70% on any quiz triggers a mandatory re-attempt before the next week begins. Scores feed into each team member's Elixxiir Training Passport.
        </div>

      </div>
    </div>
  );
}
