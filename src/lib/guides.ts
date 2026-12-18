export interface Guide {
  slug: string;
  title: string;
  description: string;
  readMinutes: number;
  sections: { heading: string; body: string[] }[];
  faqs: { id: string; question: string; answer: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "what-is-necc-egg-rate",
    title: "What is the NECC egg rate?",
    description:
      "NECC declares a daily suggested egg rate for centres across India. What it means, how it is set, why your local price differs, and how EggRateToday uses it.",
    readMinutes: 4,
    sections: [
      {
        heading: "NECC in one line",
        body: [
          "NECC is the National Egg Co-ordination Committee, the poultry industry body that declares a daily suggested price for eggs at centres across India. When traders, wholesalers and news reports say \"today's egg rate\", they usually mean this NECC declared rate.",
          "The rate is declared per egg for each centre — for example Delhi, Mumbai, Kolkata, Chennai and Hyderabad each have their own figure — because supply, feed cost and demand differ by region.",
        ],
      },
      {
        heading: "Suggested, not compulsory",
        body: [
          "NECC itself states that its daily prices are suggestive and not mandatory. They are a reference for the trade, not a government-fixed price. A wholesaler in your city may sell a little above or below the declared rate depending on stock, transport cost and local demand that day.",
          "That is why EggRateToday labels rates with their source and last-updated time, and shows wholesale and estimated retail figures separately.",
        ],
      },
      {
        heading: "Why the rate moves",
        body: [
          "Egg prices move with the cost of feed (mainly maize and soya), seasonal demand — winter and festival months usually push prices up, summer heat lowers both demand and laying — and regional supply from poultry belts such as Namakkal, Hyderabad and Pune.",
          "A change of even 10–20 paise per egg matters at trade scale: on a peti of 210 eggs, 20 paise is ₹42.",
        ],
      },
      {
        heading: "How EggRateToday uses NECC rates",
        body: [
          "Every morning our system fetches the latest NECC declared rates, matches each centre to its city, and publishes per-egg, dozen, tray, 100-egg and peti prices for 295 cities. Cities without their own NECC centre are filled from their hub city or state rate and clearly marked as estimated until a fresh declared rate arrives.",
          "Yesterday's rate is never relabelled as today's verified rate: carried-forward figures are marked unverified so you can tell a declared price from an estimate.",
        ],
      },
    ],
    faqs: [
      {
        id: "necc-time",
        question: "When is the NECC egg rate declared?",
        answer:
          "NECC publishes its daily suggested rates on its official website, usually in the morning. EggRateToday checks repeatedly through the day and updates city pages as soon as a new declaration appears.",
      },
      {
        id: "necc-retail",
        question: "Is the NECC rate the price I pay in a shop?",
        answer:
          "No. The NECC rate is a wholesale reference. Retail shops add transport, breakage and margin, so the per-egg shop price is normally higher. EggRateToday shows an estimated retail figure alongside the wholesale rate.",
      },
    ],
  },
  {
    slug: "tray-and-peti-price-calculation",
    title: "How many eggs in a tray and a peti? Price calculation explained",
    description:
      "One tray = 30 eggs, one peti = 210 eggs. How to calculate dozen, tray, 100-egg and peti prices from the per-egg rate, with examples.",
    readMinutes: 3,
    sections: [
      {
        heading: "The units India trades in",
        body: [
          "Eggs are declared per piece, but they are packed and traded in fixed units: a dozen is 12 eggs, a tray holds 30 eggs, and a peti (also called a case or box) holds 210 eggs — exactly 7 trays. Bulk quotes are also given per 100 eggs.",
          "Knowing the unit is essential: a \"tray rate\" of ₹210 and a \"peti rate\" of ₹1,470 can be the exact same ₹7 per egg.",
        ],
      },
      {
        heading: "The calculation",
        body: [
          "Every unit price is simply the per-egg rate multiplied by the number of eggs: dozen = rate × 12, tray = rate × 30, 100 eggs = rate × 100, peti = rate × 210.",
          "Example at ₹7.10 per egg: a dozen is ₹85.20, a tray is ₹213, 100 eggs are ₹710 and a peti is ₹1,491. If the rate rises by 20 paise, the peti rises by ₹42 — which is why traders watch small daily moves closely.",
        ],
      },
      {
        heading: "Use the calculator",
        body: [
          "Our egg price calculator does this maths with today's live rate for your city: pick the city, enter a quantity in eggs, dozen, tray, 100s or petis, and it shows the wholesale total and the estimated retail total.",
          "For household buying, compare the dozen price; for bakeries, hotels and retailers, the tray and peti totals are the numbers that matter.",
        ],
      },
    ],
    faqs: [
      {
        id: "peti-eggs",
        question: "How many eggs are in one peti?",
        answer: "One peti contains 210 eggs, which is 7 trays of 30 eggs each.",
      },
      {
        id: "tray-eggs",
        question: "How many eggs are in one tray?",
        answer:
          "One tray contains 30 eggs (2.5 dozen). Tray price = per-egg rate × 30.",
      },
    ],
  },
  {
    slug: "wholesale-vs-retail-egg-price",
    title: "Wholesale vs retail egg price in India",
    description:
      "Why the shop price of eggs is higher than the NECC wholesale rate, what margins each step adds, and which rate you should watch as a buyer or seller.",
    readMinutes: 4,
    sections: [
      {
        heading: "Two different prices",
        body: [
          "The wholesale rate — the NECC declared figure — is the reference price at which eggs move in bulk between farms, distributors and large buyers. The retail rate is what a household pays per egg or per dozen at a local shop.",
          "Retail is almost always higher, typically by roughly 5–15% depending on the city, because each step between the farm and your kitchen adds cost.",
        ],
      },
      {
        heading: "Where the difference goes",
        body: [
          "Transport from poultry belts to your city, loading and unloading, breakage (a small percentage of eggs crack in transit), storage, the distributor's margin and finally the retailer's margin all sit between the wholesale and retail price.",
          "Distance matters: a city far from a major poultry belt usually has a wider wholesale–retail gap than a city next to one.",
        ],
      },
      {
        heading: "Which rate should you watch?",
        body: [
          "If you run a bakery, hotel, dhaba or retail shop buying by the tray or peti, watch the wholesale rate and negotiate from it. If you buy a dozen at a time, watch the retail figure — but the wholesale trend still tells you whether shop prices are about to rise or fall, usually within a day or two.",
          "EggRateToday shows both on every city page, with the daily change, so you can see the direction before it reaches the shelf.",
        ],
      },
    ],
    faqs: [
      {
        id: "retail-gap",
        question: "Why is the retail egg price higher than the NECC rate?",
        answer:
          "The NECC rate is a wholesale reference. Transport, breakage, storage and distributor and retailer margins are added before eggs reach a shop, so retail per-egg prices are normally higher.",
      },
      {
        id: "bulk-buy",
        question: "At what quantity does the wholesale rate apply?",
        answer:
          "Wholesale pricing generally applies to tray (30) and peti (210) quantities bought from distributors or mandis. Dozen-quantity household purchases are priced at retail.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | null {
  return GUIDES.find((g) => g.slug === slug) ?? null;
}
