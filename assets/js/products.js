/*
 * Miraya catalogue (SAMPLE DATA).
 * Replace names, prices, fabrics and copy with the real collection.
 * `img` points at a key in images.js (files live in assets/img/products).
 */
window.MIRAYA = {
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],

  categories: {
    "suit-sets": {
      name: "Suit Sets",
      blurb: "Kurta, bottoms and dupatta, complete and coordinated for the occasion.",
      cover: "scarlet-suit-set-1",
      coverPos: "50% 18%"
    },
    "kurta-sets": {
      name: "Kurta Sets",
      blurb: "Easy cotton kurtas with matching pants and palazzos for every day of the week.",
      cover: "blush-kurta-set-1",
      coverPos: "50% 10%"
    },
    "anarkalis": {
      name: "Anarkalis",
      blurb: "Flared, floor-skimming silhouettes made for twirling through the celebrations.",
      cover: "rani-pink-anarkali-1",
      coverPos: "50% 8%"
    },
    "co-ords": {
      name: "Co-ord Sets",
      blurb: "Matching sets that do the styling for you, from brunch to late-evening plans.",
      cover: "blossom-co-ord-set-1",
      coverPos: "50% 16%"
    }
  },

  colorGroups: {
    pink:   { name: "Pink & Magenta", hex: "#D6337F" },
    purple: { name: "Purple",         hex: "#6B2F7A" },
    red:    { name: "Red & Wine",     hex: "#B3202E" },
    blue:   { name: "Blue",           hex: "#2D5DA8" },
    green:  { name: "Green",          hex: "#1E6B4A" },
    yellow: { name: "Yellow",         hex: "#E0A81E" },
    white:  { name: "White & Ivory",  hex: "#F1EBE1" },
    black:  { name: "Black",          hex: "#1D1A1F" },
    multi:  { name: "Multicolour",    hex: "conic-gradient(#C2187F 0 25%, #E0A81E 0 50%, #2D5DA8 0 75%, #1E6B4A 0)" }
  },

  occasions: ["Festive", "Everyday", "Workwear", "Wedding guest", "Party"],

  offers: [
    { code: "MIRAYA10",   text: "10% off your first order (up to ₹300)" },
    { code: "FESTIVE300", text: "Flat ₹300 off on orders above ₹2,999" },
    { code: "PREPAID5",   text: "Extra 5% off on UPI and card payments" }
  ],

  // Body measurements in inches
  sizeChart: {
    top: {
      "Bust":      [32, 34, 36, 38, 40, 42],
      "Waist":     [26, 28, 30, 32, 34, 36],
      "Hips":      [35, 37, 39, 41, 43, 45],
      "Shoulder":  [13, 13.5, 14, 14.5, 15, 15.5]
    },
    bottom: {
      "Waist":          [26, 28, 30, 32, 34, 36],
      "Hips":           [36, 38, 40, 42, 44, 46],
      "Outseam length": [38, 38, 38, 38.5, 38.5, 38.5]
    }
  },

  products: [
    /* ---------- Suit sets ---------- */
    {
      slug: "scarlet-embroidered-cotton-suit-set", img: "scarlet-suit-set",
      name: "Scarlet Embroidered Cotton Suit Set with Dupatta",
      cat: "suit-sets", color: "Scarlet Red", colorGroup: "red", fabric: "Cotton",
      price: 2899, mrp: 5799, tags: ["bestseller"], occasion: ["Festive", "Everyday"], soldOut: ["XXL"],
      desc: "A scarlet straight kurta with intricate embroidery, paired with straight pants and a floral printed dupatta. Breathable cotton that carries you from the morning puja to evening plans.",
      style: "Pair with gold jhumkas, a potli bag and embroidered juttis for an easy festive look.",
      fit: "Straight fit that sits close at the shoulders and falls easily below. Take your usual size.",
      care: ["Kurta: Cotton", "Bottom: Cotton", "Dupatta: Cotton blend", "Hand wash cold, separately", "Dry in shade; warm iron on reverse"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Calf length", "Bottom": "Straight pants", "Dupatta": "Printed, with dupatta", "Pattern": "Embroidered" }
    },
    {
      slug: "indigo-embroidered-lawn-suit-set", img: "indigo-lawn-suit-set",
      name: "Indigo Embroidered Lawn Suit Set with Dupatta",
      cat: "suit-sets", color: "Indigo", colorGroup: "blue", fabric: "Lawn cotton",
      price: 2499, mrp: 4499, tags: ["new"], occasion: ["Everyday", "Festive"], soldOut: [],
      desc: "Featherlight lawn cotton in deep indigo, finished with tonal embroidery and a soft beige dupatta. Made for long, warm days that still deserve a little polish.",
      style: "Style with oxidised silver earrings and tan kolhapuris.",
      fit: "Relaxed straight fit with room through the hips.",
      care: ["Kurta: Lawn cotton", "Bottom: Cotton", "Dupatta: Cotton voile", "Hand wash cold", "Do not bleach"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Knee length", "Bottom": "Straight pants", "Dupatta": "Solid, with dupatta", "Pattern": "Embroidered" }
    },
    {
      slug: "marigold-suit-set-contrast-dupatta", img: "marigold-suit-set",
      name: "Marigold Yellow Suit Set with Contrast Dupatta",
      cat: "suit-sets", color: "Marigold Yellow", colorGroup: "yellow", fabric: "Cotton silk",
      price: 2299, mrp: 4599, tags: ["bestseller"], occasion: ["Festive"], soldOut: ["XS"],
      desc: "Sunlit marigold with a pink-and-yellow dupatta that does all the talking. Our go-to for haldi mornings and daytime functions.",
      style: "Add kundan studs, glass bangles and a pop of pink on the lips.",
      fit: "Straight fit, true to size.",
      care: ["Kurta: Cotton silk", "Bottom: Cotton", "Dupatta: Chanderi blend", "Dry clean recommended"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Calf length", "Bottom": "Straight pants", "Dupatta": "Contrast, with dupatta", "Pattern": "Solid" }
    },
    {
      slug: "emerald-embroidered-suit-set", img: "emerald-suit-set",
      name: "Emerald Green Embroidered Suit Set",
      cat: "suit-sets", color: "Emerald Green", colorGroup: "green", fabric: "Viscose blend",
      price: 3199, mrp: 6399, tags: ["new"], occasion: ["Festive", "Wedding guest"], soldOut: [],
      desc: "Rich emerald with delicate embroidery and a flowing dupatta. A jewel-toned set that photographs beautifully under festive lights.",
      style: "Finish with polki earrings and a gold clutch.",
      fit: "Straight fit with a gently flared hem.",
      care: ["Kurta: Viscose blend", "Bottom: Viscose", "Dupatta: Georgette", "Dry clean only"],
      specs: { "Top shape": "Straight", "Neck": "V-neck", "Sleeves": "Full sleeves", "Top length": "Calf length", "Bottom": "Straight pants", "Dupatta": "With dupatta", "Pattern": "Embroidered" }
    },
    {
      slug: "noir-gold-zari-suit-set", img: "noir-gold-suit-set",
      name: "Noir & Gold Zari Embroidered Suit Set",
      cat: "suit-sets", color: "Black & Gold", colorGroup: "black", fabric: "Silk blend",
      price: 3999, mrp: 7999, tags: ["bestseller"], occasion: ["Party", "Wedding guest"], soldOut: ["XS", "XXL"],
      desc: "Midnight black lit up with gold zari embroidery. Dramatic, elegant and made for the evening functions.",
      style: "Keep jewellery gold and statement; a sleek bun finishes the look.",
      fit: "Straight fit. If between sizes, size up for comfort.",
      care: ["Kurta: Silk blend", "Bottom: Silk blend", "Dupatta: Organza", "Dry clean only"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Full sleeves", "Top length": "Calf length", "Bottom": "Straight pants", "Dupatta": "With dupatta", "Pattern": "Zari embroidered" }
    },

    /* ---------- Kurta sets ---------- */
    {
      slug: "blush-block-print-kurta-set", img: "blush-kurta-set",
      name: "Blush Pink Hand Block Print Cotton Kurta Set",
      cat: "kurta-sets", color: "Blush Pink", colorGroup: "pink", fabric: "Cotton",
      price: 1899, mrp: 3299, tags: ["bestseller"], occasion: ["Everyday", "Workwear"], soldOut: [],
      desc: "Soft blush cotton, hand block printed with florals and paired with matching pants. The kurta set you'll reach for every week.",
      style: "Wear with silver hoops and white sneakers or kolhapuris.",
      fit: "Straight fit with side slits for easy movement.",
      care: ["Kurta: Cotton", "Bottom: Cotton", "Machine wash cold, gentle cycle", "Wash dark colours separately"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Knee length", "Bottom": "Straight pants", "Dupatta": "Without dupatta", "Pattern": "Hand block print" }
    },
    {
      slug: "ivory-floral-kurta-pyjama-set", img: "ivory-kurta-pyjama-set",
      name: "Ivory Floral Block Print Kurta & Pyjama Set",
      cat: "kurta-sets", color: "Ivory", colorGroup: "white", fabric: "Cotton",
      price: 1799, mrp: 2999, tags: ["new"], occasion: ["Everyday"], soldOut: [],
      desc: "Crisp ivory cotton scattered with block printed florals. Easy, breathable and quietly pretty.",
      style: "Add a pop of colour with a pink potli or bright juttis.",
      fit: "Relaxed straight fit with an elasticated pyjama waist.",
      care: ["Kurta: Cotton", "Bottom: Cotton", "Machine wash cold", "Do not bleach"],
      specs: { "Top shape": "Straight", "Neck": "Mandarin collar", "Sleeves": "Three-quarter", "Top length": "Knee length", "Bottom": "Pyjama", "Dupatta": "Without dupatta", "Pattern": "Block print" }
    },
    {
      slug: "white-floral-printed-kurta-set", img: "white-floral-kurta-set",
      name: "White Floral Printed Cotton Kurta Set",
      cat: "kurta-sets", color: "White", colorGroup: "white", fabric: "Cotton",
      price: 1699, mrp: 2899, tags: [], occasion: ["Everyday", "Workwear"], soldOut: ["XXL"],
      desc: "A clean white kurta set with delicate floral print. Office Mondays to Sunday brunch, sorted.",
      style: "Style with a tan tote and minimal gold jewellery.",
      fit: "Straight fit, true to size.",
      care: ["Kurta: Cotton", "Bottom: Cotton", "Machine wash cold", "Dry in shade"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Knee length", "Bottom": "Straight pants", "Dupatta": "Without dupatta", "Pattern": "Floral print" }
    },
    {
      slug: "sandstone-printed-kurta-palazzo", img: "sandstone-kurta-palazzo",
      name: "Sandstone Printed Kurta with Palazzo",
      cat: "kurta-sets", color: "Sandstone Beige", colorGroup: "white", fabric: "Cotton",
      price: 1599, mrp: 2799, tags: ["bestseller"], occasion: ["Workwear", "Everyday"], soldOut: [],
      desc: "Warm sandstone print with wide, swishy palazzos. Effortless comfort that still looks put together.",
      style: "Pair with block heels and a structured bag for the workday.",
      fit: "Straight kurta with relaxed palazzos.",
      care: ["Kurta: Cotton", "Bottom: Cotton", "Machine wash cold", "Warm iron"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Knee length", "Bottom": "Palazzo", "Dupatta": "Without dupatta", "Pattern": "Printed" }
    },
    {
      slug: "indigo-leaf-print-kurta-set", img: "indigo-leaf-kurta-set",
      name: "Indigo Leaf Print Cotton Kurta Set",
      cat: "kurta-sets", color: "Indigo Navy", colorGroup: "blue", fabric: "Cotton",
      price: 1999, mrp: 3499, tags: ["new", "bestseller"], occasion: ["Everyday", "Workwear"], soldOut: [],
      desc: "Deep indigo cotton with a scattered leaf print and matching pants. Soft against the skin and made to move with you.",
      style: "Team with silver jewellery and white sneakers for an easy weekend look.",
      fit: "Relaxed straight fit with side pockets.",
      care: ["Kurta: Cotton", "Bottom: Cotton", "Machine wash cold, inside out", "Wash separately"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Knee length", "Bottom": "Straight pants", "Dupatta": "Without dupatta", "Pattern": "Leaf print" }
    },

    /* ---------- Anarkalis ---------- */
    {
      slug: "rani-pink-flared-anarkali", img: "rani-pink-anarkali",
      name: "Rani Pink Flared Anarkali Kurta",
      cat: "anarkalis", color: "Rani Pink", colorGroup: "pink", fabric: "Viscose georgette",
      price: 2699, mrp: 4999, tags: ["bestseller"], occasion: ["Festive", "Wedding guest"], soldOut: [],
      desc: "Our signature rani pink in a generously flared anarkali. Every turn is a moment.",
      style: "Gold jhumkas, a bindi and mojaris, nothing more needed.",
      fit: "Fitted bodice with a full flare from the waist.",
      care: ["Kurta: Viscose georgette", "Lining: Cotton", "Dry clean only"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Solid" }
    },
    {
      slug: "mulberry-purple-anarkali", img: "mulberry-anarkali",
      name: "Mulberry Purple Anarkali Kurta",
      cat: "anarkalis", color: "Mulberry Purple", colorGroup: "purple", fabric: "Georgette",
      price: 2799, mrp: 5199, tags: ["new"], occasion: ["Festive", "Party"], soldOut: ["XS"],
      desc: "Deep mulberry georgette that falls into soft, fluid flares. Rich colour, easy drape.",
      style: "Pair with silver statement earrings and a metallic clutch.",
      fit: "Fitted at the bust with a full flare below.",
      care: ["Kurta: Georgette", "Lining: Viscose", "Dry clean only"],
      specs: { "Top shape": "Anarkali", "Neck": "V-neck", "Sleeves": "Full sleeves", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Solid" }
    },
    {
      slug: "orchid-ivory-anarkali", img: "orchid-anarkali",
      name: "Orchid & Ivory Anarkali Kurta",
      cat: "anarkalis", color: "Orchid", colorGroup: "purple", fabric: "Rayon",
      price: 2899, mrp: 5299, tags: ["new"], occasion: ["Festive"], soldOut: [],
      desc: "Orchid purple meets soft ivory in a twirl-ready anarkali. Light, airy and festive.",
      style: "Go with pearl drops and pastel juttis.",
      fit: "Fitted bodice with a gathered flare.",
      care: ["Kurta: Rayon", "Hand wash cold", "Dry in shade"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Printed" }
    },
    {
      slug: "wildberry-magenta-anarkali", img: "wildberry-anarkali",
      name: "Wildberry Magenta Anarkali Kurta",
      cat: "anarkalis", color: "Wildberry Magenta", colorGroup: "pink", fabric: "Rayon",
      price: 2699, mrp: 4999, tags: ["bestseller"], occasion: ["Festive", "Party"], soldOut: [],
      desc: "Vivid wildberry magenta with crisp white accents. A bright, happy anarkali for long celebration days.",
      style: "Silver jhumkas and kohl-rimmed eyes complete it.",
      fit: "Fitted at the bust, flared from the waist.",
      care: ["Kurta: Rayon", "Hand wash cold", "Wash separately"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Printed" }
    },
    {
      slug: "rose-garden-anarkali-dupatta", img: "rose-garden-anarkali",
      name: "Rose Garden Anarkali with Dupatta",
      cat: "anarkalis", color: "Rose Red", colorGroup: "red", fabric: "Georgette",
      price: 3299, mrp: 5999, tags: ["bestseller"], occasion: ["Festive", "Wedding guest"], soldOut: ["XXL"],
      desc: "Rose reds and pinks in a flowing anarkali with a matching dupatta. Romantic, festive and easy to wear all day.",
      style: "Pair with kundan jewellery and a soft, wavy blow-dry.",
      fit: "Fitted bodice with a full flare.",
      care: ["Kurta: Georgette", "Dupatta: Georgette", "Dry clean only"],
      specs: { "Top shape": "Anarkali", "Neck": "Sweetheart neck", "Sleeves": "Full sleeves", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "With dupatta", "Pattern": "Printed" }
    },
    {
      slug: "midnight-velvet-anarkali", img: "midnight-velvet-suit-set",
      name: "Midnight Blue Embroidered Velvet Anarkali",
      cat: "anarkalis", color: "Midnight Blue", colorGroup: "blue", fabric: "Velvet",
      price: 4799, mrp: 8999, tags: ["new"], occasion: ["Wedding guest", "Party"], soldOut: ["XS"],
      desc: "Plush midnight velvet with fine embroidery. Winter weddings, sorted.",
      style: "Gold jewellery, a velvet potli and a shawl for cooler evenings.",
      fit: "Structured bodice with a full, weighted flare.",
      care: ["Kurta: Velvet", "Lining: Satin", "Dry clean only", "Store folded, not hung"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Full sleeves", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Embroidered" }
    },
    {
      slug: "ivory-floral-print-anarkali", img: "ivory-floral-anarkali",
      name: "Ivory Floral Print Anarkali Kurta",
      cat: "anarkalis", color: "Ivory", colorGroup: "white", fabric: "Rayon",
      price: 2399, mrp: 4299, tags: [], occasion: ["Everyday", "Festive"], soldOut: [],
      desc: "Ivory ground with sunny florals, cut into an easy anarkali. Light enough for daytime, pretty enough for the function.",
      style: "Style with gold hoops and tan flats.",
      fit: "Relaxed fit through the body with a soft flare.",
      care: ["Kurta: Rayon", "Hand wash cold", "Dry in shade"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Calf length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Floral print" }
    },
    {
      slug: "sky-blue-floral-anarkali", img: "sky-floral-anarkali",
      name: "Sky Blue Floral Anarkali Kurta",
      cat: "anarkalis", color: "Sky Blue", colorGroup: "blue", fabric: "Rayon",
      price: 2399, mrp: 4299, tags: ["new"], occasion: ["Everyday"], soldOut: [],
      desc: "Cool sky blues with a scattered floral print. Breezy, fuss-free and easy to love.",
      style: "Pair with silver jewellery and white juttis.",
      fit: "Relaxed fit with a soft flare.",
      care: ["Kurta: Rayon", "Hand wash cold", "Do not wring"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Calf length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Floral print" }
    },
    {
      slug: "pearl-white-flared-anarkali", img: "pearl-white-anarkali",
      name: "Pearl White Flared Anarkali Kurta",
      cat: "anarkalis", color: "Pearl White", colorGroup: "white", fabric: "Cotton",
      price: 2599, mrp: 4599, tags: ["new"], occasion: ["Festive", "Everyday"], soldOut: [],
      desc: "A clean pearl-white anarkali with a generous flare. Your blank canvas for colourful dupattas and statement jewellery.",
      style: "Add a bright bandhani dupatta for a mehendi look.",
      fit: "Fitted bodice with a full flare.",
      care: ["Kurta: Cotton", "Hand wash cold", "Do not bleach"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Ankle length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Solid" }
    },
    {
      slug: "kaleidoscope-print-anarkali", img: "kaleidoscope-anarkali",
      name: "Kaleidoscope Print Anarkali Kurta",
      cat: "anarkalis", color: "Multicolour", colorGroup: "multi", fabric: "Rayon",
      price: 2499, mrp: 4499, tags: [], occasion: ["Everyday", "Festive"], soldOut: ["XL"],
      desc: "A playful multicolour print in a flowing anarkali. Bright, cheerful and made for good days.",
      style: "Keep jewellery minimal and let the print lead.",
      fit: "Relaxed fit with a soft flare.",
      care: ["Kurta: Rayon", "Hand wash cold", "Wash separately"],
      specs: { "Top shape": "Anarkali", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Calf length", "Bottom": "Not included", "Dupatta": "Without dupatta", "Pattern": "Printed" }
    },

    /* ---------- Co-ord sets ---------- */
    {
      slug: "blossom-pink-floral-co-ord-set", img: "blossom-co-ord-set",
      name: "Blossom Pink Floral Cotton Co-ord Set",
      cat: "co-ords", color: "Blossom Pink", colorGroup: "pink", fabric: "Cotton",
      price: 1899, mrp: 3499, tags: ["bestseller"], occasion: ["Everyday", "Workwear"], soldOut: [],
      desc: "Pink florals on soft cotton with a tie-neck top and relaxed pants. Brunch, errands or a day out, it does it all.",
      style: "Pair with a straw bag and white sneakers.",
      fit: "Relaxed top with straight pants.",
      care: ["Top: Cotton", "Bottom: Cotton", "Machine wash cold", "Dry in shade"],
      specs: { "Top shape": "Straight", "Neck": "Tie-up neck", "Sleeves": "Three-quarter", "Top length": "Hip length", "Bottom": "Straight pants", "Pattern": "Floral print" }
    },
    {
      slug: "crimson-floral-print-co-ord-set", img: "crimson-co-ord-set",
      name: "Crimson Floral Print Co-ord Set",
      cat: "co-ords", color: "Crimson", colorGroup: "red", fabric: "Cotton",
      price: 1999, mrp: 3599, tags: ["new"], occasion: ["Everyday"], soldOut: ["XS"],
      desc: "Bold crimson florals with wide-leg pants. Comfortable enough for home, chic enough for dinner.",
      style: "Gold hoops and a white bag keep it fresh.",
      fit: "Relaxed fit with wide-leg pants.",
      care: ["Top: Cotton", "Bottom: Cotton", "Machine wash cold", "Wash separately"],
      specs: { "Top shape": "Straight", "Neck": "Notch collar", "Sleeves": "Three-quarter", "Top length": "Hip length", "Bottom": "Wide-leg pants", "Pattern": "Floral print" }
    },
    {
      slug: "azure-floral-print-co-ord-set", img: "azure-co-ord-set",
      name: "Azure Floral Print Co-ord Set",
      cat: "co-ords", color: "Azure Blue", colorGroup: "blue", fabric: "Cotton",
      price: 1899, mrp: 3399, tags: [], occasion: ["Workwear", "Everyday"], soldOut: [],
      desc: "Azure florals in breathable cotton, made for long days at the desk and beyond.",
      style: "Loafers and a structured tote for the office.",
      fit: "Straight top with tapered pants.",
      care: ["Top: Cotton", "Bottom: Cotton", "Machine wash cold"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Hip length", "Bottom": "Straight pants", "Pattern": "Floral print" }
    },
    {
      slug: "lavender-floral-co-ord-set", img: "lavender-co-ord-set",
      name: "Lavender Floral Co-ord Set",
      cat: "co-ords", color: "Lavender", colorGroup: "purple", fabric: "Cotton",
      price: 1799, mrp: 3299, tags: ["new"], occasion: ["Everyday"], soldOut: [],
      desc: "Soft lavender florals in a matching set. Pretty, easy and endlessly re-wearable.",
      style: "Add gold statement earrings for an evening out.",
      fit: "Relaxed fit throughout.",
      care: ["Top: Cotton", "Bottom: Cotton", "Machine wash cold"],
      specs: { "Top shape": "Straight", "Neck": "V-neck", "Sleeves": "Three-quarter", "Top length": "Hip length", "Bottom": "Straight pants", "Pattern": "Floral print" }
    },
    {
      slug: "abstract-print-tunic-co-ord", img: "abstract-co-ord-set",
      name: "Abstract Print Tunic & Wide-Leg Pant Co-ord",
      cat: "co-ords", color: "Multicolour", colorGroup: "multi", fabric: "Cotton",
      price: 2099, mrp: 3799, tags: ["bestseller"], occasion: ["Workwear", "Everyday"], soldOut: [],
      desc: "A graphic abstract print on a long tunic with wide-leg pants. Modern, comfortable and made to be noticed.",
      style: "Keep accessories simple with a cream bag and flats.",
      fit: "Relaxed tunic with high-waisted wide-leg pants.",
      care: ["Top: Cotton", "Bottom: Cotton", "Machine wash cold, inside out"],
      specs: { "Top shape": "Tunic", "Neck": "Round neck", "Sleeves": "Three-quarter", "Top length": "Thigh length", "Bottom": "Wide-leg pants", "Pattern": "Abstract print" }
    },
    {
      slug: "wine-bell-sleeve-co-ord-set", img: "wine-co-ord-set",
      name: "Wine Bell-Sleeve Evening Co-ord Set",
      cat: "co-ords", color: "Wine", colorGroup: "red", fabric: "Rayon crepe",
      price: 2299, mrp: 4299, tags: ["new"], occasion: ["Party"], soldOut: [],
      desc: "A deep wine co-ord with dramatic bell sleeves, made for dinners and late-evening plans.",
      style: "Pair with heels and bold earrings.",
      fit: "Fluid fit with flared sleeves.",
      care: ["Top: Rayon crepe", "Bottom: Rayon crepe", "Hand wash cold", "Dry in shade"],
      specs: { "Top shape": "Straight", "Neck": "Round neck", "Sleeves": "Bell sleeves", "Top length": "Hip length", "Bottom": "Straight pants", "Pattern": "Printed" }
    }
  ]
};
