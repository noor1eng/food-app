import {
  BookOpen,
  Carrot,
  Flame,
  Globe2,
  Leaf,
  Users,
} from "lucide-react";

/* صور Unsplash — بنستخدم نسخة مصغّرة وثابتة (بدون حركة) */
export const unsplash = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?q=80&w=${width}&auto=format&fit=crop`;

export const BLOG_CATEGORIES = [
  { value: "kitchen-notes", labelKey: "blog.catKitchenNotes", icon: BookOpen },
  { value: "ingredients", labelKey: "blog.catIngredients", icon: Carrot },
  { value: "techniques", labelKey: "blog.catTechniques", icon: Flame },
  { value: "culture", labelKey: "blog.catCulture", icon: Globe2 },
  { value: "seasonal", labelKey: "blog.catSeasonal", icon: Leaf },
  { value: "people", labelKey: "blog.catPeople", icon: Users },
];

export const categoryLabelKey = (value) =>
  BLOG_CATEGORIES.find((c) => c.value === value)?.labelKey || "";

export const categoryIcon = (value) =>
  BLOG_CATEGORIES.find((c) => c.value === value)?.icon || BookOpen;

export const countByCategory = (value) =>
  value === "all"
    ? POSTS.length
    : POSTS.filter((p) => p.category === value).length;

export const initials = (name) =>
  String(name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export const formatDate = (iso, language = "en") => {
  try {
    return new Intl.DateTimeFormat(language === "ar" ? "ar" : "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

export const POSTS = [
  {
    slug: "the-quiet-power-of-a-good-stock",
    category: "techniques",
    title: "The quiet power of a good stock",
    excerpt:
      "Bones, time and a little patience — the base that quietly makes every sauce taste like it took all day.",
    image: "photo-1556910103-1c02745aae4d",
    author: "Maya Haddad",
    role: "Recipe editor",
    date: "2026-12-02",
    readTime: 6,
    content: [
      {
        type: "p",
        text: "There is a reason restaurant sauces taste rounder than most home versions, and it is rarely the sauce itself. It is the stock underneath it — the quiet foundation nobody photographs.",
      },
      {
        type: "p",
        text: "A good stock is less a recipe than a habit. Keep a bag in the freezer for bones, tops and peels. On a slow Sunday, tip them into a pot with cold water, bring it barely to a simmer, and let it be for three hours.",
      },
      { type: "h", text: "The rules that matter" },
      {
        type: "p",
        text: "Skim often. Never boil hard. Salt at the end, not the beginning. And resist the urge to add everything — a stock built on chicken bones, onion, carrot and one bay leaf will outshine a crowded pot every time.",
      },
      { type: "quote", text: "A stock is patience you can taste." },
      {
        type: "p",
        text: "Freeze it in two-cup portions. Next time a recipe asks for a splash of something, you will have an answer that tastes like care.",
      },
    ],
  },
  {
    slug: "a-morning-with-umm-khaled",
    category: "people",
    title: "A morning with Umm Khaled",
    excerpt:
      "In a small kitchen in Amman, a grandmother keeps a dough starter older than most of her neighbours — and a table that never stays empty.",
    image: "photo-1466637574441-749b8f19452f",
    author: "Yara Nasser",
    role: "Contributing writer",
    date: "2026-11-26",
    readTime: 7,
    content: [
      {
        type: "p",
        text: "Umm Khaled is awake before the light. By the time the first call drifts over the rooftops, her kitchen already smells of yeast, cardamom and the sesame bread she has made every Friday for forty years.",
      },
      { type: "h", text: "The starter" },
      {
        type: "p",
        text: "She keeps it in a clay jar by the window and feeds it with a handful of flour and a little warm water. She never measures. “If you feed it, it feeds everyone,” she says, pressing the dough with the heel of her hand.",
      },
      {
        type: "quote",
        text: "If you feed it, it feeds everyone.",
      },
      {
        type: "p",
        text: "By nine the first trays are out, and the door has already opened twice. A neighbour with a plate, a nephew with news, a stranger who smelled the bread from the street. Nobody leaves without eating.",
      },
      {
        type: "p",
        text: "The recipe, written down, fits on a single card. The part that matters does not fit anywhere: the habit of making enough.",
      },
    ],
  },
  {
    slug: "salt-fat-acid-heat-at-home",
    category: "kitchen-notes",
    title: "Salt, fat, acid, heat — at home",
    excerpt:
      "Four ideas, one week of better cooking. No new gadgets, no longer shopping list.",
    image: "photo-1504674900247-0877df9cc836",
    author: "Omar Saleh",
    role: "Home cook",
    date: "2026-11-19",
    readTime: 5,
    content: [
      {
        type: "p",
        text: "Most dishes that taste flat are not missing an ingredient. They are missing a decision. Before you reach for another spice, run the plate through four questions: is it salty enough, rich enough, bright enough, and cooked hot enough?",
      },
      { type: "h", text: "Start with salt" },
      {
        type: "p",
        text: "Salt early, in layers. A pinch in the water, a pinch on the onions, a pinch at the end. You are building flavour, not correcting it.",
      },
      { type: "h", text: "Then balance" },
      {
        type: "p",
        text: "A squeeze of lemon can rescue a stew that tastes heavy. A spoon of butter can soften a sauce that tastes sharp. Heat — real heat, a pan that is properly hot — gives colour, and colour is flavour.",
      },
      { type: "quote", text: "Season early, taste often, and trust your tongue over the timer." },
    ],
  },
  {
    slug: "the-case-for-cooking-with-your-hands",
    category: "culture",
    title: "The case for cooking with your hands",
    excerpt:
      "Before thermometers and timers, we touched the dough. Some kitchen skills only arrive through the fingertips.",
    image: "photo-1547592180-85f173990554",
    author: "Lina Fares",
    role: "Food writer",
    date: "2026-11-12",
    readTime: 4,
    content: [
      {
        type: "p",
        text: "My grandmother could tell when bread was ready by the sound it made when she tapped it. She never owned a thermometer. The knowledge lived in her hands, and it had been handed down the same way.",
      },
      {
        type: "p",
        text: "There is something worth protecting in that. A recipe can tell you ten minutes; your fingers can tell you when the dough has stopped fighting back.",
      },
      { type: "h", text: "Where to begin" },
      {
        type: "p",
        text: "Knead by hand once a week. Shape a loaf without a scale. Stir a sauce with a wooden spoon and watch how it coats the back of it. These small acts of attention teach more than a dozen videos.",
      },
      { type: "quote", text: "The recipe is a map. Your hands are the road." },
    ],
  },
  {
    slug: "what-is-in-season-right-now",
    category: "seasonal",
    title: "What is in season right now",
    excerpt:
      "A short guide to the winter produce worth carrying home — and the simplest way to cook each one.",
    image: "photo-1490645935967-10de6ba17061",
    author: "Maya Haddad",
    role: "Recipe editor",
    date: "2026-11-05",
    readTime: 5,
    content: [
      {
        type: "p",
        text: "Winter produce is not showy. It arrives in muted colours and hard skins, and it rewards the cook who is willing to wait. Here is what we are buying this month, and how we are cooking it.",
      },
      { type: "h", text: "Roots, roasted hard" },
      {
        type: "p",
        text: "Carrots, beets and parsnips want high heat and a little space between them. Toss with oil and salt, roast at 220°C until the edges catch, then finish with something sharp — vinegar, yoghurt, lemon.",
      },
      { type: "h", text: "Greens, barely cooked" },
      {
        type: "p",
        text: "Kale and cavolo nero are sweeter after a frost. Strip the stems, tear the leaves, and wilt them in a hot pan with garlic and olive oil for two minutes. No more.",
      },
      { type: "quote", text: "Cook what the season gives you, and it will taste like more than the sum of its parts." },
    ],
  },
  {
    slug: "five-ingredients-one-skillet",
    category: "kitchen-notes",
    title: "Five ingredients, one skillet",
    excerpt:
      "A weeknight formula that bends to whatever is in the fridge — and never tastes like a compromise.",
    image: "photo-1540189549336-e6e99c3679fe",
    author: "Omar Saleh",
    role: "Home cook",
    date: "2026-10-29",
    readTime: 4,
    content: [
      {
        type: "p",
        text: "The best weeknight dinners are not recipes. They are patterns. Ours is simple: one protein, one vegetable, one starch, one sauce, one thing with crunch.",
      },
      { type: "h", text: "The pattern" },
      {
        type: "p",
        text: "Sear the protein. Remove it. Cook the vegetable in the same pan. Add the starch with a splash of water so it picks up everything stuck to the bottom. Return the protein, spoon over the sauce, scatter the crunch.",
      },
      {
        type: "quote",
        text: "A formula you trust is worth more than a fridge full of recipes.",
      },
      {
        type: "p",
        text: "Last night it was chicken, broccoli, rice, tahini and toasted almonds. Tomorrow it will be something else. It always works, because the pattern does the thinking.",
      },
    ],
  },
  {
    slug: "the-olive-oil-we-keep-coming-back-to",
    category: "ingredients",
    title: "The olive oil we keep coming back to",
    excerpt:
      "We tasted eleven bottles so you can stop standing in the aisle reading labels.",
    image: "photo-1476224203421-9ac39bcb3327",
    author: "Yara Nasser",
    role: "Contributing writer",
    date: "2026-10-22",
    readTime: 6,
    content: [
      {
        type: "p",
        text: "Olive oil is the one ingredient in the kitchen that is asked to do two jobs at once: cook and finish. Very few bottles are good at both, and the label rarely tells you which one you are holding.",
      },
      { type: "h", text: "For the pan" },
      {
        type: "p",
        text: "Buy a good everyday oil with a peppery edge and a harvest date you can read. Store it away from the stove. If it smells like nothing, it will taste like nothing.",
      },
      { type: "h", text: "For the plate" },
      {
        type: "p",
        text: "Keep a smaller bottle for finishing — something green and bitter that stands up to bread, tomatoes and warm vegetables. Use it last, and use it generously.",
      },
      { type: "quote", text: "Good oil is not a luxury. It is the cheapest flavour you will ever buy." },
    ],
  },
  {
    slug: "how-to-build-a-table-everyone-stays-at",
    category: "culture",
    title: "How to build a table everyone stays at",
    excerpt:
      "The food matters. The seating chart matters more.",
    image: "photo-1493770348161-369560ae357d",
    author: "Lina Fares",
    role: "Food writer",
    date: "2026-10-15",
    readTime: 8,
    content: [
      {
        type: "p",
        text: "The best dinners are not the ones with the most dishes. They are the ones where nobody reaches for their phone. Over the years, hosting has taught us a few things that have nothing to do with cooking.",
      },
      { type: "h", text: "Seat people next to strangers" },
      {
        type: "p",
        text: "Not uncomfortable strangers — interesting ones. Put the quiet cousin beside the loud friend. Put the person who just moved cities beside the person who has lived here forever.",
      },
      { type: "h", text: "Serve family style" },
      {
        type: "p",
        text: "Passing plates gives everyone something to do with their hands and a reason to lean in. It also means you are not stuck in the kitchen while everyone else is talking.",
      },
      { type: "quote", text: "A table is not a place to eat. It is a place to stay." },
    ],
  },
  {
    slug: "weeknight-pasta-without-a-recipe",
    category: "kitchen-notes",
    title: "Weeknight pasta without a recipe",
    excerpt:
      "The three-part formula behind every good pasta you have ever improvised.",
    image: "photo-1525351484163-7529414344d8",
    author: "Maya Haddad",
    role: "Recipe editor",
    date: "2026-10-08",
    readTime: 5,
    content: [
      {
        type: "p",
        text: "Pasta is forgiving in a way few dinners are. As long as you get three things right — the water, the sauce, and the marriage of the two — you can improvise the rest.",
      },
      { type: "h", text: "The water" },
      {
        type: "p",
        text: "Salty as the sea, and plenty of it. Reserve a cup before you drain. That starchy water is the difference between a sauce that slides off and one that clings.",
      },
      { type: "h", text: "The sauce" },
      {
        type: "p",
        text: "Start with something that has fat and something that has bite: garlic in oil, onion in butter, anchovy in both. Add the vegetable or protein. Let it get a little colour before you add liquid.",
      },
      { type: "quote", text: "Finish the pasta in the sauce, never the other way around." },
    ],
  },
  {
    slug: "the-freezer-is-a-tool-not-a-graveyard",
    category: "ingredients",
    title: "The freezer is a tool, not a graveyard",
    excerpt:
      "How to freeze herbs, sauces and scraps so they come back to life instead of disappearing.",
    image: "photo-1512058564366-18510be2db19",
    author: "Omar Saleh",
    role: "Home cook",
    date: "2026-10-01",
    readTime: 5,
    content: [
      {
        type: "p",
        text: "Most freezers are where good intentions go to harden. The trick is not to freeze less — it is to freeze things that are already halfway to a meal.",
      },
      { type: "h", text: "Freeze in portions, not in bulk" },
      {
        type: "p",
        text: "A whole container of sauce is a decision. A labelled two-cup portion is an answer. Freeze flat in bags so they stack and thaw quickly, and write the date on everything.",
      },
      { type: "h", text: "Freeze the scraps" },
      {
        type: "p",
        text: "Herb stems, parmesan rinds, chicken bones, the ends of onions. None of them are dinner on their own, but together they become the stock that makes dinner taste like more.",
      },
      { type: "quote", text: "A full freezer is not hoarding. It is planning, in advance, to be hungry." },
    ],
  },
];

export const getPost = (slug) => POSTS.find((post) => post.slug === slug);
