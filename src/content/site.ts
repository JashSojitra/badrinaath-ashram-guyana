// Site content that rarely changes. Things staff change often (events, classes, photos, stories) live in /admin.
// Everything here comes from the ashram's own website, badrinaath.com, as of December 2026.

export const settings = {
  name: "Badrinaath Ashram",
  fullName: "Badrinaath Ashram",
  tagline: "Revitalizing Dharma One Student at a Time",
  address: "Spring Garden, Essequibo Coast, Guyana",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=6.9848,-58.5145",
  /** Google Maps has no listing for the ashram yet, so directions go to the middle of Spring Garden village. Swap in the exact pin when there is one. */
  mapEmbed: "https://www.google.com/maps?q=6.9848,-58.5145&z=13&output=embed",
  localPhone: "+592 627 7612",
  localPhoneHref: "tel:+5926277612",
  phone: "+1 (647) 573-6574",
  phoneHref: "tel:+16475736574",
  whatsapp: "https://wa.me/16475736574",
  email: "badrinaathashram@gmail.com",
  darshan: "Open every day, all day and all night",
  /** Admissions coordinator in Guyana */
  admissions: { name: "Mrs. Beena Persaud", phone: "+592 657 1278", whatsapp: "https://wa.me/5926571278" },
  /** The Google Form the ashram already uses for student applications */
  applicationForm: "https://docs.google.com/forms/d/e/1FAIpQLSeLujB0RI5DFIyae5UTmGN3SPR5TrvXGelluo3fGUeu4c02pg/viewform",
  social: { instagram: "https://www.instagram.com/badrinaath_ashram/" },
  /** The sister mandir in Canada, founded by the same family */
  brampton: { name: "Brampton Triveni Mandir", url: "https://bramptontrivenimandir.com" },
  developer: {
    name: "Jash Sojitra",
    linkedin: "https://www.linkedin.com/in/jashsojitra/",
  },
};

export const SITE_URL = "https://www.badrinaath.com";
/** Told to search engines in the sitemap. Change it after a real content update. */
export const UPDATED = "2026-12-30";

// The newsletter boxes stay hidden until the ashram has its own email list.
// The "Ask the Ashram" chat window is off for now; set helpdesk to true to bring it back.
export const features: { newsletter: boolean; helpdesk: boolean } = { newsletter: false, helpdesk: false };

export const nav = [
  { label: "The Murti", href: "/murti", hint: "50 ft Badrinaath Mahadev" },
  { label: "Learn", href: "/learn", hint: "Curriculum, Music, Teachers" },
  { label: "Admissions", href: "/admissions", hint: "Free to Study, Free to Stay" },
  { label: "Events", href: "/events", hint: "Hanuman Jayanti and More" },
  { label: "Gallery", href: "/gallery", hint: "Classes, Pujas, Celebrations" },
  { label: "Our Story", href: "/our-story", hint: "Three Generations of Panditai" },
  { label: "Visit", href: "/visit", hint: "Darshan, Directions, Contact" },
];

export type Photo = { src: string; alt: string; /** landscape shots get a landscape frame */ wide?: boolean };

export const stats = [
  { value: 15, suffix: "+", label: "young pandits certified" },
  { value: 30, suffix: "+", label: "more music students" },
  { value: 50, suffix: " ft", label: "murti of Bhagwan Shiva" },
];

// What students learn, from the Purohit Karma certification curriculum.
export const curriculum = [
  { name: "Prayers and mantras", line: "Mantras, ashtakams, chalisas, aarti and prayers for all deities.", image: "/img/p/class-reciting.webp" },
  { name: "Puja for every occasion", line: "How to conduct a puja from start to finish, including swasti vachanam, sankalp and offerings.", image: "/img/p/class-havan.webp" },
  { name: "Vivaah Sanskar", line: "How to perform a Hindu wedding and its rites.", image: "/img/p/class-puja-pair.webp" },
  { name: "Antyeshti Sanskaar", line: "Funeral rites, shraad and pinda, to guide families through loss.", image: "/img/p/puja-thali.webp" },
  { name: "Sanskrit and Hindi", line: "Reading both languages fluently, straight from the shastras.", image: "/img/p/class-blackboard.webp" },
];

export const paths = [
  { name: "Karma Kand", line: "Taught by qualified teachers from India, with Pt. Munesh Dhanrajh personally overseeing each student's progress.", image: "/img/p/teacher-recitation.webp", href: "/learn#curriculum" },
  { name: "Purohit Karma", line: "Mundan, vivaah, last rites and more, taught with the local reeti, the traditions Guyanese families keep.", image: "/img/p/class-puja-circle.webp", href: "/learn#curriculum" },
  { name: "Music", line: "Singing, harmonium and dholak, for student pandits and for anyone in the community who wants to learn.", image: "/img/p/class-harmonium-group.webp", href: "/learn#music" },
];

