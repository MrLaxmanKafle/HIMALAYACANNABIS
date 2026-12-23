export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  date: string;
  /** Direct 40–60 word answer to the page's core question — the passage AI answer engines extract. */
  answer: string;
  lede: string;
  keyPoints: string[];
  sections: { h: string; ps: string[] }[];
  faq: { q: string; a: string }[];
};

export const articles: Article[] = [
  {
    slug: "is-cannabis-legal-in-nepal",
    title: "Is Cannabis Legal in Nepal?",
    metaTitle: "Is Cannabis Legal in Nepal? The Law, Explained",
    description:
      "What Nepali law actually says about cannabis, weed, marijuana, and hemp — the Narcotic Drugs (Control) Act 2033 and what is and isn't permitted.",
    keywords: [
      "is cannabis legal in Nepal",
      "is weed legal in Nepal",
      "marijuana Nepal law",
      "गाँजा नेपाल कानून",
      "Nepal cannabis law",
      "hemp legal Nepal",
    ],
    date: "2026-07-19",
    answer:
      "Recreational cannabis is illegal in Nepal under the Narcotic Drugs (Control) Act, 2033 (1976). Medical and industrial cannabis (hemp) is treated differently: it can be cultivated and processed only under licence from the relevant authority, with THC below 0.3% verified by certified laboratory testing. There is no legal recreational market for anyone, including tourists.",
    lede:
      "The short answer: recreational cannabis is illegal in Nepal, while medical and industrial cannabis (hemp) can operate only under licence. Here is what the law actually says.",
        keyPoints: [
      "Recreational cannabis is illegal in Nepal under the Narcotic Drugs (Control) Act, 2033 (1976).",
      "Medical and industrial cannabis (hemp) can operate only under licence from the relevant authority.",
      "Industrial hemp is defined by THC content below 0.3%, verified by certified laboratory testing.",
      "There is no legal recreational market in Nepal — offers to sell recreational cannabis are unlawful.",
    ],
    sections: [
      {
        h: "The general prohibition",
        ps: [
          "Cannabis (गाँजा) has been controlled in Nepal since the Narcotic Drugs (Control) Act, 2033 (1976 A.D.). Under the Act, unlicensed cultivation, production, sale, purchase, and consumption of cannabis are criminal offences. This ended an earlier era in which government-licensed hashish shops operated openly in Kathmandu.",
          "Anyone offering to sell recreational cannabis in Nepal today is operating outside the law. Himalaya Cannabis does not engage in any recreational transaction — our Articles of Association expressly prohibit it.",
        ],
      },
      {
        h: "The medical and industrial pathway",
        ps: [
          "The same legal framework that prohibits recreational use contemplates licensed activity for legitimate purposes. In recent years, momentum has grown to formalise medical and industrial cannabis: bills have been tabled in Nepal's federal parliament, and provincial frameworks — notably in Gandaki Province — have been developed for medical and industrial cannabis.",
          "Under these frameworks, industrial cannabis (hemp) is defined by its THC content — below 0.3% for industrial purposes — and every regulated activity (cultivation, processing, storage, sale, distribution) requires a licence from the relevant authority, along with mandatory laboratory testing.",
        ],
      },
      {
        h: "What this means in practice",
        ps: [
          "For consumers: there is no legal recreational market in Nepal. Claims to the contrary should be treated as scams or illegal offers.",
          "For farmers and businesses: legal participation is possible only through the licensing pathway — which is exactly the pathway Himalaya Cannabis Pvt. Ltd. is built on. Our founding documents commit us to operating only after obtaining the licences required under prevailing law, with certified lab testing of every product.",
          "This article is general information, not legal advice. The Nepali-language statutes and regulations in force govern.",
        ],
      },
    ],
    faq: [
      {
        q: "Is weed legal in Nepal?",
        a: "No. Recreational cannabis (weed/marijuana/ganja) is illegal in Nepal under the Narcotic Drugs (Control) Act, 2033 (1976). Only licensed medical and industrial cannabis activity is contemplated by law.",
      },
      {
        q: "Can tourists buy cannabis in Nepal?",
        a: "No. There is no legal recreational market in Nepal for anyone, including tourists. Street offers are illegal and often scams.",
      },
      {
        q: "Is hemp legal in Nepal?",
        a: "Industrial hemp (cannabis below 0.3% THC) can be cultivated and processed only under licence from the relevant authority, with mandatory certified laboratory testing.",
      },
    ],
  },
  {
    slug: "hemp-vs-marijuana-difference",
    title: "Hemp vs Marijuana: What's the Difference?",
    metaTitle: "Hemp vs Marijuana vs Cannabis — The Difference",
    description:
      "Hemp, marijuana, weed, cannabis, ganja — the same plant, different meanings. THC thresholds and legal definitions, and why it decides what's legal in Nepal.",
    keywords: [
      "hemp vs marijuana",
      "hemp vs weed difference",
      "what is hemp",
      "THC 0.3% hemp",
      "cannabis vs hemp Nepal",
    ],
    date: "2026-07-19",
    answer:
      "Hemp and marijuana are the same plant species, Cannabis sativa — the difference is THC content. Hemp contains below 0.3% THC and cannot intoxicate; marijuana is grown for high THC. In Nepal that distinction decides legality: hemp may be grown under licence, while recreational high-THC cannabis remains prohibited.",
    lede:
      "Cannabis, hemp, marijuana, weed, and ganja all refer to the same plant species — Cannabis sativa. The difference that matters, legally and practically, is THC.",
        keyPoints: [
      "Hemp and marijuana are the same plant species (Cannabis sativa) — the legal difference is THC content.",
      "Hemp contains below 0.3% THC and cannot intoxicate; marijuana is grown for high THC.",
      "Hemp is an industrial crop: fibre for textiles, seed (bhango) for food, and CBD for wellness.",
      "In Nepal, a certified lab report is what legally separates industrial hemp from prohibited cannabis.",
    ],
    sections: [
      {
        h: "One plant, two categories",
        ps: [
          "THC (tetrahydrocannabinol) is the psychoactive compound in cannabis. 'Marijuana' or 'weed' refers to cannabis grown and used for its intoxicating THC content. 'Hemp' refers to cannabis with THC so low it cannot intoxicate — internationally, and in Nepal's industrial framework, the threshold is below 0.3% THC.",
          "Hemp is an agricultural and industrial crop: its stalk yields fibre for textiles, rope, and paper; its seed (भाङ्गो, bhango) is a protein- and omega-rich food eaten in Nepali hill kitchens for generations; its flowers can yield CBD, a non-intoxicating compound used in wellness products.",
        ],
      },
      {
        h: "Why the distinction decides legality",
        ps: [
          "Nepal's legal framework treats these categories completely differently. Recreational, high-THC cannabis remains prohibited under the Narcotic Drugs (Control) Act, 2033. Industrial hemp and medical cannabis can be cultivated and processed under licence, with mandatory laboratory testing to verify THC content.",
          "That is why certified testing sits at the centre of everything Himalaya Cannabis does: the lab report is what legally separates an industrial hemp crop from a prohibited one.",
        ],
      },
      {
        h: "Why it matters for Nepal",
        ps: [
          "The Himalaya is one of the plant's native homes — cannabis grows wild across Nepal's hills. A regulated hemp industry lets Nepal turn a plant it already has into fibre, food, wellness products, and export earnings, without touching the recreational market. That is the opportunity our company exists to build.",
        ],
      },
    ],
    faq: [
      {
        q: "Does hemp get you high?",
        a: "No. Hemp is defined by THC content below 0.3%, far too low to intoxicate. Its value is in fibre, seed, and non-intoxicating compounds like CBD.",
      },
      {
        q: "Is hemp the same as weed?",
        a: "Botanically the same species, legally opposite categories. Weed/marijuana is high-THC cannabis and is illegal in Nepal; hemp is low-THC industrial cannabis that can be grown under licence.",
      },
    ],
  },
  {
    slug: "hemp-in-nepal-history",
    title: "Hemp in Nepal: A Himalayan Heritage",
    metaTitle: "Hemp in Nepal — History, Bhango, and Himalayan Hemp Textiles",
    description:
      "From bhango chutney to hand-woven hemp cloth of the far-western hills — the history of cannabis in Himalayan life, and its modern legal revival.",
    keywords: [
      "Nepal hemp",
      "Himalayan hemp",
      "bhango",
      "भाङ्गो",
      "hemp textiles Nepal",
      "hemp history Nepal",
    ],
    date: "2026-07-19",
    answer:
      "Cannabis has grown wild across Nepal's hills for centuries — used for rope, hand-woven cloth, and bhango (hemp seed) in Himalayan kitchens. Government-licensed hashish shops operated openly in Kathmandu until the Narcotic Drugs (Control) Act, 2033 (1976) prohibited cannabis. A licensed medical and industrial hemp framework is now taking shape.",
    lede:
      "Long before 'hemp' became a global wellness keyword, Himalayan households were weaving it, eating it, and trading it. Nepal's relationship with this plant is measured in centuries.",
        keyPoints: [
      "Cannabis grows wild across Nepal's hills — the Himalaya is one of the plant's native homes.",
      "Hemp seed (bhango, भाङ्गो) has been a traditional protein-rich food in Nepali hill kitchens for generations.",
      "Hand-woven hemp cloth remains a living craft tradition in Nepal's far-western districts.",
      "Nepal prohibited cannabis in 1976; today's medical and industrial frameworks are reviving the heritage crop legally.",
    ],
    sections: [
      {
        h: "A plant of the hills",
        ps: [
          "Cannabis grows wild across Nepal's mid-hills and Himalayan valleys — it is, botanically, at home here. Hill communities have long twisted its bast fibre into rope and woven it into coarse, extraordinarily durable cloth. In Nepal's far-western districts, hand-woven hemp fabric remains a living craft tradition.",
          "In the kitchen, hemp seed — भाङ्गो (bhango) — is roasted and ground into achar (chutney) and eaten with dhido and rice. It is one of the most protein- and omega-rich foods in the traditional hill diet, eaten for generations without any association with intoxication.",
        ],
      },
      {
        h: "Prohibition and pause",
        ps: [
          "In the early 1970s, under international pressure, Nepal closed its licensed hashish shops, and the Narcotic Drugs (Control) Act, 2033 (1976) brought cannabis under criminal control. The recreational trade ended — but so, largely, did the legitimate agricultural use of a native crop, leaving hill farmers without one of their traditional materials.",
        ],
      },
      {
        h: "The revival",
        ps: [
          "Today, as countries worldwide separate industrial hemp from recreational cannabis, Nepal is moving to reclaim its heritage crop through medical and industrial licensing frameworks. Himalayan provenance — the same story that sells Nepali tea, pashmina, and handicrafts — gives Nepali hemp a premium position in global markets for textiles, seed foods, and wellness products.",
          "Himalaya Cannabis Pvt. Ltd. was founded on exactly this thesis: licensed cultivation in the hills, certified testing, and products that carry the Himalaya's name honestly.",
        ],
      },
    ],
    faq: [
      {
        q: "What is bhango?",
        a: "Bhango (भाङ्गो) is hemp seed — a traditional Nepali food, roasted and ground into achar (chutney). It is rich in complete protein and omega fatty acids and has no intoxicating effect.",
      },
      {
        q: "Does Nepal have a hemp textile tradition?",
        a: "Yes. Hill communities have woven hemp fibre into rope and durable cloth for centuries, and hand-woven hemp fabric remains a living craft in Nepal's far-western districts.",
      },
    ],
  },
  {
    slug: "medical-cannabis-nepal",
    title: "Medical Cannabis in Nepal: The Emerging Framework",
    metaTitle: "Medical Cannabis in Nepal — Licensing, Framework & Future",
    description:
      "How Nepal's medical cannabis framework is taking shape: provincial initiatives, licensing requirements, lab testing, and what a legal sector could mean.",
    keywords: [
      "medical cannabis Nepal",
      "medical marijuana Nepal",
      "cannabis licence Nepal",
      "Gandaki cannabis framework",
    ],
    date: "2026-07-19",
    answer:
      "Nepal's medical cannabis framework is still being formalised. Bills have been tabled in the federal parliament, and provincial frameworks — notably in Gandaki Province — have been developed. Under these, every regulated activity requires a licence from the relevant authority plus mandatory certified laboratory testing. No open medical cannabis market operates today.",
    lede:
      "Medical cannabis in Nepal is not a free-for-all — it is an emerging licensed framework. Here is how it is structured and where it is heading.",
        keyPoints: [
      "Medical cannabis in Nepal is an emerging licensed framework, not an open market.",
      "Bills have been tabled federally, and Gandaki Province has developed a medical and industrial cannabis framework.",
      "Every regulated activity requires a licence plus certified laboratory testing of products.",
      "Nepal's ayurvedic tradition gives it a distinctive position in plant-based medicine.",
    ],
    sections: [
      {
        h: "The framework taking shape",
        ps: [
          "Nepal's path to medical cannabis runs through licensing, not liberalisation. Bills tabled in the federal parliament and provincial frameworks — notably Gandaki Province's medical and industrial cannabis framework — contemplate licensed cultivation, processing, and distribution for medical purposes, under the oversight of the relevant authorities and within the Narcotic Drugs (Control) Act's structure.",
          "Two requirements anchor the framework: a licence before any regulated activity begins, and certified laboratory testing of products for THC/CBD content and quality.",
        ],
      },
      {
        h: "What medical cannabis could mean for Nepal",
        ps: [
          "Medically, cannabis-derived preparations are used internationally for conditions including chronic pain, epilepsy, and chemotherapy side-effects — always under medical supervision. Economically, a licensed medical sector would create skilled agricultural and laboratory employment in regions with few alternatives.",
          "Nepal also has a deep ayurvedic tradition in which cannabis preparations have a documented historical place, giving the country a distinctive position in plant-based medicine.",
        ],
      },
      {
        h: "Our position",
        ps: [
          "Himalaya Cannabis is building for this framework, not around it: our founding documents commit us to obtaining every required licence before operating, testing every product at a certified laboratory, and never engaging in recreational transactions. When the medical framework opens, compliance-first operators will be the ones positioned to serve it.",
          "This article is general information, not medical or legal advice.",
        ],
      },
    ],
    faq: [
      {
        q: "Is medical marijuana legal in Nepal?",
        a: "Medical cannabis in Nepal is possible only through an emerging licensing framework — provincial frameworks such as Gandaki's and bills tabled in parliament. It is not an open or recreational market.",
      },
      {
        q: "Who can grow medical cannabis in Nepal?",
        a: "Only operators holding the licences required under prevailing law, with certified laboratory testing of products. Unlicensed cultivation remains a criminal offence.",
      },
    ],
  },
  {
    slug: "cbd-in-nepal",
    title: "CBD in Nepal: What It Is and Where It Stands",
    metaTitle: "CBD in Nepal — What Is CBD, Is It Legal, and What's Next",
    description:
      "CBD (cannabidiol) explained: what it is, how it differs from THC, its wellness uses worldwide, and how Nepal's licensing framework treats CBD products.",
    keywords: [
      "CBD Nepal",
      "CBD oil Nepal",
      "what is CBD",
      "cannabidiol Nepal",
      "hemp oil Nepal",
    ],
    date: "2026-07-19",
    answer:
      "CBD falls under Nepal's cannabis licensing framework. There is no legal open CBD market in Nepal today — lawful production and sale become possible only through the medical and industrial licensing pathway, with certified laboratory testing. Any shop currently selling CBD openly in Nepal is operating outside that framework.",
    lede:
      "CBD is the cannabis compound that doesn't get you high — and it has built a global wellness industry. Here's what it is and how it fits Nepal's framework.",
        keyPoints: [
      "CBD (cannabidiol) is a non-intoxicating cannabis compound, typically extracted from industrial hemp.",
      "CBD is not the same as hemp seed oil — seed oil is a food product with no meaningful cannabinoids.",
      "In Nepal, CBD products require licensing under the medical and industrial cannabis framework.",
      "Himalayan provenance plus ayurvedic tradition position Nepali CBD as a distinctive export category.",
    ],
    sections: [
      {
        h: "What CBD is",
        ps: [
          "CBD (cannabidiol) is one of over a hundred cannabinoids in the cannabis plant. Unlike THC, it is non-intoxicating. Globally, CBD appears in tinctures, topicals, balms, and cosmetics, marketed for calm, recovery, and skin care. It is typically extracted from industrial hemp — cannabis below the 0.3% THC threshold.",
          "CBD is distinct from hemp seed oil: seed oil is a food product cold-pressed from bhango seeds and contains no meaningful cannabinoids, while CBD is extracted from the plant's flowers and leaves.",
        ],
      },
      {
        h: "CBD under Nepal's framework",
        ps: [
          "In Nepal, CBD products fall under the same principle as all cannabis derivatives: they require the licences prescribed by prevailing law, and certified laboratory testing to verify THC content. There is no free market for CBD in Nepal today — production and sale become possible through the medical and industrial licensing pathway as it comes into force.",
          "Himalaya Cannabis's planned CBD and wellness line will launch only under licence, with every batch lab-verified. That is stated plainly on our products page, and it will stay that way.",
        ],
      },
      {
        h: "The Himalayan angle",
        ps: [
          "High-altitude, low-input cultivation and Himalayan provenance are genuine differentiators in a crowded global CBD market. Combined with Nepal's ayurvedic tradition — where cannabis oils have a documented place — Nepali CBD can be a distinctive export category rather than a commodity.",
        ],
      },
    ],
    faq: [
      {
        q: "Is CBD legal in Nepal?",
        a: "CBD falls under Nepal's cannabis licensing framework: production and sale become possible only through the medical and industrial licensing pathway, with certified lab testing. There is no free CBD market in Nepal today.",
      },
      {
        q: "Does CBD get you high?",
        a: "No. CBD (cannabidiol) is non-intoxicating. The intoxicating compound in cannabis is THC, which industrial hemp contains only below 0.3%.",
      },
    ],
  },
  {
    slug: "hemp-products-guide",
    title: "What Can Hemp Make? A Guide to Hemp Products",
    metaTitle: "Hemp Products Guide — Textiles, Oil, Bhango, Cosmetics",
    description:
      "Fibre, yarn, fabric, hemp seed oil, bhango foods, CBD wellness, ayurvedic oils, and cosmetics — a practical guide to what the hemp plant can make.",
    keywords: [
      "hemp products",
      "hemp seed oil Nepal",
      "hemp fabric Nepal",
      "hemp clothing Nepal",
      "bhango products",
    ],
    date: "2026-07-19",
    answer:
      "Hemp yields four product families from one plant: bast fibre for textiles, rope, and paper; seed (bhango) for food, flour, and cold-pressed oil; flower extracts including CBD for wellness products; and hemp seed oil as a base for soaps and cosmetics.",
    lede:
      "Few crops make cloth, food, medicine, and cosmetics at once. A guide to the hemp plant's product families — and which ones Nepal is best placed to win.",
        keyPoints: [
      "Hemp yields four product families at once: fibre textiles, seed foods, extracts, and cosmetics.",
      "Hemp bast fibre is among the strongest natural fibres — ideal for durable, breathable textiles.",
      "Hemp seed (bhango) is a complete protein rich in omega-3 and omega-6.",
      "Nepal's craft weaving tradition and Himalayan provenance are premium differentiators for export.",
    ],
    sections: [
      {
        h: "Fibre: textiles, rope, and paper",
        ps: [
          "Hemp bast fibre is among the strongest natural fibres. It makes durable, breathable textiles that soften with wear, plus rope, canvas, and specialty paper. Nepal's hand-weaving tradition gives Nepali hemp fabric a craft story mass-produced textiles can't copy — a natural premium export.",
        ],
      },
      {
        h: "Seed: bhango foods and oil",
        ps: [
          "Hemp seed (भाङ्गो) is a complete protein rich in omega-3 and omega-6. It is eaten whole and roasted, ground into flour, pressed into cold-pressed cooking and finishing oil, and blended into foods. In Nepal it needs no introduction — hill kitchens have used it for generations.",
        ],
      },
      {
        h: "Extracts: CBD and wellness",
        ps: [
          "From hemp flowers, CBD extraction supplies tinctures, topicals, and cosmetics — a licensed, lab-tested category worldwide. Paired with Nepal's ayurvedic formulation tradition, extracts become medicinal oils and therapeutic blends with a genuinely Nepali identity.",
        ],
      },
      {
        h: "Cosmetics and beyond",
        ps: [
          "Hemp seed oil's fatty-acid profile makes it a strong base for soaps, creams, and hair care. Further afield, hemp finds use in bio-composites, insulation ('hempcrete'), and animal feed — categories that grow as supply matures.",
          "Himalaya Cannabis is building five of these families — textiles, seed foods, CBD wellness, ayurvedic formulations, and cosmetics — on one licensed, lab-tested Himalayan supply chain. See our products page for current status.",
        ],
      },
    ],
    faq: [
      {
        q: "What products are made from hemp?",
        a: "Textiles, rope, and paper from the fibre; foods and cold-pressed oil from the seed (bhango); CBD wellness products from the flowers; and soaps and cosmetics from the seed oil.",
      },
      {
        q: "Is hemp seed oil the same as CBD oil?",
        a: "No. Hemp seed oil is a food oil pressed from seeds and contains no meaningful cannabinoids. CBD oil is an extract from the plant's flowers and leaves and falls under cannabis licensing rules.",
      },
    ],
  },
  {
    slug: "hemp-seed-oil-vs-cbd-oil",
    title: "Hemp Seed Oil vs CBD Oil: What's the Difference?",
    metaTitle: "Hemp Seed Oil vs CBD Oil — The Difference, Explained",
    description:
      "Hemp seed oil and CBD oil are not the same product — different part of the plant, different composition, different legal footing. How to tell them apart.",
    keywords: [
      "hemp seed oil vs cbd oil",
      "hemp oil vs cbd oil",
      "is hemp oil the same as cbd oil",
      "difference between hemp oil and cbd oil",
      "hemp seed oil Nepal",
      "CBD oil Nepal",
    ],
    date: "2026-08-11",
    answer:
      "Hemp seed oil and CBD oil are different products. Hemp seed oil is cold-pressed from the seed and contains negligible cannabinoids — a food and cosmetic oil valued for its omega-3 and omega-6 fatty acids. CBD oil is extracted from flower and leaf specifically for cannabinoid content, and falls under cannabis licensing law.",
    lede: "The single most confused pair of terms in the entire hemp industry — different part of the plant, different chemistry, different legal status. Here is the actual difference, plainly stated.",
    keyPoints: [
      "Hemp seed oil is cold-pressed from the seed and contains no meaningful THC or CBD — it is a food and cosmetic oil.",
      "CBD oil is extracted from the flower and leaf, and contains cannabinoids — it falls under cannabis licensing law.",
      "Hemp seed oil is valued for its omega-3 and omega-6 fatty-acid profile; CBD oil's value is its cannabinoid content.",
      "In Nepal, hemp seed oil and CBD oil sit on different points of the same licensing pathway, not different plants.",
    ],
    sections: [
      {
        h: "Different part of the plant",
        ps: [
          "Hemp seed oil is cold-pressed from the plant's seed — the same part of the plant Himalayan kitchens have roasted and ground into bhango for generations. Seeds contain negligible cannabinoids, whether THC or CBD, because cannabinoids form in the plant's resin glands, concentrated in the flower and surrounding leaf — not the seed.",
          "CBD oil, by contrast, is extracted from flower and leaf material specifically to capture those cannabinoids. It is a plant extract, not a pressed food oil, and its entire value proposition is the cannabinoid content hemp seed oil simply doesn't have.",
        ],
      },
      {
        h: "Different composition, different use",
        ps: [
          "Hemp seed oil's profile is dominated by polyunsaturated fatty acids — omega-3 and omega-6 in a favourable ratio — which is why it is used as a food oil, a culinary finishing oil, and a cosmetic carrier oil. It will not produce any cannabinoid-related effect, because it essentially doesn't contain any.",
          "CBD oil is valued specifically for cannabidiol, sometimes alongside minor cannabinoids, formulated into tinctures, topicals, and wellness products. The two oils can look similar in a bottle and are routinely confused in casual conversation and in search — but they are made for, and formulated for, entirely different purposes.",
        ],
      },
      {
        h: "Different legal footing in Nepal",
        ps: [
          "Hemp seed, pressed for oil, is a food product — the same plant part Nepali kitchens have used without controversy for generations. CBD, extracted from flower, sits inside Nepal's cannabis licensing framework: production and sale become lawful only through the medical and industrial pathway, with certified laboratory testing, once the relevant licences are in place.",
          "Practically, this means the two products move on different timelines. See our hemp seed oil and CBD oil pages for the current status of each.",
        ],
      },
    ],
    faq: [
      {
        q: "Is hemp oil the same as CBD oil?",
        a: "No — 'hemp oil' usually refers to hemp seed oil, a food and cosmetic oil pressed from the seed with no meaningful cannabinoid content. CBD oil is a cannabinoid extract from the flower and leaf. That ambiguity in the phrase 'hemp oil' is exactly why we always specify which one we mean.",
      },
      {
        q: "Does hemp seed oil get you high?",
        a: "No. Hemp seed oil contains negligible THC or CBD, because cannabinoids form in the flower's resin glands, not the seed. It has no intoxicating or cannabinoid effect.",
      },
      {
        q: "Which one should I use for skincare formulation?",
        a: "Hemp seed oil is a widely used cosmetic carrier oil (INCI name: Cannabis Sativa Seed Oil), valued for its fatty-acid profile. CBD oil is chosen specifically for cannabinoid-related formulations. Tell us your application and we can advise which fits.",
      },
    ],
  },
  {
    slug: "hemp-cannabis-glossary-nepal",
    title: "Hemp & Cannabis Glossary — Key Terms Explained",
    metaTitle: "Hemp & Cannabis Glossary Nepal — Bhango, THC, CBD & More",
    description:
      "A plain-language glossary of hemp and cannabis terms used in Nepal — bhango, THC, CBD, industrial hemp, allo, decortication, and more.",
    keywords: [
      "hemp glossary",
      "cannabis terms Nepal",
      "bhango meaning",
      "what is THC",
      "what is CBD",
      "hemp terminology",
    ],
    date: "2026-08-11",
    answer:
      "Bhango (भाङ्गो) is the Nepali word for hemp seed. THC is the intoxicating cannabinoid; CBD is non-intoxicating. 'Industrial hemp' is a legal category defined by THC below 0.3%, not a separate plant species. Allo is Himalayan nettle, an unrelated bast-fibre plant often blended with hemp.",
    lede: "Cannabis and hemp carry a dense vocabulary — Nepali and English, botanical and legal. Here is what the terms you'll see across this site actually mean.",
    keyPoints: [
      "Bhango (भाङ्गो) is the Nepali word for hemp seed, not the plant itself.",
      "THC and CBD are both cannabinoids, but only THC is intoxicating.",
      "'Industrial hemp' is a legal category (THC below 0.3%), not a separate species.",
      "Fibre-processing terms like decortication and cottonising describe turning raw stalk into usable fibre.",
    ],
    sections: [
      {
        h: "Plant & botanical terms",
        ps: [
          "Cannabis sativa — the plant species that includes both industrial hemp and higher-THC drug-type cannabis; the difference between them is chemistry, not botany.",
          "Hemp — the common name for cannabis grown and regulated for its low THC content (below 0.3% under most industrial frameworks, including Nepal's), used for fibre, seed, and CBD.",
          "Cultivar — a cultivated variety of the plant bred for specific traits: fibre yield, seed yield, or cannabinoid content.",
          "Bast fibre — the strong outer fibre found in the stems of hemp and related plants (allo, jute, banana); the source of textile-grade hemp fibre.",
        ],
      },
      {
        h: "Cannabinoids & compounds",
        ps: [
          "THC (tetrahydrocannabinol) — the cannabinoid responsible for cannabis's intoxicating effect, and the compound Nepal's 0.3% industrial threshold measures.",
          "CBD (cannabidiol) — a non-intoxicating cannabinoid used in wellness and cosmetic formulations, extracted mainly from flower and leaf.",
          "Cannabinoid — any of the chemical compounds unique to the cannabis plant, of which THC and CBD are the best known.",
        ],
      },
      {
        h: "Nepali & regional terms",
        ps: [
          "Bhango (भाङ्गो) — the Nepali word for hemp seed, traditionally roasted and ground into achar in Himalayan hill kitchens. It refers to the seed, not the plant or any intoxicating compound.",
          "Allo — the Nepali name for Himalayan nettle (Girardinia diversifolia), an unrelated bast-fibre plant long hand-processed in Nepal's hills, often blended with hemp fibre in textiles.",
          "Ganja (गाँजा) — the Nepali legal and common term for cannabis, used in the Narcotic Drugs (Control) Act and in everyday speech alike.",
        ],
      },
      {
        h: "Processing & compliance terms",
        ps: [
          "Decortication — mechanically separating bast fibre from the woody core (hurd) of the stalk, the first processing step after harvest.",
          "Cottonising — a further mechanical process that softens bast fibre to a texture closer to cotton, suited to fine spinning.",
          "Certificate of analysis (COA) — a lab report verifying a product's cannabinoid content and purity; mandatory before licensed cannabis products can move under Nepal's framework.",
          "Seed-to-sale tracking — record-keeping that traces a product from cultivation through processing to final sale, used to demonstrate regulatory compliance.",
        ],
      },
    ],
    faq: [
      {
        q: "What does bhango mean?",
        a: "Bhango (भाङ्गो) is the Nepali word for hemp seed — the food product Himalayan kitchens have used for generations. It refers specifically to the seed, not the whole plant or any intoxicating compound.",
      },
      {
        q: "What's the difference between THC and CBD?",
        a: "Both are cannabinoids found in the cannabis plant. THC is intoxicating and is the compound THC-limit laws, including Nepal's 0.3% industrial threshold, regulate. CBD is non-intoxicating and used in wellness and cosmetic products.",
      },
    ],
  },
  {
    slug: "bhango-hemp-seed-guide",
    title: "Bhango: A Buyer's Guide to Himalayan Hemp Seed",
    metaTitle: "Bhango (Hemp Seed) — Uses, Grades & Buying Guide | Nepal",
    description:
      "What bhango (Himalayan hemp seed) is, whole vs hulled seed, what it is used for, the THC limits food buyers are held to, and how to buy it wholesale from Nepal.",
    keywords: [
      "bhango",
      "भाङ्गो",
      "hemp seed Nepal",
      "buy hemp seed wholesale",
      "whole hemp seed vs hulled",
      "hemp seed THC limit",
      "Himalayan hemp seed",
    ],
    date: "2026-12-23",
    answer:
      "Bhango (भाङ्गो) is the seed of the hemp plant, a traditional food in Nepal's hills. It is not intoxicating. Buyers order it whole for roasting, pressing or animal feed, or hulled (hemp hearts) for food. Food markets cap THC: India's FSSAI allows at most 5 mg/kg in hemp seed.",
    lede:
      "In Nepali hill kitchens, roasted bhango ground into achar is everyday food. For buyers abroad it is a protein- and omega-rich seed with a mountain origin. Here is what to specify when you order it.",
    keyPoints: [
      "Bhango is hemp seed: a food, not a drug. Seeds carry only trace cannabinoids.",
      "Whole seed suits roasting, oil pressing and feed; hulled seed (hemp hearts) suits food brands.",
      "Food rules cap THC. India's FSSAI: 5 mg/kg in hemp seed, 10 mg/kg in hemp seed oil.",
      "Ask every supplier for a lot certificate of analysis covering THC, moisture and contaminants.",
    ],
    sections: [
      {
        h: "What bhango is",
        ps: [
          "Bhango is the seed of Cannabis sativa as it grows across Nepal's mid-hills. Families roast it and grind it with chilli, salt and lemon into bhango ko achar, eaten with rice or dhido. The seed itself contains only trace amounts of THC; the intoxicating compounds sit in the flowering tops, not the seed.",
          "Hulled hemp seed is about a third protein and almost half fat by weight: India's food standard sets minimums of 30% protein and 45% fat for it. The fat is mostly polyunsaturated, which is why cold-pressed hemp seed oil is valued for its omega-6 and omega-3 content.",
        ],
      },
      {
        h: "Whole or hulled: which to order",
        ps: [
          "Whole seed keeps its shell. It stores longer, roasts well, and is what oil presses and feed mills want. Hulled seed, often sold as hemp hearts, has the shell removed and is what food and snack brands put in bars, cereals and smoothies.",
          "Some markets only accept one form. India's FSSAI standard defines food-grade hemp seed as hulled and non-viable, so an Indian food importer should order hulled seed. Tell us your end use and destination and we quote the form that will clear.",
        ],
      },
      {
        h: "What to check before you buy",
        ps: [
          "Ask for a certificate of analysis on the lot you will receive, not a generic sheet. It should show total THC in mg/kg, moisture, and screens for heavy metals and microbes. Hemp takes up metals from soil, so where the crop was grown matters as much as how it was cleaned.",
          "Agree the grade (cleaned, sorted, hulled or whole), the moisture ceiling, the packing (25 kg bags are common), and the documents your customs will ask for. Our India and China buyer guides list those documents country by country.",
        ],
      },
    ],
    faq: [
      {
        q: "Does bhango get you high?",
        a: "No. Bhango is hemp seed, which carries only trace cannabinoids. Food standards cap THC in hemp seed at a few milligrams per kilogram, far below any intoxicating level.",
      },
      {
        q: "What is the difference between bhango and hemp hearts?",
        a: "Bhango is usually the whole seed with its shell. Hemp hearts are the same seed with the shell removed: softer, quicker to use in food, and the form India's FSSAI standard covers.",
      },
      {
        q: "Can I buy bhango wholesale from Nepal?",
        a: "Yes. Himalaya Cannabis supplies hemp seed wholesale and for export. Send the quantity, form and destination through the quote form at himalayacannabis.com/quote for a written price.",
      },
    ],
  },
  {
    slug: "hemp-fibre-guide",
    title: "Raw Hemp Fibre: What It Is and How to Buy It",
    metaTitle: "Raw Hemp Fibre — Uses, Grades & How to Buy from Nepal",
    description:
      "How hemp bast fibre is made, what it is used for, the grades buyers specify, and what to agree with a supplier when you buy raw hemp fibre from Nepal.",
    keywords: [
      "raw hemp fibre",
      "hemp fiber supplier",
      "buy hemp fibre",
      "hemp bast fibre",
      "hemp fibre Nepal",
      "hemp fibre grades",
    ],
    date: "2026-12-23",
    answer:
      "Raw hemp fibre is the long bast fibre stripped from the hemp stalk after retting. It is spun into yarn for cloth, twisted into rope and twine, and used in paper and composites. Buyers specify fibre length, cleanliness, colour and moisture. It trades as true hemp under HS heading 5302.",
    lede:
      "Hemp fibre is one of the oldest textiles in the Himalaya and one of the most wanted natural fibres in sustainable fashion today. A practical guide for buyers.",
    keyPoints: [
      "Bast fibre comes from the outer stalk; the woody core (hurd) is a separate product.",
      "Retting loosens fibre from the stalk; decortication or hand-stripping separates it.",
      "Buyers specify length, cleanliness, colour and moisture, and the bale size.",
      "Hemp fibre trades under HS 5302 (true hemp, raw or processed but not spun).",
    ],
    sections: [
      {
        h: "From stalk to fibre",
        ps: [
          "The hemp stalk has two parts: long bast fibres in the outer bark, and a woody core called hurd. After harvest the stalks are retted (left in the field or soaked in water so microbes loosen the bond between fibre and core), dried, and then broken and scutched by hand or decorticated by machine. What comes off is raw bast fibre, ready to be hackled, softened and spun.",
          "In Nepal's far-western hills this has been done by hand for generations, which is why Nepali hemp cloth and rope carry a craft story that machine-processed fibre does not.",
        ],
      },
      {
        h: "What it is used for",
        ps: [
          "Long, clean fibre goes to spinning for yarn and woven cloth. Shorter or coarser fibre goes to rope, twine, bags, paper pulp, insulation and natural-fibre composites. Many brands blend hemp with cotton, wool or allo to soften the hand while keeping hemp's strength.",
        ],
      },
      {
        h: "What to agree with a supplier",
        ps: [
          "Fibre length and grade, how clean it is (free of hurd and dust), colour, moisture at dispatch, and bale or bundle size. For export, add the documents: a phytosanitary certificate is the usual minimum, and the consignment must be free of soil and seeds. Hemp fibre is classified as true hemp under HS heading 5302.",
          "Ask for a sample before a full order. Fibre from different villages and seasons varies, and a sample is the only way to see whether it suits your spinning line.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the HS code for raw hemp fibre?",
        a: "Heading 5302: true hemp (Cannabis sativa L.), raw or processed but not spun. National subheadings vary, so confirm the full code with your customs broker.",
      },
      {
        q: "Is hemp fibre legal to import?",
        a: "Most countries treat raw hemp fibre as an ordinary plant fibre that needs a phytosanitary certificate. It contains no meaningful cannabinoids. Check your own country's rules; our India and China guides cover those two markets.",
      },
      {
        q: "Can I get a sample of Nepali hemp fibre?",
        a: "Yes. Ask for a sample with your quote at himalayacannabis.com/quote and tell us the end use, so we send the grade that fits.",
      },
    ],
  },
  {
    slug: "allo-himalayan-nettle-fibre",
    title: "Allo: The Himalayan Nettle Fibre",
    metaTitle: "Allo Fibre (Himalayan Giant Nettle) — Guide for Buyers | Nepal",
    description:
      "What allo (Girardinia diversifolia) is, where it grows in Nepal, how the fibre is made, what it is used for, and how textile buyers source it.",
    keywords: [
      "allo fibre",
      "allo Nepal",
      "Himalayan nettle fibre",
      "Girardinia diversifolia",
      "nettle fabric",
      "allo yarn wholesale",
    ],
    date: "2026-12-23",
    answer:
      "Allo is the Himalayan giant nettle (Girardinia diversifolia), which grows wild in Nepal's hill forests between about 1,200 and 3,000 metres. Its bark gives a long, strong, lustrous fibre that is hand-processed into yarn for cloth, bags, rugs and accessories, and exported to more than 70 countries.",
    lede:
      "Allo is Nepal's other bast fibre: a wild nettle gathered from community forests, cooked and beaten by hand into a fibre that buyers in Japan, Europe and North America seek out.",
    keyPoints: [
      "Allo is Girardinia diversifolia, the Himalayan giant nettle, a wild forest plant.",
      "It grows in moist forest shade at roughly 1,200 to 3,000 metres.",
      "Fibre is made by drying, soaking, boiling with ash and beating the bark.",
      "Allo products were exported to more than 70 countries in fiscal 2020/21.",
    ],
    sections: [
      {
        h: "Where allo comes from",
        ps: [
          "Allo grows in moist, shaded soil under deciduous forest in Nepal's hill districts, from about 1,200 to 3,000 metres. Most of it is gathered from community forests rather than farmed, because wild stands are still plentiful. Districts known for allo include Parbat, Rolpa, Sindhupalchok and Mugu.",
        ],
      },
      {
        h: "How the fibre is made",
        ps: [
          "Collectors cut the stems and sun-dry them, then soak the bark. It is boiled with wood ash and local clays, beaten with a wooden paddle, washed and dried into fibre. Machines can now do part of this, but most allo is still processed by hand by households who spin it into thread.",
        ],
      },
      {
        h: "Uses and market",
        ps: [
          "Allo yarn becomes woven cloth, jackets, shawls, bags, rugs, purses and shoes, often blended with wool or hemp. Nepal's allo sector reported exports to more than 70 countries, including the USA, Japan, Germany and Canada, in fiscal 2020/21, with around 5,270 households benefiting directly.",
          "For a brand, allo's appeal is its story as much as its hand: a wild Himalayan plant, harvested from community forests and processed by the families who live there.",
        ],
      },
      {
        h: "Buying allo",
        ps: [
          "Specify whether you want raw fibre, hand-spun thread or woven fabric, the colour (natural or dyed), and the volume. Raw fibre ships with a phytosanitary certificate. Ask for a sample first: hand-processed fibre varies between villages and seasons.",
        ],
      },
    ],
    faq: [
      {
        q: "Is allo the same as hemp?",
        a: "No. Allo is the Himalayan giant nettle (Girardinia diversifolia), a different plant from hemp (Cannabis sativa). Both give strong bast fibres and are often blended in Nepali textiles.",
      },
      {
        q: "Does allo sting?",
        a: "The living plant has stinging hairs, which is why collectors handle it with care. The processed fibre and yarn do not sting.",
      },
      {
        q: "Can I buy allo fibre wholesale?",
        a: "Yes. Himalaya Cannabis supplies allo fibre wholesale and for export. Send the form, quantity and destination at himalayacannabis.com/quote for a written price.",
      },
    ],
  },
];
