import type { AiSystemContent } from "./types";

export const supermarkets: AiSystemContent = {
  slug: "supermarkets",
  name: "Supermarkets & big retail",
  barLabel: "Retail AI",
  business: "supermarket",
  metaTitle: "AI for Supermarkets & Retail in Malta | OARC Digital",
  metaDescription:
    "The AI system built around your supermarket, mall or retail chain in Malta. Suppliers, stock, prices, rivals, online orders, support and marketing. You decide.",
  updated: "2026-11-30",
  serviceType: "AI system and automation for supermarkets, hypermarkets, malls and retail chains",
  schemaDescription:
    "An AI system built around each supermarket, hypermarket, shopping mall and retail chain in Malta. It answers shoppers 24/7 by phone and message, looks after online orders and delivery slots, tracks rivals’ shelf prices every day, reads supplier price letters, drafts purchase orders before shelves run empty, checks every supplier invoice against the order and the delivery, cuts waste on fresh food and short dates, runs the weekly offers and leaflet, manages social media and product ads, and keeps billing, stock and paperwork in order. Buyers and managers decide every price, promotion, supplier deal and refund. Set up and run by OARC Digital’s team in Malta.",
  hub: {
    title: "Supermarkets & big retail",
    body: "Full shelves, sharp prices and every shopper answered. Suppliers, stock, online orders and marketing in one system. Your buyers decide.",
    gain: "Supermarkets, hypermarkets, malls and fashion chains",
  },

  lightAreas: true,

  hero: {
    pill: "We set it up for you in 72 hours",
    kicker: "Finally, you have",
    h1Before: "One complete AI system built around",
    h1Highlight: "your supermarket.",
    sub: "AI agents trained on your stores answer every shopper, look after every online order and talk to your suppliers. The system watches rivals’ prices every morning, orders before shelves run empty, checks every invoice and runs your offers, ads and social media. Your buyers make every call that matters.",
    primaryCta: "Claim your free month",
    secondaryCta: "Book a consultation call",
    note: "First month free. Marketing included for a limited time. Set up and run by OARC’s team in Malta.",
  },

  film: {
    title: "Watch one supplier price rise, from the letter to your yes",
    scenes: [
      {
        clock: "Monday · 07:10",
        caption: "A supplier emails a price rise on 42 lines before your buyer is in.",
        result: "Read and matched in minutes",
        visual: {
          type: "chat",
          initials: "MV",
          name: "Mark V. · dairy supplier",
          origin: "Email · new price list attached",
          status: "Read",
          messages: [
            { from: "in", text: "Good morning. From 1 March our list prices go up on 42 lines. The new price file is attached.", time: "07:10" },
            { from: "out", text: "Good morning Mark, thank you. We have your file. Our buyer will reply by Thursday.", time: "07:11" },
            { from: "in", text: "Thanks. Happy to talk about promo support for March too.", time: "07:15" },
          ],
          done: { before: "42 lines matched to your stock · ", strong: "4 errors found in the price file", after: " · sent to your buyer" },
        },
      },
      {
        clock: "Monday · 07:40",
        caption: "It checks every line against your margins and four rivals’ shelf prices.",
        result: "A clear answer for each line",
        visual: {
          type: "rows",
          title: "Price rise · dairy supplier · 42 lines",
          hint: "Checked against 4 rivals and your margins",
          action: "tag",
          rows: [
            { badge: "30", title: "In line with the market", detail: "Rivals have already moved. Your margin holds with a small shelf change.", tag: "Suggest yes" },
            { badge: "8", top: true, title: "Rivals still cheaper", detail: "Butter 250g sells for less in 3 rival stores. Worth pushing back.", tag: "Push back" },
            { badge: "4", title: "Errors in the price file", detail: "Wrong pack size on 2 lines, old price on 2. The supplier has been asked to fix them.", tag: "Asked" },
          ],
        },
      },
      {
        clock: "Thursday · 09:30",
        caption: "Your buyer decides. Then the reply, the labels and the website follow.",
        result: "Nothing changes without your yes",
        visual: {
          type: "timeline",
          title: "Dairy price rise · 42 lines",
          subtitle: "New prices from 1 March",
          steps: [
            { when: "09:30", title: "Your buyer decides", detail: "Yes on 30 lines, a counter-offer on 8, promo support asked for March.", key: true, tag: "Approved by your buyer" },
            { when: "09:31", title: "Reply sent to the supplier", detail: "Your buyer’s answer, line by line, in one clear email." },
            { when: "1 March", title: "Labels and online prices change", detail: "New shelf labels for every store. Website and app updated the same morning." },
          ],
        },
      },
    ],
  },

  dashboard: {
    title: "Every store on one screen.",
    body: "Every morning: shelf gaps, online orders, supplier problems, rivals’ price moves and what is waiting for your yes.",
    org: "Your Supermarket",
    search: "Ask anything… “Which lines ran out last weekend?”",
    initials: "DG",
    nav: [
      { label: "Today" }, { label: "Stores" }, { label: "Stock", badge: "14" }, { label: "Suppliers" },
      { label: "Prices" }, { label: "Offers" }, { label: "Online orders" }, { label: "Customers" }, { label: "Reports" },
    ],
    greeting: "Good morning, Daniel",
    status: "Running · 212 shopper messages answered overnight",
    kpis: [
      { label: "Shelf gaps found this morning", value: "14", note: "9 refilled before 10:00" },
      { label: "Online orders today", value: "186", note: "6 slot changes handled" },
      { label: "Supplier invoices checked", value: "63", note: "4 don’t match the delivery", alert: true },
      { label: "Lines priced above rivals", value: "11", note: "Suggestions ready for your buyer" },
    ],
    todoTitle: "Needs you today",
    todos: [
      { initials: "PR", title: "Dairy price rise · 42 lines", detail: "30 look fair, 8 worth pushing back, 4 errors in the file.", tag: "Approve", on: true },
      { initials: "IN", title: "Invoice short by 3 cases · drinks distributor", detail: "Billed 40 cases, 37 delivered. Credit note drafted.", tag: "Check" },
      { initials: "FR", title: "Yoghurts dated Friday · 3 stores", detail: "320 pots. A markdown from Wednesday is suggested.", tag: "Decide" },
      { initials: "LF", title: "Next week’s leaflet · 48 offers", detail: "Layout, social posts and ads are ready for your yes.", tag: "Review" },
    ],
    chartTitle: "Sales this week, all stores",
    bars: [
      { label: "Mon", h: 58 }, { label: "Tue", h: 52 }, { label: "Wed", h: 61 }, { label: "Thu", h: 70 },
      { label: "Fri", h: 92 }, { label: "Sat", h: 100 }, { label: "Sun", h: 74 },
    ],
    chartFoot: { label: "Online orders answered and delivered on time", value: "98%" },
    chatFloat: {
      channel: "WhatsApp · online order",
      time: "21:14",
      incoming: "Hi, can I move tomorrow’s delivery to after 6? I’m stuck at work.",
      reply: "No problem. Your order now arrives tomorrow between 18:00 and 20:00.",
      receipt: "Replied in 20 sec · slot changed",
    },
    alertFloat: {
      label: "Price Watch · just now",
      title: "A rival cut olive oil 1L by 12%",
      detail: "Your price is now the highest of 4. A suggestion is ready for your buyer.",
      tag: "Check",
    },
  },

  worksWith: ["Your till (POS)", "Your stock and ERP system", "Your accounts software", "Your online shop and app", "WhatsApp", "Phone calls", "Instagram, Facebook & TikTok", "Excel & email"],

  pillars: {
    label: "Built around your stores",
    title: "Your stores. Your suppliers. Your prices.",
    items: [
      { icon: "store", title: "Every store and every line in one place", body: "Stock, sales, prices, suppliers and online orders, across every branch and the warehouse. One picture, and it belongs to you." },
      { icon: "link", title: "Works with the systems you have", body: "It connects to your till, your stock system, your accounts and your online shop. Nothing for your staff to relearn." },
      { icon: "shield", title: "Your rules, every time", body: "It works from your price rules, your supplier terms and your refund policy. Anything outside them goes to a person." },
    ],
  },

  agents: {
    label: "Your AI team",
    title: "Three AI agents. Trained on your stores. They chat and they call.",
    intro: "They answer shoppers, talk to suppliers and run your social media. Each one knows your stores, your products, your prices and your rules.",
    note: "They answer, chase, draft and post. They never set a price, sign a supplier deal or approve a refund outside your rules. A person can take over any chat or call.",
    items: [
      {
        name: "Customer agent",
        title: "Answers every shopper.",
        points: [
          "Picks up calls, WhatsApp, Instagram, website and app messages in seconds, day and night.",
          "Knows what is in stock in each store, opening hours, offers and loyalty points.",
          "Handles online orders: delivery slots, where is my order, swaps, missing items and returns, inside your rules.",
        ],
        channels: ["Voice calls", "WhatsApp", "Website & app", "Instagram"],
        result: "No shopper left on hold",
      },
      {
        name: "Supplier agent",
        title: "Keeps the goods coming.",
        points: [
          "Sends the purchase orders your buyer approves, and confirms delivery dates with suppliers and distributors.",
          "Chases late deliveries by email and phone, and tells the store before the shelf runs empty.",
          "Reads price letters and invoices, flags every mismatch and drafts the credit note.",
        ],
        channels: ["Email", "Voice calls", "WhatsApp", "Supplier portals"],
        result: "Fewer empty shelves, fewer billing errors",
      },
      {
        name: "Marketing agent",
        title: "Sells what is on your shelves.",
        points: [
          "Turns your weekly offers into posts, stories, reels and product ads, ready for your yes.",
          "Answers comments and messages on your pages, in your voice.",
          "Sends loyalty offers to shoppers who said yes, built on what they actually buy.",
        ],
        channels: ["Instagram", "Facebook", "TikTok", "WhatsApp"],
        result: "Offers seen before the shopper leaves home",
      },
    ],
  },

  jobs: {
    label: "Everything it does",
    title: "One system. Twenty-one jobs, from the supplier to the shopper’s door.",
    items: [
      { icon: "search", title: "Tracks rivals’ prices every day", body: "Shelf and online prices of the stores you compete with, line by line. You see who moved, by how much and where you are dearer.", gain: "You hear about a price war first" },
      { icon: "cart", title: "Orders before the shelf runs empty", body: "It forecasts each line from your sales, the season, holidays, festas and the weather, and drafts purchase orders for your buyer.", gain: "Full shelves on Saturday morning" },
      { icon: "receipt", title: "Checks every supplier invoice", body: "Each invoice is matched to the order and to what was really delivered. Short cases, wrong prices and missing credits are flagged.", gain: "No paying for goods you never got" },
      { icon: "chat", title: "Answers every shopper, 24/7", body: "Calls, WhatsApp, Instagram, your website and your app. Stock, hours, offers and loyalty points, in the shopper’s language.", gain: "No queue on the phone line" },
      { icon: "truck", title: "Looks after online orders and delivery", body: "Delivery slots, “where is my order”, swaps for missing items and returns, all inside your rules.", gain: "Fewer angry delivery calls" },
      { icon: "tag", title: "Suggests prices and markdowns", body: "From your margins, rivals’ prices and stock levels. Your buyer approves, then labels and online prices follow.", gain: "Sharp prices without margin leaks" },
      { icon: "file", title: "Reads every supplier price letter", body: "It matches new price lists to your lines, finds errors in the file and shows which rises to accept and which to fight.", gain: "Every price rise checked, not waved through" },
      { icon: "network", title: "Chases suppliers and distributors", body: "Confirms delivery dates, chases late trucks by email and phone and warns the store in time.", gain: "No surprise gaps on the shelf" },
      { icon: "package", title: "Keeps stock right across every store", body: "Store, warehouse and online stock in one view. It suggests transfers between branches before you reorder.", gain: "Less stock sitting in the wrong place" },
      { icon: "clock", title: "Cuts waste on fresh food and short dates", body: "It spots lines close to their date in time to mark them down, move them or plan a donation.", gain: "Less food in the bin" },
      { icon: "image", title: "Builds your weekly offers and leaflet", body: "From the offers your buyers approve: leaflet layout, shelf talkers, website, app and social posts, all from one list.", gain: "One offer list, everywhere at once" },
      { icon: "megaphone", title: "Runs product ads on Meta and Google", body: "Ads for your offers and best-sellers, aimed at shoppers near your stores. Included free for a limited time.", gain: "More shoppers through the door" },
      { icon: "users", title: "Manages your social media", body: "Plans, writes and posts on Instagram, Facebook and TikTok, and answers comments in your voice. Included free for a limited time.", gain: "Your pages busy without a busy team" },
      { icon: "repeat", title: "Runs loyalty and personal offers", body: "Offers built on what each shopper really buys. Only to shoppers who said yes, and one reply stops them.", gain: "Regulars who come back weekly" },
      { icon: "card", title: "Keeps billing and accounts tidy", body: "Matches till takings to the bank, prepares supplier payments for your approval and gets the VAT figures ready for your accountant.", gain: "Month end without the late nights" },
      { icon: "calendar", title: "Suggests staff rotas", body: "From the footfall it expects in each store, hour by hour, so tills and shelves are covered when shoppers come.", gain: "The right staff at the busy hours" },
      { icon: "eye", title: "Spots gaps in the range", body: "New products from suppliers, what rivals just launched and what shoppers ask for that you don’t stock.", gain: "You stock it before they go elsewhere" },
      { icon: "pen", title: "Replies to every review and complaint", body: "Thanks happy shoppers by name. Complaints come to your manager first, with a calm reply drafted.", gain: "No complaint left hanging" },
      { icon: "trending", title: "Gets every store found on Google and in AI answers", body: "Hours, holiday times and offers right on every store’s Google profile, plus SEO and the work that helps ChatGPT and Gemini recommend you.", gain: "Shoppers nearby find you first" },
      { icon: "folder", title: "Keeps your paperwork dates", body: "Licences, food safety audits, insurance, equipment checks and supplier contracts. Reminders start weeks ahead.", gain: "No date slips past" },
      { icon: "sun", title: "Briefs every store manager each morning", body: "Yesterday’s sales, today’s deliveries, gaps on the shelf, short dates and what needs a yes.", gain: "Every store starts the day knowing" },
    ],
  },

  spotlights: [
    {
      label: "Rivals’ prices",
      title: "Every rival’s price, checked before you open.",
      points: [
        "It reads the shelf and online prices of the stores you choose, every day.",
        "You see where you are dearer, where you are cheaper and who just moved.",
        "It suggests a price. Your buyer decides, and the labels and website follow.",
      ],
      visual: {
        type: "rows",
        title: "Price Watch · this morning",
        hint: "Your price against 4 rivals",
        action: "tag",
        rows: [
          { badge: "+12%", top: true, title: "Olive oil 1L · you are the dearest", detail: "A rival cut it overnight. Your margin allows a smaller cut.", tag: "Buyer to decide" },
          { badge: "−6%", title: "Nappies jumbo pack · you are cheapest", detail: "Room to keep the price and add a loyalty offer instead.", tag: "Suggestion ready" },
          { badge: "New", title: "A rival launched own-brand oat milk", detail: "Priced below the leading brand. Two of your suppliers make one.", tag: "Noted" },
          { badge: "=", title: "Bread, milk and eggs · in line", detail: "Your everyday basket matches the market in every store.", tag: "No action" },
        ],
      },
    },
    {
      label: "Suppliers",
      title: "A late truck, handled before anyone shouts.",
      points: [
        "It confirms every delivery the day before and chases anything late.",
        "If a delivery slips, the store manager hears first, with a fix ready.",
        "Short deliveries and wrong prices on the invoice become a credit note request.",
      ],
      visual: {
        type: "timeline",
        title: "Soft drinks delivery · 3 stores",
        subtitle: "Due Friday 06:00",
        steps: [
          { when: "Thu 14:00", title: "Delivery confirmed", detail: "The distributor confirms 40 cases for Friday 06:00." },
          { when: "Fri 06:30", title: "Truck not in", detail: "The supplier agent calls the distributor. New time: 09:00." },
          { when: "Fri 06:32", title: "Stores warned", detail: "Two stores get cases moved from the warehouse to cover the morning.", key: true, tag: "Shelf kept full" },
          { when: "Fri 09:10", title: "Delivered, 37 cases", detail: "3 cases short. A credit note request is drafted for your yes." },
        ],
      },
    },
    {
      label: "Online orders",
      title: "Every online order looked after, at any hour.",
      points: [
        "Shoppers change slots, ask where their order is and approve swaps on WhatsApp or by phone.",
        "A missing item is sorted inside your rules, and anything bigger goes to a person.",
        "Your drivers and pickers get the changes the same minute.",
      ],
      visual: {
        type: "chat",
        initials: "RC",
        name: "Rachel C.",
        origin: "WhatsApp · online order",
        status: "Sorted",
        messages: [
          { from: "out", text: "Hi Rachel, your order arrives today between 16:00 and 18:00. We are out of the 2L skimmed milk. Is the 1L x2 OK instead?", time: "13:05" },
          { from: "in", text: "Yes that’s fine. Can you add a loaf of brown bread?", time: "13:07" },
          { from: "out", text: "Added. Your new total is on the receipt we send with the order. See you after four.", time: "13:07" },
        ],
        slots: ["Swap approved", "Bread added"],
        done: { before: "Swap approved by the shopper · ", strong: "item added before picking", after: " · driver updated" },
      },
    },
    {
      label: "Fresh food",
      title: "Short dates found in time to sell, not to bin.",
      points: [
        "It reads your stock and dates and finds what will not sell in time.",
        "It suggests a markdown, a move to a busier store or a donation, early enough to work.",
        "Your manager decides. The labels and the offer post follow.",
      ],
      visual: {
        type: "rows",
        title: "Close to date · next 3 days",
        hint: "All stores and the warehouse",
        action: "tag",
        rows: [
          { badge: "Fri", top: true, title: "Yoghurts · 320 pots in 3 stores", detail: "Mark down from Wednesday, before Friday’s date.", tag: "Manager to decide" },
          { badge: "Thu", title: "Salad bags · Mosta store", detail: "Sales slower this week. Move 40 bags to the Paola store.", tag: "Move suggested" },
          { badge: "Sat", title: "Bakery · end of day", detail: "Same pattern as last weekend. Offer at 18:00 on the app.", tag: "Offer drafted" },
          { badge: "Sun", title: "Chilled ready meals · 60 trays", detail: "Your food bank partner can collect on Saturday.", tag: "Donation planned" },
        ],
      },
    },
    {
      label: "Ask anything",
      title: "Ask it like you’d ask your best buyer.",
      points: [
        "Type or say a question in plain words. The answer comes from your own sales, stock, invoices and prices.",
        "No spreadsheets to dig through. No waiting for a report.",
      ],
      visual: {
        type: "ask",
        questions: [
          { q: "Which lines ran out last weekend?", summary: "23 lines ran out. Soft drinks and bread were the worst.", rows: [["Soft drinks 1.5L", "Out in 3 stores · Saturday 15:00"], ["Brown bread", "Out in 2 stores · Sunday 10:00"], ["Charcoal", "Out in 4 stores · hot weekend"], ["+ 20 more lines", "See all"]] },
          { q: "What did suppliers put up this month?", summary: "6 suppliers raised prices on 118 lines.", rows: [["Dairy", "42 lines · 30 accepted"], ["Coffee", "18 lines · +7% average"], ["Cleaning", "31 lines · in talks"], ["+ 3 more suppliers", "See all"]] },
          { q: "Where are we dearer than rivals?", summary: "11 lines are priced above all 4 rivals.", rows: [["Olive oil 1L", "Dearest by 12%"], ["Washing powder 3kg", "Dearest by 8%"], ["Tuna 3-pack", "Dearest by 5%"], ["+ 8 more lines", "See all"]] },
          { q: "How did last week’s offers sell?", summary: "48 offers ran. 9 beat the target, 6 missed it.", rows: [["Best offer", "Pasta 2 for 1 · 3x normal sales"], ["Weakest offer", "Frozen pizza · no lift"], ["New shoppers", "410 first visits from ads"], ["Leaflet views", "Website, app and social"]] },
        ],
      },
    },
  ],

  areas: {
    label: "Every kind of big store",
    title: "From the hypermarket to the mall.",
    intro: "Every big store runs on suppliers, stock, prices and shoppers. The system does the chasing, checking and answering. Your people run the store.",
    colA: "Your business",
    colB: "The system does",
    colC: "Your team does",
    items: [
      { name: "Supermarkets & hypermarkets", system: "Forecasts and drafts orders, tracks rivals’ prices, checks invoices, cuts waste on short dates and answers every shopper.", you: "Buys well, runs the stores and decides prices." },
      { name: "Supermarket groups", system: "Puts every branch on one screen, moves stock between stores and shows which branch needs help today.", you: "Decides where people, stock and money go." },
      { name: "Online grocery & delivery", system: "Handles slots, swaps, missing items and “where is my order”, and keeps pickers and drivers updated.", you: "Picks, packs and delivers." },
      { name: "Cash & carry and wholesale", system: "Takes trade orders by WhatsApp and phone, chases payments and keeps trade price lists right.", you: "Looks after the big accounts." },
      { name: "Shopping malls", system: "Answers visitors about shops, hours, parking and events, keeps tenants informed, handles leasing enquiries and runs the mall’s social media.", you: "Fills the units and runs the centre." },
      { name: "Fashion & clothing chains", system: "Finds sizes across stores, handles returns and exchanges, plans markdowns and posts every new collection.", you: "Chooses the range and dresses the windows." },
      { name: "Department, home & electronics stores", system: "Answers product and stock questions, books deliveries and installs, and chases warranty and repair cases.", you: "Sells, advises and closes the big sales." },
    ],
  },

  wins: {
    label: "Your shoppers feel it first",
    title: "Their win is your win.",
    items: [
      { title: "The shelf is full.", body: "What they came for is there on Saturday morning. They don’t drive to the next supermarket for it." },
      { title: "An answer, not a hold tune.", body: "Where is my order, do you have it in stock, are you open on the feast day. They get a real answer in seconds." },
      { title: "A fair price, and they know it.", body: "Your prices stay sharp against the market, and your offers reach them before they decide where to shop." },
    ],
  },

  live: {
    label: "How it starts",
    h2Before: "We set it up for you in",
    h2Em: "72 hours.",
    body: "We come in, connect your phone lines, messages, till and stock data, and set the first part up. Nothing new for your staff to learn.",
    steps: [
      { when: "Today", title: "A consultation call", body: "About your stores, your suppliers and where time and money slip away." },
      { when: "72 hours", title: "Your first system is live", body: "Usually: every shopper answered, and rivals’ prices checked every morning." },
      { when: "Week 2", title: "Suppliers and stock connected", body: "Orders, invoices, price lists and stock from every store in one place." },
      { when: "Every week", title: "It grows with you", body: "It learns your stores, and the next job goes live." },
    ],
  },

  ways: {
    label: "Start where you want",
    title: "One job or the whole business. You choose.",
    items: [
      { title: "Fix one job", body: "Pick the one thing that costs you most and we automate just that.", example: "Example: check every supplier invoice against the delivery." },
      { title: "Plug into what you use", body: "Keep your till, your stock system, your accounts and your online shop. We connect to them.", example: "Example: rivals’ prices land next to yours every morning." },
      { title: "The full system", body: "Everything on this page, built around your stores, customised and looked after by us.", example: "Example: suppliers, stock, prices, shoppers and marketing in one place." },
      { title: "Not sure yet?", body: "Most owners aren’t. We look at your week and show you where the money and hours go.", example: "Free consultation call." },
    ],
  },

  offer: {
    label: "Limited-time offer",
    title: "Your first month is free. Marketing included.",
    body: "We set it up in 72 hours and run it with you for a month. For a limited time, we also run your social media and product ads with it, at no extra cost. You see the results in your own stores first.",
    cta: "Claim your free month",
    secondaryCta: "Book a consultation call",
    listLabel: "What you get",
    items: [
      { strong: "First month free.", rest: "See it work on your own stores, suppliers and shoppers before you decide." },
      { strong: "Marketing and social media included.", rest: "For a limited time, at no extra cost. The ad budget you pay to Meta or Google stays yours." },
      { strong: "Set up for you in 72 hours.", rest: "We connect your phone, messages, till and stock data. You change nothing." },
      { strong: "It is your system.", rest: "Built around your stores, with your prices, your suppliers and your rules." },
      { strong: "Run by us.", rest: "We customise it, look after it and improve it every week." },
    ],
  },

  calc: {
    label: "Your numbers",
    title: "What empty shelves cost you.",
    mode: "percent",
    inputs: [
      { label: "Shoppers a week, all stores", value: 30000 },
      { label: "Shoppers who meet an empty shelf (%)", value: 5, max: 100 },
      { label: "Sale lost each time (€)", value: 3 },
    ],
    out1: "Shoppers a week who find a gap",
    out2: "Sales that can walk out each week",
    footnote: "Not every shopper who finds a gap leaves without buying, so change the numbers to match your stores.",
  },

  trust: {
    label: "You stay in charge",
    title: "It does the checking. You make the call.",
    items: [
      { icon: "scale", title: "A person decides what matters", body: "Prices, promotions, supplier deals, payments and refunds outside your rules stay with your buyers and managers." },
      { icon: "receipt", title: "Your till stays your till", body: "It reads your till and stock reports. It never issues fiscal receipts or changes a price on the till without your approval." },
      { icon: "lock", title: "Your data is yours", body: "Your business gets its own private system. Shopper and supplier data is only used for you and handled under GDPR. If you leave, you take it with you." },
      { icon: "users", title: "A team in Malta", body: "OARC’s team in Birkirkara sets it up, teaches it your stores and rules, and picks up the phone." },
    ],
  },

  facts: {
    label: "Why now",
    title: "Thin margins. Every empty shelf counts.",
    items: [
      { n: "7.2%", l: "Of retail sales lost worldwide in 2023 to empty shelves and overstock together, by IHL Group’s estimate.", src: { label: "IHL Group study, via Retail TouchPoints", href: "https://www.retailtouchpoints.com/features/industry-insights/ihl-study-inventory-distortion-will-cost-retailers-1-77-trillion-in-2023" } },
      { n: "8%", l: "Of all food wasted in the EU in 2024 was wasted in retail and distribution, about 10 kg per person.", src: { label: "Eurostat: food waste estimates", href: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Food_waste_and_food_waste_prevention_-_estimates" } },
      { n: "20%", l: "Of EU companies with 10 or more staff used AI in 2025, up from 13.5% a year before.", src: { label: "Eurostat, December 2025", href: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2" } },
    ],
  },

  faq: [
    { q: "What is it, exactly?", a: "One AI system built around your supermarket, mall or retail chain. It answers shoppers, looks after online orders, tracks rivals’ prices, forecasts and drafts orders, checks supplier invoices, cuts waste on short dates, runs your offers, social media and product ads, and keeps billing and paperwork in order. OARC’s team in Malta sets it up and runs it with you." },
    { q: "Does it change our prices on its own?", a: "No. It suggests prices and markdowns from your margins, rivals’ prices and stock. Your buyer or manager approves every change. Only then do the labels and online prices follow." },
    { q: "How does it track rivals’ prices?", a: "It reads the public prices of the stores you choose, on their websites, apps and leaflets, and our team can add shelf checks in store. You see the results next to your own prices every morning." },
    { q: "Does it work with our till, stock system and accounts?", a: "Yes. We connect it to the till, stock, accounts and online shop software you already use. If no connection exists, we build one. It reads your till reports and never issues fiscal receipts. Your till keeps doing that." },
    { q: "Can it talk to our suppliers and distributors?", a: "Yes. The supplier agent sends the orders your buyer approves, confirms delivery dates, chases late deliveries by email and phone, reads price letters and flags invoice mismatches. Deals and payments stay with your team." },
    { q: "Does it handle online orders and delivery questions?", a: "Yes. Shoppers can change delivery slots, ask where their order is, approve swaps and report missing items on WhatsApp, by phone or on your website. Anything outside your rules goes to a person, and your pickers and drivers are updated the same minute." },
    { q: "Do the AI agents make phone calls?", a: "Yes. A voice agent answers your phone lines, calls shoppers about their orders and calls suppliers about late deliveries. Anyone can ask for a person, and a person can take over any call." },
    { q: "What does the free marketing include?", a: "For a limited time, we run your social media and product ads with the system at no extra cost: posts, stories, reels, offers and ads on Instagram, Facebook, TikTok and Google. The ad budget you pay to Meta or Google is not included and stays in your account." },
    { q: "Will it replace our staff?", a: "No. It takes the checking, chasing, answering and admin, so your buyers buy, your managers manage and your staff look after shoppers on the floor." },
    { q: "Does it work for several stores or a whole mall?", a: "Yes. It puts every branch on one screen and moves stock between them. A mall gets its own set-up: visitor questions, tenant updates, leasing enquiries and the mall’s social media." },
    { q: "Is shopper data kept private?", a: "Yes. Your business has its own private system. Shopper data is only used for you and handled under GDPR. Shoppers only get offers if they said yes, and anyone can stop them with one reply." },
    { q: "Can it do just one thing?", a: "Yes. You can start with one job, such as checking every supplier invoice or tracking rivals’ prices, and add the next when the first has paid for itself." },
    { q: "How fast is it live?", a: "We set up your first system in 72 hours, usually answering every shopper and checking rivals’ prices. Suppliers, stock and the rest are connected over the following weeks." },
    { q: "How much does it cost?", a: "Right now the first month is free, and marketing is included for a limited time. After that it depends on how many stores you have and what you switch on. Ask us and we price it for your business." },
  ],

  cta: {
    titleBefore: "Full shelves. Sharp prices. Every shopper answered.",
    titleEm: "Starting this week.",
    body: "Claim your free first month, with marketing included for a limited time. We set it up for you in 72 hours.",
    button: "Claim your free month",
    secondary: "Book a consultation call",
  },

  sources: [
    { label: "IHL Group inventory distortion study (Retail TouchPoints)", href: "https://www.retailtouchpoints.com/features/industry-insights/ihl-study-inventory-distortion-will-cost-retailers-1-77-trillion-in-2023" },
    { label: "Eurostat: food waste and food waste prevention, estimates", href: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Food_waste_and_food_waste_prevention_-_estimates" },
    { label: "Eurostat: use of AI in enterprises, 2025", href: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2" },
  ],
  related: [
    { label: "AI for restaurants", href: "/ai/restaurants" },
    { label: "AI for business admin", href: "/ai/business-admin" },
    { label: "Conversational commerce", href: "/services/conversational-commerce" },
    { label: "E-commerce websites", href: "/services/ecommerce-development" },
  ],
  disclaimer: "OARC Digital · Malta. OARC Digital is not a legal, tax or food safety adviser. Names, prices and figures on the screens are from a demo account.",
};
