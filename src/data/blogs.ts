export interface BlogSection {
  heading: string;
  body: string;
  bullets?: string[];
  links?: { label: string; href: string }[];
  codeBlock?: {
    language: string;
    filename?: string;
    code: string;
  };
}

export interface BlogPost {
  slug: string;
  id: string; // for compatibility
  title: string;
  subtitle: string;
  excerpt: string;
  category: "FREELANCE GUIDE" | "PROJECT DEEP DIVE" | "ENGINEERING" | "CLIENT ARCHITECTURE" | "SYSTEM DESIGN" | "CAREER REFLECTIONS";
  readingTime: string;
  readTime: string;
  publishedAt?: string;
  date?: string;
  coverImage: string;
  image: string;
  altText: string;
  tags: string[];
  content: {
    overview: string;
    sections: BlogSection[];
    takeaways: string[];
  };
}

const freelanceGuideSlug = "freelance-web-app-developer-malappuram";
const freelanceGuideCover = "/images/blogs/freelance-developer-malappuram.webp";

export const FREELANCE_GUIDE: BlogPost = {
  slug: freelanceGuideSlug,
  id: freelanceGuideSlug,
  title: "How to Hire a Freelance Web & App Developer in Malappuram",
  subtitle: "A practical guide for Kerala businesses planning a new website, online store, booking system, or custom app.",
  excerpt: "Hiring a freelance web or app developer in Malappuram? Muhammed Rashid P explains what to build, how to scope it, and what to check before launch.",
  category: "FREELANCE GUIDE",
  readingTime: "5 min read",
  readTime: "5 min read",
  date: "24 Dec 2026",
  publishedAt: "2026-12-24",
  coverImage: freelanceGuideCover,
  image: freelanceGuideCover,
  altText: "A laptop displaying an online store and a phone showing a booking interface, with green Kerala hills in the background",
  tags: ["Freelance web development", "App development", "Malappuram", "E-commerce"],
  content: {
    overview:
      "If you’re hiring a freelance web developer in Malappuram, start with one task your customers struggle to complete. A travel business might want enquiries with dates and group size. A shop might need a catalogue customers can browse from WhatsApp. A restaurant might need its staff to see orders in one place. I’m Muhammed Rashid P, a freelance web and app developer serving Malappuram and the wider Kerala area. Here’s how I’d turn those problems into a project you can scope and evaluate.",
    sections: [
      {
        heading: "Choose the smallest product that can do the job",
        body:
          "A business website can explain your services, answer common questions, and give visitors one clear way to enquire. For a shop that takes prepaid orders, an e-commerce storefront makes sense once someone can manage stock, delivery, and returns. When customers or staff need to sign in, manage bookings, or track orders, a custom web app can keep that workflow in one place. Consider a native mobile app when features such as dependable offline operation or deeper device integration are central to the experience. Ask your developer to explain which requirements justify the extra work of an app-store release.",
        bullets: [
          "Service business or clinic: clear information, opening hours, directions, and a mobile-friendly enquiry or booking flow.",
          "Retailer: a searchable catalogue, accurate product information, and a checkout your team can maintain.",
          "Restaurant or growing team: a web app that puts orders, tables, or staff permissions in one place.",
        ],
      },
      {
        heading: "Ask for work that resembles your project",
        body:
          "When comparing developers, ask what they personally built, who uses it, and what happens when something goes wrong. For Paalazhi OS, I built a restaurant workflow covering tables, orders, and receipts. On Souqrima, I worked across the e-commerce design and its implementation. DefensePly shows a different kind of work, where the main job was turning a brand kit into a clear product website. Review examples like these on your own phone and try a task that matters to your business.",
        links: [
          { label: "Paalazhi restaurant operating system", href: "/projects/paalazhi" },
          { label: "Souqrima e-commerce platform", href: "/projects/souqrima" },
          { label: "DefensePly product website", href: "/projects/defenseply" },
        ],
      },
      {
        heading: "Write a brief that makes quotes comparable",
        body:
          "Send the same short brief to each freelancer. Describe your customers, the action you want them to take, and the features your team must have on launch day. Include the pages, products, or languages you need, plus the tools you already use for payments, enquiries, or stock. A useful quote separates the initial build from recurring costs such as hosting, platform subscriptions, and maintenance. Ask who will provide the copy, how revision rounds work, and who will own the domain, hosting, and source code after handover.",
      },
      {
        heading: "Build local search and mobile usability into the launch",
        body:
          "Give each important service a clear page title and explain what you do, who you serve, and how to reach you. If your customers use Malayalam and English, decide which pages need both languages before writing the content. On a phone, test the enquiry or checkout flow on mobile data as well as Wi-Fi. Check that the pages you want indexed have crawlable links, appear in the sitemap, and can be inspected in Google Search Console after launch. These checks make it easier for people and search engines to find the right page.",
      },
      {
        heading: "Start with the first release",
        body:
          "If you’d like to discuss a website or app, send me what your business does, the main task visitors should complete, and any deadline. A link to your current site or a screenshot of the workflow you use today helps me suggest what to build first and what to schedule for later.",
        links: [{ label: "Discuss your project with Muhammed Rashid P", href: "/?contact=open" }],
      },
    ],
    takeaways: [
      "Choose a website, storefront, or app based on the task your customers or team need to complete.",
      "Compare similar work and ask for a scope that separates launch deliverables from running costs.",
      "Before launch, test the main workflow on a phone and confirm who owns the domain, hosting, and code.",
    ],
  },
};