export const teachers = [
  { name: "Guruji Tushar Chanoriya", role: "Hindustani music", bio: "Classically trained in Hindustani music. He plays and teaches vocals, harmonium, dholak and keyboard.", image: "/img/p/teacher-tushar.webp" },
  { name: "Pandit Sarvar Ji", role: "Sanskrit and Katha", bio: "Studied Katha in Varanasi and Vrindavan, with a specialty in the Shrimad Bhagwat Puran.", image: "/img/p/teacher-sarvar.webp" },
];

export const provided = [
  { name: "A place to stay", line: "Free accommodation. Rooms and washrooms are shared with other students." },
  { name: "Vegetarian meals", line: "Free meals for the whole of your stay." },
  { name: "Transportation", line: "May be arranged for students who live in Essequibo." },
  { name: "Stipends", line: "For working students. The ashram covers all other living expenses." },
];

export const admissionSteps = [
  { name: "Apply online", line: "Fill out the application form. It asks about you, your family and anything you already know of Hindi, Sanskrit or music." },
  { name: "Send your documents", line: `Email them to ${settings.email}, or WhatsApp ${settings.admissions.name}.` },
  { name: "Interview", line: "If you are selected, the ashram contacts you for an interview." },
  { name: "Decision", line: "The ashram lets you know the outcome." },
];

export const journey: { year: string; text: string; photos: Photo[] }[] = [
  { year: "2017", text: "On a family visit to Haridwar, Pandit Munesh Dhanrajh sees a 100 ft murti of Bhagwan Shiva, and the dream of one for Essequibo begins.", photos: [{ src: "/img/p/journey-haridwar.webp", alt: "The Shiva murti in Haridwar that inspired the project" }] },
  {
    year: "2021",
    text: "A team in India starts making the murti in sections. Pandit Munesh adjusts the hands, feet and face, and above all the eyes: closed, for Bhagwan Shiva's serene expression.",
    photos: [
      { src: "/img/p/journey-face.webp", alt: "The unpainted face of the murti, eyes closed" },
      { src: "/img/p/journey-face-hand.webp", alt: "A worker steadying the face section, held by a forklift", wide: true },
    ],
  },
  {
    year: "2023",
    text: "The murti reaches Spring Garden, on the Essequibo Coast.",
    photos: [
      { src: "/img/p/journey-sections.webp", alt: "Sections of the murti lying on the sand at the ashram", wide: true },
      { src: "/img/p/journey-head-moved.webp", alt: "The head of the murti being moved by forklift", wide: true },
    ],
  },
  {
    year: "2024",
    text: "Local Essequibo contractors begin raising it.",
    photos: [
      { src: "/img/p/journey-body.webp", alt: "The body of the murti standing on its base, before the head was added" },
      { src: "/img/p/journey-crane.webp", alt: "A crane lifting the trishul up beside the murti" },
      { src: "/img/p/journey-trishul.webp", alt: "The top of the trishul being lowered into place" },
      { src: "/img/p/journey-unpainted.webp", alt: "The unpainted murti rising inside bamboo scaffolding" },
    ],
  },
  {
    year: "2025",
    text: "The Grand Inauguration in February, with a six-session Maha Shivapuran Yajna from February 12 to 16. The officiating Vyas was Dr. Yudhishthir Dhanrajh, Pandit Munesh's son.",
    photos: [
      { src: "/img/p/journey-painting.webp", alt: "The murti being painted, still in scaffolding" },
      { src: "/img/p/murti-flags.webp", alt: "The finished murti under strings of flags" },
    ],
  },
];

export const murtiPhotos: Photo[] = [
  { src: "/img/p/murti-day.webp", alt: "Badrinaath Mahadev against a blue sky" },
  { src: "/img/approach/night.webp", alt: "The murti lit up at night" },
  { src: "/img/p/murti-fields.webp", alt: "The murti beside the green fields of Spring Garden" },
  { src: "/img/p/murti-flags.webp", alt: "Flags strung around the murti" },
];

export const archive: Photo[] = [1, 2, 3, 4, 5].map((n) => ({
  src: `/img/p/archive-${n}.webp`,
  alt: n === 5 ? "Hardai, Dharampatni of Pandit Dhanrajh Senior" : "From the family's photographs of Pandit Dhanrajh Senior",
}));

