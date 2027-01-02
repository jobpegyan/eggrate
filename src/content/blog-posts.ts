import type { Article } from "@/types/home";

/**
 * Code-managed blog posts.
 *
 * These merge with the Supabase `posts` table in listArticles()/getArticle():
 * a code post wins over a DB post with the same slug (that is how the four
 * original posts were updated on 31 Dec 2026), and DB-only posts still show.
 * Note: editing one of these slugs in the admin panel will NOT change the
 * live page until the entry here is removed or updated.
 *
 * Content format (rendered by src/routes/blog/$slug.tsx):
 *   ## heading, ### sub-heading, - bullet, **bold**, [text](/internal-path)
 * Paragraphs are separated by a blank line.
 */
export const BLOG_POSTS: Article[] = [
  {
    slug: "desi-egg-vs-farm-egg-price-india",
    title: "Desi Egg vs Farm Egg: Price Difference and Which Is Worth Buying in India",
    excerpt:
      "Desi eggs often cost two to three times more than farm eggs. What exactly are you paying for, how big is the nutrition gap really, and when is the desi egg worth it?",
    authorName: "EggRateToday",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    readMinutes: 5,
    tags: ["desi egg", "farm egg", "egg price", "country egg"],
    metaTitle: "Desi Egg vs Farm Egg Price in India: Which Is Worth Buying? | EggRateToday",
    metaDescription:
      "Desi (country) eggs vs farm eggs in India: typical price difference, size, taste and nutrition compared, and how to decide which egg is worth your money.",
    content: `Walk into any Indian market and you will see two egg prices side by side. The regular farm egg sells at the day's going rate, while the smaller, speckled **desi egg** — also called country egg or naati egg — sits in a separate basket at two or even three times the price. Both are eggs. So why does one cost so much more, and is it actually worth paying?

## What is a desi egg, exactly?

A desi egg comes from a **desi (indigenous) hen** raised mostly in a backyard or free-range style: the bird roams around, pecks at grain, greens and insects, and lays far fewer eggs than a commercial layer. A farm egg comes from a **hybrid layer hen** kept in a poultry farm, fed a carefully mixed diet of maize, soybean meal and minerals, and bred to lay close to an egg a day.

That difference in how the hen lives is the whole story behind the price:

- **Laying rate:** a commercial layer gives roughly 280–320 eggs a year; a desi hen may give only about 60–120. Fewer eggs per bird means each egg carries more of the cost of keeping her.
- **Feed and labour:** farm feed is bought in bulk and hens are managed in thousands, so cost per egg is low. Desi hens are kept in small numbers with more human attention per bird.
- **Supply:** farm eggs arrive by the peti (210 eggs) every day; desi eggs trickle in from villages in small lots, so transport and handling cost more per egg.
- **Demand:** many buyers believe desi eggs are more nutritious and tastier, and are willing to pay a premium — which itself keeps the price up.

## How big is the price difference?

Farm egg prices move daily with the NECC rate — you can check [today's rate in your city](/) any morning. Desi egg prices are set locally by sellers and move much less, but the gap is consistently wide. As a rough picture in most cities:

- If a farm egg is selling around **₹6–8**, a desi egg commonly sells around **₹15–25** — roughly **two to three times** the farm price.
- In metro cities and premium stores, branded "country eggs" can go higher still, especially when sold in printed packs of 6 or 10.
- In villages where desi hens are common, the gap is smaller because supply is local and middlemen are fewer.

Because desi eggs are usually smaller (often around 40–50 grams against 55–60 grams for a farm egg), the price gap **per gram** is even bigger than the per-egg gap suggests. Our guide on [egg price per gram of protein](/blog/egg-price-per-gram-of-protein) shows how to do that maths for any egg you buy.

## Nutrition: is the desi egg really better?

This is where expectations need adjusting. An egg is an egg: both desi and farm eggs give you high-quality protein, healthy fats, vitamins and minerals. Studies generally find the **basic nutrition is broadly similar**, with small differences depending on what the hen ate. A free-roaming desi hen eating greens and insects may lay eggs with a deeper orange yolk and somewhat more of certain nutrients like omega-3 fats and vitamin D. But a well-fed farm layer on a balanced diet also produces a nutritious egg, and per rupee spent, farm eggs deliver far more protein.

Yolk colour, by the way, mostly reflects the hen's diet — more greens and natural pigments mean a deeper orange yolk. A deep yolk looks rich and many people prefer the taste, but colour alone is not proof of higher nutrition. The same caution applies to [brown vs white eggs](/blog/brown-vs-white-eggs-price-difference-india): shell colour comes from the breed, not the quality inside.

## Taste, size and cooking

Where desi eggs genuinely stand out for many people is **flavour and texture**. The yolk is often richer and more concentrated, which shows up in simple preparations — a boiled egg with salt, a plain omelette, or egg curry where the egg is the hero. The smaller size is a drawback for baking and for anyone counting protein: you may need two desi eggs to match one large farm egg in a recipe.

Farm eggs win on **consistency**: uniform size, clean shells, predictable cooking, and availability every single day at a known rate. For a family eating eggs daily, a gym-goer chasing protein targets, or a dhaba buying by the tray, that reliability matters more than a richer yolk.

## Which one should you buy?

A practical way to decide:

- **Everyday family use and protein goals:** farm eggs. You get more egg, more protein and more meals for the same money, and you can track the price daily before buying.
- **Occasional treat, guests, or recipes where egg flavour leads:** desi eggs, if the premium does not pinch. Many households do exactly this — farm eggs on weekdays, desi eggs on Sunday.
- **If you value free-range rearing:** desi eggs from a source you trust, since the higher price partly pays for a hen that roamed rather than lived in a cage. Just know that "desi" on a label is not always verified — a trusted local seller beats a fancy pack.
- **Buying in bulk:** farm eggs by the tray or peti almost always make more sense; our [bulk peti buying guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) covers storage and shelf life so a big buy does not go waste.

One last tip: whichever egg you choose, freshness matters more than type. A fresh farm egg will taste better than a stale desi egg that sat in a shop for two weeks. Buy from a seller with fast turnover, check the [rate trend](/egg-rate-history) if you are stocking up, and use the [egg price calculator](/egg-price-calculator) to compare dozen, tray and peti costs at today's rate. If you prefer reading in Hindi, the same rates are on our [Hindi pages](/hindi).

## Frequently asked questions

### Why are desi eggs so expensive in India?

Desi hens lay far fewer eggs, are kept in small numbers, and their eggs reach cities in small lots — so the cost per egg is much higher than mass-produced farm eggs, and strong demand for them keeps the premium in place.

### Are desi eggs more nutritious than farm eggs?

Broadly, both are nutritious and similar in protein. Desi eggs may have a richer yolk and slightly more of some nutrients depending on the hen's diet, but per rupee, farm eggs give much more nutrition.

### How can I tell if a desi egg is genuine?

Genuine desi eggs are usually smaller, with off-white or speckled shells and a deep orange yolk. Buying from a known local seller or a farm you trust is more reliable than judging by shell colour alone, since farm eggs can also be brown.

### Do desi egg prices change daily like farm eggs?

Usually not. Farm egg prices follow the daily NECC rate, while desi egg prices are set by local sellers and change slowly, though they can rise in winter when overall egg demand is high.`,
  },
  {
    slug: "how-to-store-eggs-at-home-india",
    title: "How to Store Eggs at Home: Fridge, Room Temperature and Shelf Life in India",
    excerpt:
      "Fridge or kitchen shelf? How long eggs actually keep in Indian conditions, whether to wash them, the float test, and simple habits that stop good eggs going bad.",
    authorName: "EggRateToday",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readMinutes: 5,
    tags: ["egg storage", "egg shelf life", "fridge eggs", "float test"],
    metaTitle: "How to Store Eggs at Home in India: Fridge vs Room Temperature | EggRateToday",
    metaDescription:
      "How long eggs keep in the fridge and at room temperature in India, whether to wash eggs before storing, the float test, and storage tips for summer heat and power cuts.",
    content: `Eggs look sturdy, but they are quietly perishable. An egg starts ageing the moment it is laid: moisture and gas escape through the shell, the white thins, and the air pocket inside grows. How you store eggs at home decides whether a tray bought on Sunday is still good the following weekend — and in India, where summer kitchens can sit well above 35°C and power cuts are a fact of life, storage habits matter more than in cooler countries.

## Fridge or room temperature?

In most Indian homes the honest answer is: **the fridge, whenever you can**. Refrigeration slows ageing dramatically. As general guidance:

- **In the fridge (around 4°C):** eggs generally keep well for about **3 to 5 weeks** from purchase, and often remain usable a little beyond that if they pass the freshness checks below.
- **At room temperature in a cool season (roughly 20–25°C):** eggs are usually fine for about **1 to 2 weeks**.
- **At room temperature in summer heat (30°C and above):** treat it as **a few days, not weeks**. Heat speeds up spoilage and bacterial growth, so a tray left on a hot kitchen counter in May is a gamble.

These are ranges, not guarantees — how fresh the eggs were when you bought them matters as much as where you keep them. Eggs from a fast-moving shop, bought close to the laying date, will outlast eggs that sat in a wholesaler's godown. Buying in bulk only saves money if storage keeps up, which is why our [bulk peti buying and storage guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) pairs quantity with shelf life.

## Where in the fridge?

The fridge door is the worst spot: it warms up every time the door opens, and eggs there age faster and pick up odours. Keep eggs **on a middle or back shelf**, where temperature is most stable, in their original tray or carton rather than loose in the door rack. The carton also protects shells from cracking and slows moisture loss.

Two more small habits help:

- **Pointed end down.** Stored with the blunt end up, the yolk stays centred and the air pocket stays where it belongs, which keeps quality a bit longer.
- **Away from strong-smelling food.** Shells are porous; eggs stored next to cut onions or leftover curry can absorb flavours.

## Should you wash eggs before storing?

No — **do not wash eggs before storing them**. A freshly laid egg has a natural protective coating (often called the bloom or cuticle) that seals the shell's pores. Washing removes that coating and can push bacteria through the shell, shortening shelf life. Commercial eggs in India are usually sold unwashed for exactly this reason.

If an egg is visibly dirty, wipe it with a dry cloth, or wash it **just before cooking** and use it straight away. The same logic applies to the fridge: store first, wash at cooking time, if at all.

## Power cuts and summer heat

A fridge that loses power for an hour or two is not a disaster — keep the door shut and the cold inside holds reasonably well. Problems start with long or repeated cuts in peak summer, when the inside warms towards room temperature again and again. Repeated warming and cooling also causes condensation on shells, which encourages bacterial growth.

Practical steps for hot months:

- Buy smaller quantities more often in summer, even if the per-egg price is slightly higher — the [egg price calculator](/egg-price-calculator) shows what a dozen, tray or peti costs at today's rate, so you can judge whether the bulk saving is worth the spoilage risk.
- Keep the tray in the coolest, darkest corner away from the stove and direct sun if the fridge is full.
- Use older eggs first. A simple system — new tray behind, old tray in front — prevents the forgotten-egg problem.

## The float test and other freshness checks

The **float test** is the classic home check. Fill a bowl with water and lower the egg in:

- **Sinks and lies flat:** very fresh.
- **Sinks but stands upright, or tilts:** older, but usually still fine — use it soon, ideally in well-cooked dishes.
- **Floats to the surface:** the air pocket has grown large; the egg is old and best discarded.

The float test measures age, not safety directly, so pair it with common sense: crack each egg into a separate small bowl before adding it to a pan or batter. A fresh egg has a firm, domed yolk and thick white that holds together; an old egg spreads thin. Any egg with a **bad smell, pinkish or greenish white, or a cracked, slimy shell** should go straight in the bin, float test or not.

## Tray storage for shops and heavy users

If you buy by the tray (30 eggs) or peti, storage discipline is money. Keep trays stacked in a cool, ventilated spot off the floor, rotate stock so the oldest tray is used first, and never mix a new batch into an old tray — you lose track of age. In winter, when rates are firm, the temptation is to stock up; remember that even refrigerated eggs have a limit of roughly a month, so buying beyond what you will use in that window rarely pays. City pages such as [Delhi](/city/delhi) show today's tray and peti prices if you are planning a bulk buy, and the [Hindi pages](/hindi) carry the same rates in Hindi.

## Frequently asked questions

### How long do eggs last in the fridge in India?

As a general guide, about 3 to 5 weeks from purchase in a properly cold fridge. Use the float test and the crack-into-a-bowl check for eggs near the end of that window.

### Can I keep eggs outside the fridge in winter?

In a cool winter kitchen (roughly 20–25°C), eggs usually keep for 1 to 2 weeks at room temperature. In summer heat, move them to the fridge or use them within a few days.

### Is it safe to eat an egg that floats?

A floating egg is old, and the safe choice is to discard it. Sinking eggs that stand upright are older but generally usable if they smell normal when cracked.

### Why do eggs go bad faster in summer?

Heat speeds up moisture loss, bacterial growth and the breakdown of the white. That is why summer storage in India should mean the fridge, smaller purchases, and faster turnover.

Store eggs cold, unwashed and pointed-end down, and a tray will comfortably outlast the week — whatever the season outside.`,
  },
  {
    slug: "egg-prices-india-2026-year-in-review",
    title: "Egg Prices in India in 2026: Year in Review and What to Expect in 2027",
    excerpt:
      "2026 saw the usual seasonal swing in Indian egg prices, with a firm winter market. A look back at how rates moved through the year and what could shape prices in 2027.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    readMinutes: 5,
    tags: ["egg prices 2026", "year in review", "egg rate forecast"],
    metaTitle: "Egg Prices in India in 2026: Year in Review | EggRateToday",
    metaDescription:
      "How egg prices moved in India through 2026, why winter rates stayed firm, and what to watch in 2027 — feed cost, demand and seasonal patterns explained.",
    content: `As 2026 closes, eggs end the year the way they usually do in India: in a firm winter market. On 31 December 2026, the national average rate on this site is around **₹6.44 per egg**, with Delhi at ₹6.65, Mumbai at ₹6.60 and Kolkata at ₹6.85. That is a little softer than the mid-December peak, when several major markets were trading at ₹7 or above per egg, but still well above the levels buyers see in the quiet summer months. This post looks back at how prices behaved through 2026 and what is worth watching in 2027.

## The shape of 2026: a familiar seasonal curve

Indian egg prices follow a fairly reliable rhythm, and 2026 was no exception. The year broadly moved through the same phases traders plan around every year:

- **Winter (roughly November to February)** is peak season. Cold weather lifts demand — eggs are seen as warming, protein-rich food — while birds lay slightly less efficiently, so supply tightens just as more buyers show up. Rates climb, and December is often the firmest month.
- **Spring and early summer** usually bring relief. Demand eases after winter, production improves, and rates drift down from their peak.
- **The hot summer months** are typically the softest for prices, as heat reduces both laying performance and, in many households, egg consumption.
- **The festive and wedding season in autumn** starts pulling demand back up, setting the stage for the winter rise.

Our [month-by-month seasonal guide](/blog/egg-prices-month-by-month-seasonal-pattern-india) explains this pattern in detail. The exact peak and trough change every year, but the direction of travel rarely surprises anyone who follows the market.

## What pushed prices around in 2026

Three forces did most of the work this year, as they do most years.

**Feed cost** remains the single biggest input. Maize and soybean meal make up the bulk of a layer bird's diet, so when grain prices rise, poultry farmers need a higher egg rate just to break even — and when feed softens, there is room for rates to ease. Our post on [how feed cost drives the egg rate](/blog/feed-cost-and-egg-rate) breaks down that link.

**Seasonal demand** did its usual winter work. The climb into December, with major markets crossing ₹7 per egg in mid-month before easing slightly towards New Year, is the classic pattern: strong household and institutional demand meeting seasonally tighter supply. [Why egg prices rise every winter](/blog/why-egg-prices-rise-in-winter) covers the mechanics.

**Regional supply and transport** explain why the same day can show noticeably different rates in different cities. Producing belts such as parts of Andhra Pradesh, Telangana, Tamil Nadu and Maharashtra tend to set the base, while consuming cities further from production — Delhi and Kolkata, for example — often trade higher once transport and handling are added. That is also why the declared NECC rate and your local mandi rate are not always identical; see [NECC rate vs local mandi rate](/blog/necc-rate-vs-local-mandi-rate).

## Reading the year-end numbers

A national average near ₹6.44 per egg on the last day of December, after a mid-month peak above ₹7 in several markets, tells a simple story: the winter market was strong but not runaway, and late-December arrivals were enough to take some heat out of prices. For a household, the practical translation is in the [egg price calculator](/egg-price-calculator): at these rates a dozen eggs at wholesale works out to roughly ₹78–82 depending on your city, with retail prices above that. City pages such as [Delhi](/city/delhi) and [Mumbai](/city/mumbai) show the same maths for tray and peti quantities, and the [Hindi pages](/hindi) carry the daily rates in Hindi.

If you want the longer view, the [egg rate history](/egg-rate-history) and [price trends](/trends) pages show how daily rates have moved, which is the best antidote to judging the market by a single day's number.

## What to expect in 2027

Nobody can promise a rate for a specific date — eggs are a daily-traded commodity — but the watch-list for 2027 is clear:

- **January and February:** winter demand usually keeps rates firm before the spring easing begins. A sharp cold wave can push prices up quickly; a mild winter can soften them sooner.
- **Feed prices:** watch maize and soybean meal. Sustained increases there almost always show up in egg rates within weeks, because farmers cannot sell below cost for long.
- **Summer:** expect the usual seasonal softening, unless extreme heat hits production harder than normal.
- **Festive season and winter 2027:** demand should build again from autumn, with December once more the month to watch.

The honest summary is that 2027 will probably rhyme with 2026: a seasonal curve, feed cost setting the floor, and winter setting the peak. The level at which that curve sits depends mostly on grain prices and how much new laying capacity farmers add.

## Frequently asked questions

### Were egg prices high in 2026?

Winter 2026 was firm, with major markets trading around ₹7 or more per egg in mid-December before easing to a national average near ₹6.44 by 31 December. Summer rates were, as usual, considerably softer.

### Will egg prices fall in January 2027?

Not necessarily right away. January is still winter season, so rates often stay firm before easing as the weather warms. Feed cost changes can override the seasonal pattern in either direction.

### Where can I track egg prices through 2027?

Check your city page daily for the declared rate, use the [history pages](/egg-rate-history) for trends, and compare with neighbouring cities before bulk buying. Rates on this site update once a day after the NECC declaration.

Whatever 2027 brings, the daily rate will keep telling the story one morning at a time — and we will keep publishing it. Happy New Year from EggRateToday.`,
  },
  {
    slug: "how-to-check-todays-egg-rate-in-your-city",
    title: "How to Check Today's Egg Rate in Your City",
    excerpt:
      "NECC rate, mandi rate and retail price are three different numbers. Here is how to find today's egg rate for your city and read it correctly.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-31",
    readMinutes: 5,
    tags: ["egg rate today", "NECC", "city rates"],
    metaTitle: "How to Check Today's Egg Rate in Your City | EggRateToday",
    metaDescription:
      "Find today's egg rate in your city: what the NECC declared rate means, how mandi and retail prices differ, and how to convert per-egg rates to dozen, tray and peti.",
    content: `Search "egg rate today" and you will see several different numbers for the same city. That is not necessarily wrong data — it usually means you are looking at three different prices that all get called "the egg rate". This guide explains each one and shows how to check the right number for your city in under a minute.

## The three prices behind one egg

**The NECC declared rate** is the suggested wholesale price published every morning by the National Egg Coordination Committee for each major market. It is the reference price traders start from. When this site shows a city rate, this declared rate is the base figure. Our guide on [what the NECC egg rate is](/guides/what-is-necc-egg-rate) explains how it is set.

**The local mandi rate** is what eggs actually trade at in your city's wholesale market that day. It can sit a little above or below the NECC declaration depending on how much stock arrived, how much is sitting in cold storage, and how strong local demand is. In a city that receives eggs from far away, transport cost pushes the mandi rate up; in a producing belt, it can trade below the declared rate.

**The retail price** is what you pay at a kirana shop or supermarket. It includes handling, breakage, the shopkeeper's margin and usually rounds up to a neat figure. Retail is almost always higher than the declared wholesale rate — that gap is normal and is explained in our [wholesale vs retail guide](/guides/wholesale-vs-retail-egg-price).

## How to check your city's rate on this site

Start from the [cities list](/cities) and open your city, or go straight to a page like [Delhi egg rate today](/city/delhi) or [Mumbai egg rate today](/city/mumbai). Each city page shows today's per-egg rate, how it changed versus yesterday, and the same rate converted into dozen, tray (30 eggs), 100 eggs and peti (210 eggs) prices, so you do not have to do the multiplication yourself.

If you buy in bulk or run a shop, the [egg price calculator](/egg-price-calculator) does the reverse: pick your city, enter the quantity in eggs, dozens, trays or petis, and it works out the wholesale and estimated retail total at today's rate. Prefer Hindi? The same rates are available on the [Hindi pages](/hindi), city by city.

## Reading the rate like a trader

A single day's rate tells you today's price; the trend tells you whether to buy now or wait. Every city page links to its history — for example the [Delhi egg rate history](/city/delhi/egg-rate-history) — with the last 30 days and monthly averages. In late December 2026, for instance, most major markets have been trading roughly in the ₹6.4 to ₹7.4 per egg range, which is typical winter pricing: demand is strong and production cost is higher.

Three quick checks before you buy:

- **Compare with yesterday.** A jump of 20–30 paise in a day usually means tight supply; a similar fall often follows heavy arrivals.
- **Compare with a neighbouring city.** If your city is much higher than a nearby market, transport or local shortage is the likely reason.
- **Check the date on the page.** Rates update once a day, in the morning. A rate without today's date is yesterday's news.

## Why your shop price differs from the rate you saw online

This is the most common confusion. The declared rate is a wholesale reference for a full tray or peti, not the price of four eggs at a counter. Between the mandi and your plate, eggs are sorted, transported, stored and some break. Each step adds a little. So if the declared rate is ₹7.00 and your shop charges ₹8 or ₹9 per egg, that difference is the retail chain, not necessarily overcharging — though comparing two or three shops is still worthwhile, because retail margins vary a lot within the same street.

## Frequently asked questions

### At what time does the egg rate update?

NECC declares rates in the morning, and this site refreshes city rates once a day after the declaration. If you check very early, you may still see yesterday's rate with yesterday's date.

### Is the NECC rate the price I should pay?

No — it is a suggested wholesale rate. Use it as a benchmark: retail should be moderately above it, and bulk (peti) buying should be close to it.

### My city is not a NECC centre. Where does its rate come from?

Smaller cities are linked to their nearest declared market, adjusted for the local market. The city page still shows a daily rate, and the state page — for example [Uttar Pradesh egg rates](/state/uttar-pradesh) — helps you compare nearby cities.

Once you know which of the three prices you are looking at, the daily rate stops being confusing and starts being useful — especially in winter, when it moves the most.`,
  },
  {
    slug: "brown-vs-white-eggs-price-difference-india",
    title: "Brown vs White Eggs: Price Difference in India",
    excerpt:
      "Brown eggs often cost more than white eggs in India. Is that about nutrition, breed, feed — or just marketing? A practical price comparison.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-31",
    readMinutes: 5,
    tags: ["brown eggs", "white eggs", "egg price"],
    metaTitle: "Brown vs White Eggs: Price Difference in India | EggRateToday",
    metaDescription:
      "Why brown eggs cost more than white eggs in India, whether the nutrition differs, and how to decide which is better value at today's egg rate.",
    content: `Walk into a supermarket in any Indian metro and you will usually find two egg shelves: white eggs at one price and brown eggs at a noticeably higher one. Many buyers assume the brown egg must be more nutritious or more "desi". The truth is more ordinary — and knowing it can save you money every week.

## Why shell colour differs

Shell colour is decided by the breed of the hen, not by what the egg contains. White-shell eggs in India come mainly from White Leghorn layers, the workhorse of commercial egg farming. Brown-shell eggs come from breeds such as Rhode Island Red crosses and other brown layers. The colour is pigment deposited on the shell as the egg is formed; it does not change the yolk or white inside.

## Why brown eggs usually cost more

There are three practical reasons, and none of them is superior nutrition.

**Brown layers eat more.** Brown-egg breeds are generally heavier birds and consume more feed per egg than White Leghorns. Feed is the biggest cost in egg production, so each brown egg costs more to produce.

**Smaller supply.** Most large Indian layer farms keep white layers because they are the most efficient. Brown eggs are a smaller, partly premium segment, so they do not get the same scale advantage.

**Positioning.** Brown eggs are often sold as "farm", "country-style" or premium eggs in branded packs. Packaging, branding and supermarket margins add to the shelf price. In loose mandi trade the gap is usually smaller than in branded retail packs.

As a rough picture in late December 2026, when the declared white-egg rate in major markets has been around ₹6.4 to ₹7.4 per egg, brown eggs at retail commonly sell a few rupees per egg higher — sometimes close to double in premium branded packs. That premium buys you a different shell and a different supply chain, not a different nutrient profile.

## Is there any nutrition difference?

For eggs from hens fed similar diets, brown and white eggs are nutritionally almost identical: roughly 6 grams of protein and similar vitamins and minerals per egg. What can change nutrition is the hen's feed — for example, omega-3 enriched or vitamin-enriched eggs — and that is printed on the pack, whatever the shell colour. A true desi (backyard) egg is a different product again: smaller, from a free-ranging bird, and priced accordingly; it should not be confused with a commercial brown egg.

## Which should you buy?

If your goal is protein per rupee, white eggs at the daily declared rate are almost always the better value. You can check today's rate for your city on the [cities page](/cities) and use the [egg price calculator](/egg-price-calculator) to compare a dozen or a tray at wholesale versus retail.

Choose brown eggs if you prefer their taste or appearance, if a recipe or customer demands them, or if you trust a particular farm's practices. Just buy them for those reasons, not because the shell colour promises extra nutrition.

For shops and dhabas, the calculation is simpler: customers rarely pay extra because an omelette was made with a brown egg. Bulk buyers should track the declared rate — see [how to check today's egg rate in your city](/blog/how-to-check-todays-egg-rate-in-your-city) — and buy petis at close to that rate.

## Frequently asked questions

### Are brown eggs desi eggs?

Not necessarily. Most brown eggs in city retail are commercial farm eggs from brown-layer breeds. Desi eggs come from backyard birds and are usually smaller and sold in small quantities.

### Do brown eggs have a thicker shell?

Shell strength depends more on the hen's age and calcium in feed than on colour. A fresh egg of either colour should have a firm shell; thin, fragile shells usually mean an older flock or poor storage.

### Why do prices of both rise in winter?

Both follow the same seasonal pattern — stronger demand and higher production cost in cold months. Our post on [why egg prices rise in winter](/blog/why-egg-prices-rise-in-winter) explains the cycle.

Bottom line: pay for freshness and fair pricing, not for shell colour. Check the daily rate, compare retail margins, and let the maths decide.`,
  },

  {
    slug: "egg-price-per-gram-of-protein",
    title: "Egg Price per Gram of Protein: The Cheapest Protein Maths",
    excerpt:
      "At ₹7 an egg, what does one gram of protein actually cost? Simple maths comparing eggs with milk, paneer, chicken and whey.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-31",
    readMinutes: 5,
    tags: ["protein", "egg price", "nutrition value"],
    metaTitle: "Egg Price per Gram of Protein in India | EggRateToday",
    metaDescription:
      "Work out the cost per gram of protein from eggs at today's rate and compare it with milk, paneer, chicken and whey protein in India.",
    content: `Eggs are often called the cheapest source of protein in India. That claim is usually true, but it is worth doing the actual maths — especially in winter, when the egg rate is at its highest. This post works through the numbers with example prices so you can repeat the calculation at whatever rate your city shows today.

## The basic calculation

One medium egg contains roughly **6 grams of protein**. So the cost per gram of protein is simply the price of one egg divided by six.

- At **₹6 per egg**, protein costs about **₹1.00 per gram**.
- At **₹7 per egg** — around where many major markets have traded in late December 2026 — it is about **₹1.17 per gram**.
- At **₹8 per egg** retail, about **₹1.33 per gram**.
- Even at **₹10 per egg** in a premium store, about **₹1.67 per gram**.

If you eat four eggs a day, that is roughly 24 grams of protein. At ₹7 an egg, the day's eggs cost ₹28; over a month, about ₹840. Buying by the tray or peti near the wholesale rate brings that down further — the [egg price calculator](/egg-price-calculator) shows the tray and peti cost for your city at today's rate.

## How eggs compare with other protein sources

Prices vary by city and brand, so treat these as worked examples rather than fixed market quotes:

**Milk.** A litre of toned milk typically has about 30–32 grams of protein. If a litre costs around ₹60–70, protein works out to roughly ₹2 per gram — about double the cost of eggs at ₹7.

**Paneer.** Paneer has roughly 18 grams of protein per 100 grams. At an example price of ₹350–400 per kg, that is around ₹2–2.2 per gram of protein, before cooking losses and waste.

**Chicken.** Raw chicken breast is protein-dense, roughly 22–25 grams per 100 grams, but the price per kg is far higher and you lose weight in cooking and trimming. For most households it lands well above eggs per gram of protein, though it wins on variety.

**Whey protein.** A scoop giving 24 grams of protein often costs ₹80–120 depending on brand and pack size — roughly ₹3.3–5 per gram. Whey is convenient, but it is not cheap protein.

**Soya chunks.** The one serious rival: soya chunks are around 50% protein and inexpensive per kg, often working out cheaper per gram than eggs. If budget is the only criterion, soya plus eggs is a hard combination to beat.

## Why the egg rate matters to your protein budget

Because eggs are bought daily or weekly, a ₹1 rise in the per-egg rate adds about ₹120 a month for someone eating four a day. That is why tracking the rate is worthwhile in winter. City pages such as [Delhi](/city/delhi) and [Kolkata](/city/kolkata) show today's rate and the change from yesterday, and the [egg rate history](/egg-rate-history) shows how the national average has moved — useful for deciding whether to stock a tray now or buy smaller quantities for a week.

Storage sets the limit on stocking up: eggs keep well for a few weeks refrigerated, so a tray (30) or even a peti (210) for a large family or a small eatery can lock in a lower rate. Our [bulk buying guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) covers storage and shelf life.

## Getting protein cheaper without eating worse

- **Buy closer to wholesale.** The gap between the declared rate and small-quantity retail is where most money leaks. A tray from a wholesaler or a larger store usually beats four eggs from a counter.
- **Do not pay a shell-colour premium for nutrition.** Brown and white eggs have similar protein; see [brown vs white eggs](/blog/brown-vs-white-eggs-price-difference-india).
- **Use the whole egg.** Throwing away yolks throws away roughly half the protein you paid for, along with most of the vitamins.
- **Mix sources.** Eggs plus soya, dal, milk or curd across the day is cheaper and more balanced than any single source.

## Frequently asked questions

### How many eggs do I need for 50 grams of protein?

About eight to nine medium eggs give roughly 50 grams. Most people combine eggs with other foods rather than relying on eggs alone.

### Is egg protein better quality than soya or whey?

Egg protein has an excellent amino-acid profile and high digestibility, which is why it is used as a reference protein. Soya is also a complete protein; whey is similar to egg in quality but costs more per gram.

### Does cooking change the protein?

Cooking does not destroy protein in any meaningful amount, and cooked eggs are actually digested better than raw eggs. Boiled, poached or omelette — the protein maths stays the same.

At winter rates around ₹7, eggs still deliver protein at close to ₹1.2 per gram. Few foods in an Indian kitchen match that, which is why the daily egg rate matters to far more people than traders.`,
  },
  {
    slug: "egg-prices-month-by-month-seasonal-pattern-india",
    title: "Egg Prices Month by Month: The Seasonal Pattern in India",
    excerpt:
      "Egg rates in India follow a yearly rhythm — winter highs, summer lows, festival swings. Here is the month-by-month pattern and how to use it.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-31",
    readMinutes: 6,
    tags: ["seasonal prices", "egg rate history", "winter"],
    metaTitle: "Egg Prices Month by Month in India: Seasonal Pattern | EggRateToday",
    metaDescription:
      "How egg prices move through the year in India: winter peak, summer dip, monsoon and festival effects, and how to plan buying around the seasonal pattern.",
    content: `If you buy eggs every week, you already know the pattern in your bones: the rate climbs as winter sets in, stays high around the new year, softens in spring, and drops in the summer heat. This post lays out that yearly rhythm month by month, explains what drives each phase, and shows how households and small businesses can plan around it.

## Winter (November to January): the peak season

Winter is when eggs are most expensive in India. Demand rises sharply in the northern belt — eggs are seen as warming, protein-rich food — while production gets costlier: hens eat more feed to maintain body temperature and shorter daylight reduces laying efficiency. Supply cannot respond quickly because a new layer flock takes months to come into production.

The result is the familiar climb through November and December, often peaking in late December or early January. In late December 2026, major markets have traded roughly in the ₹6.4 to ₹7.4 per egg range — high by the standards of the rest of the year. Our detailed post on [why egg prices rise in winter](/blog/why-egg-prices-rise-in-winter) covers the mechanics.

## Spring (February to March): the slow correction

As temperatures rise, winter demand fades and production improves. Rates usually ease gradually rather than crash. There can be brief firm patches around festivals or when feed prices jump, but the direction is generally downward. Traders who stocked heavily at winter prices try to clear inventory in this window, which can soften the mandi rate further.

## Summer (April to June): the cheapest eggs of the year

Summer brings the lowest rates. Heat reduces appetite for eggs, demand from households falls, and eggs are harder to store and transport without quality loss, so sellers prefer to move stock quickly. At the same time, extreme heat stresses birds and can cut laying, which puts a floor under the fall — but on balance, summer is when the per-egg rate is typically at its annual low.

For bulk buyers this is the season to negotiate: peti rates are at their softest, though storage life is shortest, so buy what you can actually use. The [bulk buying and storage guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) explains the trade-off.

## Monsoon (July to September): feed costs take over

During the monsoon, the story shifts from demand to cost. Maize and soya — the main layer-feed ingredients — depend on the kharif harvest. A weak monsoon or poor arrivals firm up feed prices, and the egg rate follows within weeks. Demand also recovers from the summer low as the weather cools. Rates in this period are often middling but can move quickly on crop news; our post on [how feed cost drives the egg rate](/blog/feed-cost-and-egg-rate) explains that link.

## Festivals and the autumn build-up (October)

October is the bridge into winter. Festival demand, wedding season and cooler evenings lift consumption, and the rate starts its climb. The exact timing varies: an early cold snap in the north can pull the winter rise forward by a few weeks, while a warm October delays it.

## How to use the pattern

**Households:** expect to pay the most in December–January and the least in May–June. If your family eats a lot of eggs, buying trays rather than dozens in winter, from a seller close to the wholesale rate, softens the peak. Check your city on the [cities page](/cities) before shopping.

**Shops, dhabas and bakeries:** build the seasonal swing into menu pricing and procurement. The [egg rate history](/egg-rate-history) and each city's history page — for example [Mumbai's](/city/mumbai/egg-rate-history) — show last 30 days and monthly averages, which makes the turn of each season visible early.

**Everyone:** remember the pattern is a tendency, not a promise. Feed prices, disease outbreaks, export demand and weather can all override the calendar in a given year. The daily declared rate is the ground truth; the seasonal pattern just tells you which direction to expect.

## Frequently asked questions

### Which month has the cheapest eggs in India?

Typically the summer months, around May and June, when demand is lowest — though a feed-price shock can change that in any year.

### When should I stock up for winter?

Eggs cannot be stored for months at home, so "stocking up" means buying a tray or peti a few weeks ahead at most, refrigerated. The saving comes from buying closer to wholesale, not from hoarding.

### Do all cities follow the same pattern?

Broadly yes, but producing regions (parts of Andhra Pradesh, Telangana, Tamil Nadu, Haryana and Punjab) usually trade lower, and consumption centres higher, in every season. Compare your city with its [state page](/states) to see where it sits.

Watch the daily rate, know the season you are in, and the egg market becomes much easier to read.`,
  },
  {
    slug: "buying-eggs-in-bulk-peti-rate-storage-guide",
    title: "Buying Eggs in Bulk: Peti Rates, Storage and Shelf Life",
    excerpt:
      "A peti holds 210 eggs. For shops, dhabas and large families, bulk buying near the declared rate saves real money — if storage is done right.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-31",
    readMinutes: 6,
    tags: ["peti rate", "bulk buying", "storage"],
    metaTitle: "Buying Eggs in Bulk: Peti Rate, Storage & Shelf Life | EggRateToday",
    metaDescription:
      "How peti (210 eggs) and tray (30 eggs) bulk buying works in India, what rate to expect versus NECC, and how to store eggs safely for shops and homes.",
    content: `Anyone who uses eggs in quantity — a dhaba, a bakery, a hostel kitchen, a large family — eventually asks the same question: should I buy a peti? A peti is 210 eggs, seven trays of 30. Bought well, it is the cheapest way to buy eggs in India. Bought carelessly, it is 210 eggs going stale. This guide covers both sides.

## How bulk pricing works

Wholesale egg trade in India is built around the tray and the peti. The NECC declared rate is a per-egg wholesale reference; multiply by 30 for a tray and by 210 for a peti. At an example declared rate of ₹7.00 per egg, a tray works out to ₹210 and a peti to ₹1,470 before local adjustments. In late December 2026, with major markets roughly in the ₹6.4 to ₹7.4 range, a peti at the declared rate would be roughly ₹1,345 to ₹1,555 — your local mandi may trade a little above or below that.

City pages on this site show all four figures together — per egg, dozen, tray and peti — for example on the [Delhi page](/city/delhi). The [egg price calculator](/egg-price-calculator) lets you enter petis or trays for any city and see the wholesale and estimated retail totals side by side. Our guide to [tray and peti price calculation](/guides/tray-and-peti-price-calculation) explains the conversions and rounding.

A few pricing realities to expect:

- **Breakage allowance.** Trays travel stacked; a few cracked eggs per peti are common. Agree upfront how breakage is handled — replacement, discount, or your risk.
- **Size grading.** Larger eggs may command a premium in some markets. If you are quoted well below the declared rate, check egg size before celebrating.
- **Credit costs money.** Cash-and-carry usually gets a better rate than weekly credit. The difference is the trader's financing cost, not generosity.

## How long do eggs actually keep?

Eggs are sturdier than most people think, if handled well:

- **Refrigerated (around 4°C):** typically 3–5 weeks from packing while keeping good quality, provided the cold chain is not broken repeatedly.
- **Cool room temperature:** roughly 1–2 weeks, less in summer heat.
- **Hot conditions:** quality falls fast; in peak summer, buy smaller quantities more often.

Two habits matter most. First, **do not wash eggs before storing** — washing removes the natural protective coating and lets bacteria in; wash only just before use, if at all. Second, **store pointed end down** in the tray, away from strong-smelling foods, because shells are porous and absorb odours.

Use the float test for doubtful eggs: a fresh egg sinks and lies flat in water; an older egg stands up; a spoiled egg floats. When in doubt, crack into a separate bowl first, not straight into the pan or batter.

## Planning quantity: how much is a peti, really?

A peti of 210 eggs sounds huge until you do the daily maths:

- A family using 12 eggs a day finishes a peti in about 17–18 days — comfortable within refrigerated life.
- A small eatery using 60 eggs a day finishes it in three and a half days.
- A bakery using 200 eggs a day needs a peti a day, and should be negotiating a standing rate with a wholesaler.

The right order size is the largest one you can finish well within shelf life, with fridge space to keep it cold. Buying a peti to save ₹200 and throwing away 40 eggs saves nothing.

## Seasonal timing for bulk buyers

Bulk buying saves most when the rate is high or rising — winter — because the retail margin you avoid is largest then. In summer, rates are low anyway and shelf life is short, so smaller, frequent orders make sense. The [month-by-month seasonal pattern](/blog/egg-prices-month-by-month-seasonal-pattern-india) helps plan this, and city history pages show whether the rate is currently climbing or easing.

## Frequently asked questions

### How many eggs are in a peti and a tray?

A tray holds 30 eggs and a peti holds 210 eggs (seven trays). A dozen is 12. The [tray, peti and dozen guide](/blog/tray-peti-dozen-price-guide) has the full conversion table.

### Should I refrigerate eggs bought from a mandi?

Yes, if you plan to keep them more than a few days. Move them into the fridge in their trays, keep the temperature steady, and avoid taking the whole peti in and out — take out only what the day needs.

### Why is my peti quote higher than the NECC rate times 210?

Local transport, handling, breakage risk, credit terms and the mandi's own supply position all sit on top of the declared reference rate. A small gap is normal; a large one means you should get a second quote. See [NECC rate vs local mandi rate](/blog/necc-rate-vs-local-mandi-rate).

Buy at the right size, keep them cold and dry, and a peti is simply the daily rate with the retail margin removed.`,
  },
  {
    slug: "necc-rate-vs-local-mandi-rate",
    title: "NECC Rate vs Local Mandi Rate: Why They Differ",
    excerpt:
      "The declared NECC rate and the price in your local mandi are rarely identical. Here is what creates the gap, city by city.",
    authorName: "EggRateToday",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-31",
    readMinutes: 5,
    tags: ["NECC", "mandi rate", "wholesale"],
    metaTitle: "NECC Rate vs Local Mandi Rate: Why They Differ | EggRateToday",
    metaDescription:
      "Why the local mandi egg rate differs from the NECC declared rate: transport, supply, cold storage, demand and city-level factors explained.",
    content: `Every morning NECC declares a suggested wholesale egg rate for each major market. Every morning, actual trading in local mandis happens a little above or below that declaration. If you have ever compared the declared rate with what a trader quoted you and wondered who was wrong, the answer is usually neither — the two numbers measure slightly different things.

## What the NECC declaration is — and is not

The NECC rate is a **suggested** wholesale price for a market, declared after taking into account expected supply, stock and demand. It is a reference for trade, not a government-fixed price and not a guarantee that eggs will change hands at exactly that figure. Our guide on [what the NECC egg rate is](/guides/what-is-necc-egg-rate) goes deeper, and the updated explainer [NECC egg rate explained](/blog/necc-egg-rate-explained) walks through how the daily declaration happens.

The mandi rate, by contrast, is a **transaction** price: what buyers and sellers in one specific market actually settled at, for specific lots, on that morning.

## Five reasons the mandi rate moves away from the declaration

**1. Arrivals that day.** If more trucks arrive than the market expected, sellers compete and the mandi rate softens below the declaration. A short arrival — rain, a transport strike, a festival holiday at the producing end — does the opposite.

**2. Cold-store stock.** Eggs can be held in cold storage for some weeks. When storage is full, traders are under pressure to move stock and mandi rates ease. When storage is empty and fresh supply is tight, rates firm up quickly.

**3. Distance from production.** India’s egg production is concentrated in belts such as parts of Andhra Pradesh, Telangana, Tamil Nadu, Haryana and Punjab. A consumption city far from these belts pays freight, handling and breakage on every tray, so its mandi rate structurally sits above a producing region's rate. This is why comparing [state pages](/states) shows persistent gaps between states in every season.

**4. Local demand events.** Weddings, festivals, school and hostel reopening, even a cold wave in the north — local demand spikes can lift one city's mandi rate while the declaration for the wider market barely moves.

**5. Quality and size.** Egg size, shell quality and freshness differ by lot. A premium lot trades above the reference; a lot near the end of its storage life trades below it. Two quotes in the same mandi can both be "correct" for different stock.

## How big is a normal gap?

On most days the mandi rate stays within a modest band around the declaration — a few paise to perhaps 20–30 paise per egg in either direction for wholesale lots. Bigger gaps usually signal something specific: a supply disruption, a local demand surge, or a quote that quietly includes credit, delivery or breakage terms. Retail prices are a separate step again, sitting above both; see the [wholesale vs retail guide](/guides/wholesale-vs-retail-egg-price).

In late December 2026, with declared rates in major markets roughly in the ₹6.4 to ₹7.4 per egg range, winter demand has kept many northern mandis firm — exactly the season when local gaps widen because every city is competing for the same supply.

## Using both numbers well

- **Use the declared rate as your benchmark.** It tells you the market's centre of gravity for the day. City pages here — start from the [cities list](/cities) — show that rate with yesterday's change.
- **Use the mandi rate for transactions.** If you buy petis, negotiate against the declared rate but expect local adjustments; the [bulk buying guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) lists what to agree upfront.
- **Watch the gap over time.** A city whose mandi rate persistently trades far above its declaration may have a structural supply problem — or you may simply need a better supplier. The [egg rate history](/egg-rate-history) helps you see whether a gap is new or normal.

## Frequently asked questions

### Can a trader legally charge more than the NECC rate?

Yes. The NECC rate is a suggested wholesale reference, not a controlled price. What protects buyers is competition and information, not a price cap.

### Why does my small city have a rate if it is not a NECC centre?

Smaller cities are priced off their nearest declared market with local adjustment. That is why every city page here can show a daily rate even without a local declaration.

### Which rate should a shop use for pricing?

Start from the declared rate for your market, add your actual purchase cost difference, breakage and margin, and sanity-check against neighbouring shops. Pricing off the declaration alone usually understates true cost.

The declaration tells you where the market is; the mandi tells you what your city, your lot and your morning actually cost. Knowing both is what makes the daily rate useful.`,
  },
  {
    slug: "why-egg-prices-rise-in-winter",
    title: "Why Egg Prices Rise Every Winter in India",
    excerpt:
      "Every December the egg rate climbs. Demand, feed cost and daylight all push the same way — here is the winter mechanism, updated for the 2026 season.",
    authorName: "EggRateToday",
    publishedAt: "2026-08-09",
    updatedAt: "2026-12-31",
    readMinutes: 6,
    tags: ["winter", "seasonal prices", "NECC"],
    metaTitle: "Why Egg Prices Rise Every Winter in India | EggRateToday",
    metaDescription:
      "Why egg prices rise in winter in India: higher demand, costlier feed, shorter daylight and slow supply response — with the late December 2026 rate picture.",
    content: `Updated 31 December 2026. If you have watched the egg rate this month, you have seen the winter pattern in action: through December 2026, declared rates in major markets have mostly traded in the ₹6.4 to ₹7.4 per egg range, well above summer levels. This happens almost every year, and it is not a conspiracy or a sudden shortage — it is three ordinary forces pushing in the same direction at the same time.

## 1. Demand rises in the cold

Eggs are widely seen as warming, strength-giving food, and household consumption climbs as temperatures fall, especially across the northern belt. Winter is also wedding and festival season in many regions, and bakeries, dhabas and street-food stalls all use more eggs. Demand that was soft in the summer heat returns quickly — but supply cannot return as quickly, which is the heart of the matter.

## 2. Each egg costs more to produce

A laying hen in cold weather burns more energy just to maintain body temperature, so she eats more feed for the same egg. Feed — mainly maize and soya meal — is the largest cost in egg production, so winter production cost per egg rises even if grain prices stand still. If grain prices are also firm, the two effects stack. Our post on [how feed cost drives the egg rate](/blog/feed-cost-and-egg-rate) explains that link in detail.

Shorter daylight adds a third squeeze: laying is influenced by day length, and without careful lighting management in the shed, winter laying efficiency dips. Fewer eggs per hen, each costing more feed — farms have little choice but to seek a higher rate.

## 3. Supply cannot respond quickly

This is what makes the winter rise sharp rather than gentle. A new layer flock takes months from chick to laying age. When December demand arrives, the industry cannot produce more eggs next week; it can only sell the eggs the existing flock lays, plus whatever is in cold storage. When demand rises against fixed supply, price does the adjusting.

Cold storage smooths the peak somewhat — traders stock eggs in cheaper months and release them in winter — but storage life is measured in weeks, not seasons, so it cannot erase the winter climb.

## How the season usually unfolds

The rise typically builds from October–November, peaks in late December or early January, and eases through February and March as temperatures and demand normalise. The exact peak varies with how cold the north gets, feed prices, and festival timing. The full yearly rhythm is in our [month-by-month seasonal pattern](/blog/egg-prices-month-by-month-seasonal-pattern-india).

City-level differences persist through winter: producing regions trade lower, distant consumption cities higher, because freight and handling sit on top of the declared rate. Compare your city with others on the [cities page](/cities), and check its history — for example [Delhi's egg rate history](/city/delhi/egg-rate-history) — to see how steep this year's climb has been.

## What buyers can do about it

- **Buy closer to wholesale.** In winter the retail margin over the declared rate is where the pain is. A tray from a wholesaler usually beats small daily purchases; see the [bulk buying guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) for storage limits.
- **Watch the daily change, not just the level.** A rate that has stopped rising for several days in late December is often near its peak. City pages show the change versus yesterday.
- **Do the protein maths before cutting eggs.** Even at ₹7–7.4, eggs remain among the cheapest protein sources — roughly ₹1.2 per gram of protein. See [egg price per gram of protein](/blog/egg-price-per-gram-of-protein).
- **Shops and eateries:** price menus with the season in mind rather than reacting daily; the [egg price calculator](/egg-price-calculator) converts today's rate into tray and peti costs instantly.

## Frequently asked questions

### When do egg prices start falling after winter?

Usually through February and March, as demand cools and production improves. A warm spell can bring the fall earlier; a prolonged cold wave can delay it.

### Is the winter rise the same in South India?

The direction is similar, but the swing is often smaller where winters are mild and production is nearby. Northern consumption cities typically see the sharpest rises.

### Can anything stop the winter price rise?

Better cold storage, more layer capacity and stable feed prices can soften it, but the demand-and-daylight cycle is built into the season. Expect a rise every winter; plan for it instead of being surprised by it.

Winter eggs cost more because India wants more of them exactly when each one costs more to produce. Knowing that, the December rate stops looking like a shock and starts looking like a season.`,
  },
  {
    slug: "necc-egg-rate-explained",
    title: "NECC Egg Rate Explained: How the Daily Price Is Declared",
    excerpt:
      "What the NECC declared rate is, how it is set each morning, why retail prices sit above it — updated December 2026.",
    authorName: "EggRateToday",
    publishedAt: "2026-08-05",
    updatedAt: "2026-12-31",
    readMinutes: 6,
    tags: ["NECC", "declared rate", "wholesale"],
    metaTitle: "NECC Egg Rate Explained: How the Daily Price Is Declared | EggRateToday",
    metaDescription:
      "How NECC declares the daily egg rate in India, what the suggested wholesale price means, and why mandi and retail prices differ from it.",
    content: `Updated 31 December 2026. Every egg price you see in India — mandi, wholesale, retail — ultimately references one morning declaration. Understanding what that declaration is, and what it is not, makes every other price easier to judge. This is the updated explainer; for a shorter version, see our guide on [what the NECC egg rate is](/guides/what-is-necc-egg-rate).

## Who NECC is

NECC is the National Egg Coordination Committee, the industry body of egg producers and traders in India. Among other things, it declares a suggested wholesale egg rate for major markets every day. The declaration exists so that thousands of buyers and sellers across the country share a common reference price instead of negotiating blind.

## How the daily rate is declared

Each morning, market committees assess the position in their region: how many eggs are arriving from farms, how much stock is held in cold storage, what demand looks like from local buyers and outstation traders, and what feed costs are doing to production economics. From that picture, a suggested rate per egg is declared for the market.

Two words in that description matter. **Suggested**: it is a reference, not a government-controlled price, and actual trades can settle above or below it. **Wholesale**: it is the price level for tray and peti trade, not the price of a few eggs at a retail counter.

In late December 2026, declared rates across major markets have mostly sat in the ₹6.4 to ₹7.4 per egg range — winter pricing, driven by strong demand and higher production cost, as explained in [why egg prices rise in winter](/blog/why-egg-prices-rise-in-winter).

## From declaration to your plate

Between the declared rate and the price you pay, eggs pass through several hands, and each step has a real cost:

- **Mandi trading.** Local supply and demand move the actual transaction price around the declaration. See [NECC rate vs local mandi rate](/blog/necc-rate-vs-local-mandi-rate) for the five usual reasons.
- **Transport and handling.** Eggs are fragile freight. Loading, unloading, stacking and road transport all add cost and breakage.
- **Sorting and grading.** Cracked and undersized eggs are removed; the good eggs carry that loss.
- **Retail margin.** The shopkeeper's rent, labour and profit, plus rounding to a convenient price.

That is why a declared rate of ₹7.00 can honestly become ₹8 or ₹9 at a retail counter. The gap deserves scrutiny — margins vary — but its existence is not itself evidence of cheating. The [wholesale vs retail guide](/guides/wholesale-vs-retail-egg-price) shows how to judge the gap.

## How to use the declared rate

**As a benchmark.** Before buying in quantity, check today's declared rate for your city — start from the [cities list](/cities) or a page like [Mumbai egg rate today](/city/mumbai). A peti quote close to 210 times the declared rate is a fair wholesale deal; far above it needs justification.

**As a trend signal.** One day's rate is a price; thirty days of rates is information. City history pages and the [national egg rate history](/egg-rate-history) show whether the market is climbing, peaking or easing — exactly what you need before a bulk purchase.

**As a converter.** Dozen, tray and peti prices are all the per-egg rate multiplied out. The [egg price calculator](/egg-price-calculator) does this for any city and quantity, and the [tray, peti and dozen guide](/blog/tray-peti-dozen-price-guide) explains the units.

## Common misunderstandings

**"The rate fell but my shop price didn't."** Retail prices are sticky: shops reprice less often than the wholesale market moves, and they round. Check again after a few days of sustained fall.

**"My city has no NECC centre, so the rate is made up."** Smaller cities are priced off the nearest declared market with local adjustment for transport and demand. It is an estimate anchored to a real declaration, not an invention.

**"NECC fixes the price, so charging more is illegal."** No — the declaration is a suggested reference. Competition and informed buyers are the discipline, which is precisely why publishing the daily rate matters.

## Frequently asked questions

### At what time is the NECC rate declared?

In the morning, market by market. This site updates city rates once a day after the declaration, so the date on each city page tells you which declaration you are looking at.

### Is there one NECC rate for all of India?

No. Each major market has its own declaration, reflecting regional supply and demand. Producing regions usually declare lower rates than distant consumption cities.

### Where can I see today's rate in Hindi?

On our [Hindi pages](/hindi), which carry the same daily rates city by city.

Read the declaration for what it is — the market's morning reference point — and every other egg price in India becomes easier to understand.`,
  },
  {
    slug: "tray-peti-dozen-price-guide",
    title: "Tray, Peti and Dozen: Converting Egg Prices Correctly",
    excerpt:
      "A dozen is 12, a tray 30, a peti 210. The conversion table, worked examples at winter rates, and why two shops quote different tray prices.",
    authorName: "EggRateToday",
    publishedAt: "2026-07-31",
    updatedAt: "2026-12-31",
    readMinutes: 5,
    tags: ["tray price", "peti price", "dozen price"],
    metaTitle: "Tray, Peti and Dozen Egg Price Conversion Guide | EggRateToday",
    metaDescription:
      "Convert egg prices correctly: dozen (12), tray (30) and peti (210) explained with worked examples and why tray quotes differ between shops.",
    content: `Updated 31 December 2026. Most Indian egg trade quotes a per-egg rate, but almost nobody buys one egg. Households buy dozens, shops buy trays, wholesalers move petis. Converting between these units is simple multiplication — yet it is also where most pricing confusion, and a fair amount of overcharging, hides. This updated guide sets out the units, the maths and the traps.

## The units, once and for all

- **1 dozen = 12 eggs** — the household unit.
- **1 tray = 30 eggs** — the standard moulded tray, the unit of shop and small wholesale trade. A tray is two and a half dozen.
- **1 peti = 210 eggs** — seven trays packed in a case, the unit of wholesale and bulk trade.
- **100 eggs** is also quoted in some markets, mainly for institutional buyers.

Every city page on this site shows all of these together, calculated from the same daily rate — for example the [Delhi egg rate page](/city/delhi) or [Kolkata egg rate page](/city/kolkata) — so you never have to convert by hand.

## Worked examples at winter rates

Take a declared rate of **₹7.00 per egg**, close to where many markets have traded in late December 2026 (the broad range across major markets has been roughly ₹6.4 to ₹7.4):

- Dozen: 12 × ₹7.00 = **₹84**
- Tray: 30 × ₹7.00 = **₹210**
- 100 eggs: **₹700**
- Peti: 210 × ₹7.00 = **₹1,470**

At ₹6.50 the same figures are ₹78, ₹195, ₹650 and ₹1,365. At ₹7.40 they are ₹88.80, ₹222, ₹740 and ₹1,554. Notice how a 40-paise move in the per-egg rate — easy to shrug off — is ₹84 on a peti. That is why bulk buyers watch the daily declaration closely, and why the [egg price calculator](/egg-price-calculator) exists: pick a city, enter trays or petis, get the total at today's rate.

For the full calculation method, including how retail estimates are derived, see our guide on [tray and peti price calculation](/guides/tray-and-peti-price-calculation).

## Why two shops quote different tray prices

If conversion is just multiplication, why does one shop quote ₹230 for a tray and another ₹260 on the same day? Four usual reasons:

**Different base rate.** One shop may be pricing off the wholesale declared rate, the other off its own purchase cost plus margin. Both are "the tray price" — of different things.

**Rounding.** Retail prices round to convenient figures. A dozen at ₹7.10 is ₹85.20; most shops will call it ₹85 or ₹90. Rounding always seems to round up.

**Egg size and quality.** Larger, fresher, better-graded eggs command more. A cheap tray of small eggs is not the same product as a tray of large eggs, even though both hold 30.

**Breakage and credit.** A wholesaler who replaces cracked eggs or gives a week's credit builds that into the tray price. A cash-and-carry seller with no replacements can quote less.

## Converting in reverse: is this quote fair?

The most useful skill is dividing back. Quoted ₹250 for a tray? That is ₹8.33 per egg. Compare it with today's declared rate for your city — check the [cities page](/cities) — and with what other shops charge. A retail tray moderately above the declared rate is normal; a tray priced as if the rate were ₹2 higher deserves a question.

The same reverse maths works for branded packs: a pack of 6 at ₹75 is ₹12.50 per egg, whatever the packaging claims. Compare that with the loose-egg rate before paying for branding — and remember shell colour does not change nutrition, as [brown vs white eggs](/blog/brown-vs-white-eggs-price-difference-india) explains.

## Frequently asked questions

### How many dozen in a tray and a peti?

A tray of 30 is 2.5 dozen. A peti of 210 is 17.5 dozen, or seven trays.

### Why is the peti not 200 or 240 eggs?

Because it is built from trays: seven trays of 30 stack neatly into a case. The unit follows the packaging, and the packaging follows how eggs travel without breaking.

### Where can I see tray and peti prices for my city?

On your city page — start from the [cities list](/cities) — or in Hindi on the [Hindi pages](/hindi). For bulk planning, storage and shelf life, read [buying eggs in bulk](/blog/buying-eggs-in-bulk-peti-rate-storage-guide).

Dozen, tray, peti: three units, one multiplication. Master the reverse division and no egg quote will ever confuse you again.`,
  },
  {
    slug: "feed-cost-and-egg-rate",
    title: "How Maize and Soya Prices Drive the Egg Rate",
    excerpt:
      "Feed is the biggest cost in egg production. How maize and soya meal prices flow through to the NECC declared rate — updated December 2026.",
    authorName: "EggRateToday",
    publishedAt: "2026-07-24",
    updatedAt: "2026-12-31",
    readMinutes: 6,
    tags: ["feed cost", "maize", "soya", "egg rate"],
    metaTitle: "How Maize and Soya Prices Drive the Egg Rate | EggRateToday",
    metaDescription:
      "Layer feed is mostly maize and soya meal. How grain and oilmeal prices decide production cost and move the daily NECC egg rate in India.",
    content: `Updated 31 December 2026. Ask a poultry farmer what decides the egg rate and the answer will not start with demand — it will start with feed. Maize and soya meal make up the bulk of what a laying hen eats, and feed is the single largest cost in producing an egg. When grain prices move, the egg rate follows, usually within weeks. This updated post explains the chain from crop to declared rate.

## What a layer hen eats

A commercial layer diet is built mainly on **maize** for energy and **soya meal** for protein, with smaller amounts of other ingredients — rice bran or broken rice in some regions, limestone for shell calcium, vitamins and minerals. A hen eats roughly 110–120 grams of feed a day and lays an egg most days, so the feed cost behind each egg is easy to see: if feed becomes ₹2 per kg dearer, every egg carries roughly 22–24 paise of extra cost before any other expense moves.

Multiply that across a flock of lakhs of birds and a grain rally becomes an industry-wide cost shock within days. Farms cannot absorb it for long; the declared rate has to adjust, or flocks are culled early and supply shrinks — which pushes the rate up anyway.

## Where maize and soya prices come from

Both are agricultural commodities with their own seasons:

- **Maize** is mainly a kharif crop, harvested around September–October, with arrivals and prices depending on the monsoon. Poultry competes for maize with cattle feed, starch and ethanol demand, so egg producers are price-takers in a crowded market.
- **Soya meal** comes from crushing soybeans, also a kharif crop. Its price depends on the soybean harvest, crushing margins and export demand for meal. A strong export market can pull meal prices up even when the domestic egg market is quiet.

This is why the monsoon matters to egg prices months later: a weak kharif harvest firms up feed through the winter, exactly when egg demand peaks. The seasonal interaction is covered in our [month-by-month pattern](/blog/egg-prices-month-by-month-seasonal-pattern-india).

## How feed cost reaches the declared rate

The transmission works in stages. First, feed mills revise layer-feed prices as grain and meal costs change. Second, farms see their cost per egg rise and press for a higher declaration; traders, who know replacement supply depends on farms staying in production, generally accept a firmer rate. Third, the NECC declaration for each market reflects the new cost reality alongside supply and demand. Our explainer on [how the daily NECC rate is declared](/blog/necc-egg-rate-explained) covers that process.

The lag matters for anyone trying to read the market: grain arrivals and prices are a **leading indicator**. Firm maize in October often means a firmer egg rate in November and December — which is part of why winter 2026 rates, roughly ₹6.4 to ₹7.4 per egg across major markets in late December, sit where they do alongside seasonal demand. The demand side of winter is explained in [why egg prices rise in winter](/blog/why-egg-prices-rise-in-winter).

## What this means for buyers

**Expect the rate to follow feed, with a delay.** If you read that maize prices have jumped, do not be surprised by a rising egg rate a few weeks later, even outside winter.

**Watch monthly averages, not daily noise.** Feed-driven moves are trends, not spikes. City history pages — for example [Mumbai's egg rate history](/city/mumbai/egg-rate-history) — and the [national history](/egg-rate-history) make trends visible.

**Bulk buyers can hedge a little.** A shop or bakery that sees feed firming can buy petis ahead within storage limits. The [bulk buying guide](/blog/buying-eggs-in-bulk-peti-rate-storage-guide) covers how far ahead is sensible, and the [egg price calculator](/egg-price-calculator) prices a peti at today's rate for any city.

**Households should keep perspective.** Even when feed pushes the rate to ₹7.40, eggs remain cheap protein — around ₹1.2 per gram, as [egg price per gram of protein](/blog/egg-price-per-gram-of-protein) shows. Feed inflation hurts, but eggs usually remain the affordable option.

## Frequently asked questions

### Which matters more, maize or soya?

Maize is the larger share of the diet by weight, so its price moves cost most; soya meal is the protein core and can swing sharply with export demand. Either can drive a rate change on its own.

### Can farms switch to cheaper feed ingredients?

Partly — broken rice, bajra or other grains can replace some maize depending on price and region — but substitution has limits, and abrupt diet changes affect laying. It softens feed shocks rather than removing them.

### Do feed prices explain city-to-city rate gaps?

Only partly. Feed is priced nationally with regional variation, but the persistent gap between producing and consumption cities is mostly transport and local supply-demand. See [NECC rate vs local mandi rate](/blog/necc-rate-vs-local-mandi-rate).

Follow the grain, and the egg rate rarely surprises you. The hen eats maize and soya; in the end, so does the price.`,
  },
];