export const BLOG_POSTS: BlogPost[] = [
  FREELANCE_GUIDE,
  {
    slug: "building-autospace",
    id: "building-autospace",
    title: "AutoSpace: How a Parking Search Becomes a Reservation",
    subtitle: "A look at location search, booking conflicts, payments, and valet coordination in a smart parking platform.",
    excerpt: "Follow an AutoSpace reservation from a MapLibre search to a PostgreSQL booking, Stripe checkout, and RabbitMQ follow-up tasks.",
    category: "PROJECT DEEP DIVE",
    readingTime: "4 min read",
    readTime: "4 min read",
    date: "2026",
    publishedAt: "2026",
    coverImage: "/images/blogs/autospace-parking.webp",
    image: "/images/blogs/autospace-parking.webp",
    altText: "A covered parking facility with marked bays and a phone showing nearby locations on a map",
    tags: ["Parking reservations", "MapLibre GL", "PostgreSQL", "RabbitMQ", "Redis", "Stripe"],
    content: {
      overview:
        "Two drivers see the same parking bay on the map and tap reserve within seconds of each other. Both search results can be accurate when they load, but only one driver can leave checkout with that bay. That distinction shaped AutoSpace. The platform combines nearby parking discovery with reservations, Stripe checkout, and valet coordination, with each part allowed to change at a different speed.",
      sections: [
        {
          heading: "Find a space before asking for a commitment",
          body:
            "The MapLibre GL interface shows drivers nearby facilities and lets them compare options before opening a reservation. GeoJSON queries support that location-based search. Search can use cached data to stay responsive, as long as its results are treated as a snapshot. The booking operation has to confirm availability again when the driver proceeds, because another driver may have acted on the same information.",
        },
        {
          heading: "Put booking decisions behind one owner",
          body:
            "AutoSpace splits the backend into an API gateway and three services for authentication, resources, and bookings. The Resource Service owns facility information. The Booking Service owns reservation decisions and the payment handoff. PostgreSQL and TypeORM provide the persistent booking record, with Redis used for caching and short-lived coordination. The same boundary helps with valet assignments, where a person’s availability can change between lookup and confirmation.",
          bullets: [
            "When two requests ask for the same bay and time window, test which reservation is accepted and what the losing driver sees.",
            "Decide what happens to a held space when a customer abandons payment or a confirmation arrives late.",
            "Show the driver whether a booking is pending, confirmed, or released using the server’s current state.",
          ],
        },
        {
          heading: "Keep follow-up work out of the driver’s checkout",
          body:
            "RabbitMQ lets downstream consumers handle booking-related events separately from the checkout request. A confirmation message can take longer than the driver should have to wait, and a worker can receive the same event more than once. Keep the reservation result durable, and have follow-up handlers recognize events they have already processed. Those two choices make it easier to retry a failed task without creating a second booking or sending two confirmations.",
          links: [
            { label: "View the AutoSpace architecture and project", href: "/projects/autospace" },
            { label: "Read the guide to queues, queries, and caching", href: "/blogs/microservices-and-performance" },
          ],
        },
      ],
      takeaways: [
        "Map availability is a snapshot. Confirm the slot again when a driver commits.",
        "Give reservations and payments one clear owner so conflicts have a predictable outcome.",
        "Keep follow-up work asynchronous and make retries safe to repeat.",
      ],
    },
  },
  {
    slug: "designing-souqrima",
    id: "designing-souqrima",
    title: "Souqrima: From Figma to a Cosmetics Storefront",
    subtitle: "How a shared product model connects the Next.js storefront, the admin portal, and the Expo app.",
    excerpt: "A Souqrima case study on translating Figma screens into catalogue, inventory, and checkout contracts for web and mobile.",
    category: "ENGINEERING",
    readingTime: "4 min read",
    readTime: "4 min read",
    date: "2026",
    publishedAt: "2026",
    coverImage: "/images/blogs/souqrima-ecommerce.webp",
    image: "/images/blogs/souqrima-ecommerce.webp",
    altText: "A desktop display comparing a product wireframe with a cosmetics storefront, beside skincare bottles",
    tags: ["E-commerce", "Figma", "Next.js", "Expo", "NestJS", "PostgreSQL"],
    content: {
      overview:
        "A cosmetics shopper chooses a shade, adds it to the cart, and switches languages before checking out. Each step looks straightforward in Figma. In code, the choice has to refer to the same inventory item, the price must stay consistent, and the layout must handle both English and Arabic. At CK Creatives, I worked across design and database architecture on Souqrima, an Oman-focused commerce platform. Those requirements helped turn the screens into concrete implementation decisions.",
      sections: [
        {
          heading: "Design the states that change the purchase",
          body:
            "A product page needs more than a polished default view. Try an unavailable shade, a long product name, and a cart that becomes stale while it is open. Design the messages and recovery actions early. A shopper should know which choice to change and what will happen when they return to the cart. Checking those screens in both languages also exposes layout assumptions around alignment, text length, and direction.",
        },
        {
          heading: "Give the storefront, admin, and mobile app a shared model",
          body:
            "Souqrima uses a Next.js storefront, a Vite admin portal, and an Expo app backed by a NestJS API. Shared workspace packages carry types, validation, and API contracts across those clients. The PostgreSQL data model, managed with Drizzle, gives the catalogue, inventory, and order modules a common record. An Omani rial price can be stored as an integer amount in baisa and formatted correctly in each interface, keeping display choices out of the underlying calculation.",
          bullets: [
            "Use a stable variant identifier across the product page, cart, checkout, and admin screens.",
            "Agree on which stock messages the API can return so every client handles them consistently.",
            "Test the same purchase flow in English and Arabic, including long labels and unavailable variants.",
          ],
        },
        {
          heading: "Save the purchase before processing the extras",
          body:
            "A transactional outbox records follow-up work alongside the business change, which gives the app a durable record of what needs to be processed. Souqrima uses a dedicated BullMQ worker for tasks involving media, search, and notifications. That lets the buyer get a clear response while the worker handles operations that can finish later. The design question still matters at that boundary. If a result won’t appear straight away, the interface needs to explain what the user can expect.",
          links: [{ label: "View the Souqrima storefront and architecture", href: "/projects/souqrima" }],
        },
      ],
      takeaways: [
        "Design unavailable, loading, and stale-cart states alongside the happy path.",
        "Use shared contracts so the same product, variant, and price mean the same thing in every client.",
        "Keep deferred work visible to users whenever it affects what they see next.",
      ],
    },
  },
  {
    slug: "building-palazhi",
    id: "building-palazhi",
    title: "Paalazhi OS: A Freelance Build for a Busy Restaurant",
    subtitle: "What it took to connect table orders, menu updates, kitchen handoffs, and receipts for a local juice shop.",
    excerpt: "Muhammed Rashid P explains how Paalazhi OS models restaurant orders, keeps staff aligned, and handles PDF, QR, and WhatsApp receipts.",
    category: "CLIENT ARCHITECTURE",
    readingTime: "4 min read",
    readTime: "4 min read",
    date: "2026",
    publishedAt: "2026",
    coverImage: "/images/blogs/paalazhi-restaurant.webp",
    image: "/images/blogs/paalazhi-restaurant.webp",
    altText: "A restaurant tablet displaying an order queue near plated Kerala food and a warmly lit dining room",
    tags: ["Restaurant POS", "Freelance Development", "Next.js", "NestJS", "Prisma", "WhatsApp"],
    content: {
      overview:
        "During a busy service, a waiter needs to know whether an order reached the kitchen. The kitchen needs to know what changed. The person closing the table needs a bill that reflects what the guests actually ordered. I built Paalazhi OS as a freelance project for Palazhi Juice Shop around that shared workflow, from managing the menu and tables to tracking orders and preparing receipts.",
      sections: [
        {
          heading: "Follow an order through a full service",
          body:
            "Start by mapping a typical order and then follow the exceptions. A table adds another item, a menu item goes out of stock, or a guest asks for a receipt after the table has closed. These situations reveal which information staff need at a glance. In a busy interface, the table, current order status, and next action should be easy to find without opening several screens.",
          bullets: [
            "Review an order while it’s being edited, including notes and late additions.",
            "Make unavailable menu items clear before staff try to send them to the kitchen.",
            "Check that a closed order can still produce the correct receipt.",
          ],
        },
        {
          heading: "Give order status a clear source of truth",
          body:
            "The Next.js console handles the staff-facing interfaces. A NestJS API owns the rules for menu, tables, and orders, while Prisma and PostgreSQL persist the records. A useful boundary is to have the API decide whether an order can move to its next state. If two devices show different versions of an order, the API can validate the requested change and return the current record for the interface to refresh.",
        },
        {
          heading: "Treat receipts as part of the product",
          body:
            "The project supports PDF receipts, QR codes, and a WhatsApp integration. Receipt delivery benefits from having a distinct status from the order itself. If messaging is temporarily unavailable, staff should still be able to see the order and retrieve the receipt. Building the system as the sole developer made these handoff details especially important. The edge cases were as much a part of the brief as the screens.",
          links: [
            { label: "View the Paalazhi OS project and technical stack", href: "/projects/paalazhi" },
            { label: "Read the guide to scoping a freelance web app", href: "/blogs/freelance-web-app-developer-malappuram" },
          ],
        },
      ],
      takeaways: [
        "Design each screen around the next decision a staff member needs to make.",
        "Validate order state changes in the API so multiple devices share one record.",
        "Keep the receipt available even when delivery through an external channel fails.",
      ],
    },
  },
  {
    slug: "microservices-and-performance",
    id: "microservices-and-performance",
    title: "Faster APIs with PostgreSQL, Redis, and RabbitMQ",
    subtitle: "A practical sequence for diagnosing slow requests, tuning queries, and moving background work out of the response path.",
    excerpt: "Learn when to tune PostgreSQL, cache a repeated read in Redis, or queue follow-up work with RabbitMQ, using AutoSpace as an example.",
    category: "SYSTEM DESIGN",
    readingTime: "4 min read",
    readTime: "4 min read",
    date: "2026",
    publishedAt: "2026",
    coverImage: "/images/blogs/microservices-performance.webp",
    image: "/images/blogs/microservices-performance.webp",
    altText: "Isometric server modules connected to an amber message queue, a red cache, and a blue database",
    tags: ["API Performance", "PostgreSQL", "Redis", "RabbitMQ", "Microservices"],
    content: {
      overview:
        "A booking endpoint can feel slow for very different reasons. A search query may scan more rows than expected. A cache may miss on every request. A notification provider might be holding up a response even after the booking succeeds. Start by identifying where the request spends its time. PostgreSQL tuning, Redis, and RabbitMQ solve different parts of that problem.",
      sections: [
        {
          heading: "Measure one request before changing its architecture",
          body:
            "Pick a slow endpoint and measure it with realistic data. Separate time spent in the API, database, and external calls. Compare cold and warm runs and check whether slower requests share a filter or input. If a single query dominates, inspect its execution plan and look at row counts, joins, and sort operations. Run the same test after a change so you can tell whether it helped.",
        },
        {
          heading: "Tune the query, then cache reads that can go stale",
          body:
            "A PostgreSQL index is most useful when it matches the filters and sort used by real requests. Keep index write costs in mind, and return only the fields the caller needs. Redis can then help with repeated reads whose results can tolerate being slightly out of date. Define how long each key lives and what happens when the underlying record changes. In AutoSpace, a fast search result can be cached; the booking decision still needs the current state.",
          bullets: [
            "Compare execution plans on representative data before and after adding an index.",
            "Measure cache hit rate with warm and cold requests.",
            "Test what happens when a cache entry expires or a write invalidates it.",
          ],
        },
        {
          heading: "Use the queue for work the caller can wait for",
          body:
            "Once the booking record is saved, a RabbitMQ consumer can handle follow-up work independently of the request. Account for retries, repeated delivery, and tasks that fail permanently. Keep enough context in logs to trace the worker event back to the original activity. Service boundaries and message queues can help when each system has a clear owner and reason to run separately. A modular monolith is often the better starting point when one team owns the whole workflow and can ship it together.",
          links: [{ label: "See how AutoSpace handles search and reservations", href: "/blogs/building-autospace" }],
        },
      ],
      takeaways: [
        "Find the slow part of the request before choosing a fix.",
        "Use Redis for repeated reads with a defined freshness policy.",
        "Queue follow-up work only when the caller can get a useful response before it finishes.",
      ],
    },
  },
  {
    slug: "full-stack-development-journey",
    id: "full-stack-development-journey",
    title: "What Building Real Projects Taught Me About Full-Stack Development",
    subtitle: "Lessons from my BCA, AutoSpace, freelance restaurant software, and my work as a Junior Software Engineer.",
    excerpt: "Muhammed Rashid P shares how building and delivering full-stack projects changed the way he designs, tests, and hands over software.",
    category: "CAREER REFLECTIONS",
    readingTime: "4 min read",
    readTime: "4 min read",
    date: "2026",
    publishedAt: "2026",
    coverImage: "/images/blogs/full-stack-journey.webp",
    image: "/images/blogs/full-stack-journey.webp",
    altText: "A developer’s desk with an application on one screen, code and deployment activity on another, and an open notebook",
    tags: ["Full-Stack Development", "Career", "Next.js", "Freelance Development", "Software Engineering"],
    content: {
      overview:
        "I used to judge my work by how closely a screen matched the design. Working on AutoSpace, Paalazhi, and Souqrima gave me a second set of questions. What happens if two people act at the same time? Can the person using the system recover when something goes wrong? Who will make the next change after I hand it over? Those questions now shape the way I work across frontend, backend, and deployment.",
      sections: [
        {
          heading: "My BCA made the database part of the design",
          body:
            "Studying computer applications introduced me to data structures, relational databases, and the web fundamentals behind the frameworks I use today. Those ideas clicked when I needed to model an actual reservation or order. Now, before choosing a database or writing the interface, I ask which facts need to remain true and which queries the app will run most often.",
        },
        {
          heading: "My internship made failures easier to reason about",
          body:
            "AutoSpace gave me a concrete example of the difference between a fast screen and a dependable workflow. Nearby parking search and a confirmed reservation look related to a driver, but they have different rules for freshness and consistency. Working with APIs, PostgreSQL, Redis, and RabbitMQ taught me to trace the full path from a user action to a stored result. It also taught me to ask where the interface should show that work is still pending.",
        },
        {
          heading: "Freelance work made handover part of the job",
          body:
            "On Paalazhi OS, I had to understand how staff worked, design the workflow, and deliver a system they could use. A useful handover explains how to update the menu, where orders and receipts live, and what to check when something fails. That kind of documentation is easier to write when decisions are recorded during the work and the screens use the same terms the client uses.",
        },
        {
          heading: "What I’m applying at CK Creatives",
          body:
            "As a Junior Software Engineer at CK Creatives, I work on products including Souqrima and Thynck-OS, alongside client storefronts. Souqrima brings design and data modelling together across a storefront, admin portal, and mobile app. My goal for each piece of work is to make the next change easier: a clearer contract between modules, an interface that handles exceptions, or a deployment another developer can understand.",
          links: [
            { label: "View my experience timeline", href: "/experience" },
            { label: "Explore my web and app development projects", href: "/projects" },
          ],
        },
      ],
      takeaways: [
        "Follow one user action through the UI, API, database, and any worker that runs afterward.",
        "Design for everyday failures while the product is still easy to change.",
        "Treat handover and operating instructions as part of the deliverable.",
      ],
    },
  },
];

export function getAllBlogs(): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug || b.id === slug);
}

export function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((b) => b.slug);
}

export function getRelatedBlogs(currentSlug: string, count: number = 3): BlogPost[] {
  return BLOG_POSTS.filter((b) => b.slug !== currentSlug).slice(0, count);
}