// Celebrations staff can file a story under in /admin.
export const festivals = [
  { key: "hanuman-jayanti", name: "Hanuman Jayanti" },
  { key: "maha-shivratri", name: "Maha Shivratri" },
  { key: "phagwah", name: "Phagwah" },
  { key: "ram-navami", name: "Ram Navami" },
  { key: "janmashtami", name: "Janmashtami" },
  { key: "navratri", name: "Navratri" },
  { key: "diwali", name: "Diwali" },
  { key: "yajna", name: "Yajna" },
  { key: "graduation", name: "Graduation" },
];

/** The photo wall on the home page and the gallery, before albums are added in /admin. */
export const albums = [
  { id: "murti", title: "Badrinaath Mahadev", photos: ["murti-day", "murti-flags", "murti-fields", "journey-unpainted", "journey-scaffolding"] },
  { id: "puja", title: "Learning Puja and Karma Kand", photos: ["class-havan", "class-puja-pair", "class-puja-circle", "puja-thali", "class-reciting", "teacher-recitation"] },
  { id: "sangeet", title: "Sangeet Classes", photos: ["class-harmonium-group", "class-harmonium", "class-satsang", "class-altar"] },
  { id: "chant", title: "Students Chanting Together", photos: ["students-singing", "students-stage", "class-floor", "class-hall"] },
  { id: "class", title: "Lessons at the Ashram", photos: ["class-blackboard", "class-pavilion", "class-evening", "class-mandir"] },
  { id: "family", title: "The Ashram Family", photos: ["group-gate", "group-flags", "certificates", "group-celebration", "ashram-front"] },
].map((a) => ({ ...a, photos: a.photos.map((p) => `/img/p/${p}.webp`) }));

// Questions people search for. Each shows on its page and is given to Google and AI search tools word for word,
// so keep answers short, complete on their own, and true.
export const murtiFaqs = [
  { q: "How tall is the Shiva murti at Badrinaath Ashram?", a: "The murti of Bhagwan Shiva, called Badrinaath Mahadev, is 50 ft tall. It stands at Badrinaath Ashram in Spring Garden, on the Essequibo Coast of Guyana." },
  { q: "When was the murti inaugurated?", a: "On Wednesday, February 12, 2025, on Magh Purnima, followed by a Maha Shivapuran Yajna until February 16. Thousands of devotees came, and President Irfaan Ali of Guyana attended." },
  { q: "Who built the murti?", a: "Pandit Munesh Dhanrajh led the project. The murti was made in sections by a team in India, reached Spring Garden in 2023, and was raised by local Essequibo contractors." },
  { q: "Why are the murti's eyes closed?", a: "Pandit Munesh asked for the eyes to be closed, to give Bhagwan Shiva a serene expression." },
  { q: "When can I visit?", a: "Any time. Darshan is open every day, all day and all night, and everyone is welcome." },
];

export const visitFaqs = [
  { q: "Where is Badrinaath Ashram?", a: "In Spring Garden, on the Essequibo Coast of Guyana. The 50 ft Shiva murti stands on the grounds." },
  { q: "What are the darshan hours?", a: "There are no set hours. Darshan is open every day, all day and all night." },
  { q: "Do I need to tell anyone before I come?", a: "Not for darshan. If you would like to meet someone or see a class, message ahead on WhatsApp at +1 (647) 573-6574 or call +592 627 7612 in Guyana." },
  { q: "Is Badrinaath Ashram connected to Brampton Triveni Mandir?", a: "Yes. Pandit Munesh Dhanrajh opened both: Badrinaath Ashram in Guyana and Brampton Triveni Mandir in Canada." },
];

/** News coverage of the inauguration, checked December 30, 2026. */
export const press = [
  { outlet: "Guyana Chronicle", title: "President Ali joins Hindu community to inaugurate Guyana's largest Shiva Murti", date: "2025-02-13", url: "https://guyanachronicle.com/2025/02/13/president-ali-joins-hindu-community-to-inaugurate-guyanas-largest-shiva-murti-at-badrinauth-ashram/" },
  { outlet: "Stabroek News", title: "50-ft Shiva murti unveiled at Spring Garden", date: "2025-02-15", url: "https://www.stabroeknews.com/2025/02/15/news/guyana/50-ft-shiva-murti-unveiled-at-spring-garden/" },
  { outlet: "Hinduism Today", title: "South America's Largest Lord Shiva Statue Installed at Badrinath Ashram, Guyana", date: "2025-02-14", url: "https://www.hinduismtoday.com/hpi/2025/02/14/south-americas-largest-lord-shiva-statue-installed-at-badrinath-ashram-guyana/" },
];
