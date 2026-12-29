// Every photo on the public site that admins can swap from the dashboard.

export type ImageSlot = { src: string; label: string; where: string[]; note?: string };
export type ImageGroup = { id: string; title: string; slots: ImageSlot[] };

const p = (file: string, label: string, ...where: string[]): ImageSlot => ({ src: `/img/p/${file}.webp`, label, where });

export const imageGroups: ImageGroup[] = [
  {
    id: "brand",
    title: "Logo",
    slots: [
      { src: "/img/seal-colour.png", label: "Logo, on light", where: ["Header"], note: "Square PNG with a see-through background." },
      { src: "/img/seal-white.png", label: "Logo, on dark", where: ["Header", "Footer", "Loading screen"], note: "Square PNG with a see-through background." },
    ],
  },
  {
    id: "opening",
    title: "Home page opening",
    slots: [
      { src: "/img/approach/sky.webp", label: "Sky and river", where: ["Home opening scene"], note: "Wide landscape with the horizon near the bottom." },
      { src: "/img/approach/canopy.webp", label: "Treetops", where: ["Home opening scene"], note: "A wide strip with a see-through top." },
      { src: "/img/approach/mandir.webp", label: "Mandir cut-out, day", where: ["Home opening scene"], note: "Needs a see-through background. Replace the night one with the same shape." },
      { src: "/img/approach/mandir-night.webp", label: "Mandir cut-out, night", where: ["Home opening scene"], note: "Same shape as the day cut-out." },
      { src: "/img/approach/murti.webp", label: "Murti cut-out, day", where: ["Home opening scene"], note: "Needs a see-through background. Replace the night one with the same shape." },
      { src: "/img/approach/murti-night.webp", label: "Murti cut-out, night", where: ["Home opening scene"], note: "Same shape as the day cut-out." },
      { src: "/img/approach/night.webp", label: "Murti at night", where: ["Home opening scene", "Murti page"] },
    ],
  },
  {
    id: "murti",
    title: "The Murti",
    slots: [
      p("murti-day", "Murti by day", "Murti page", "Gallery"),
      p("murti-flags", "Murti with flags", "Murti page", "Home", "Gallery"),
      p("murti-fields", "Murti and fields", "Murti page", "Visit page", "Gallery"),
      p("murti-inauguration", "Murti at the inauguration", "Murti page header"),
      p("journey-haridwar", "2017, Haridwar", "Murti page"),
      p("journey-face", "2021, the unpainted face of the murti, eyes closed", "Murti page"),
      p("journey-face-hand", "2021, a worker steadying the face section, held by a forklift", "Murti page"),
      p("journey-sections", "2023, sections of the murti lying on the sand at the ashram", "Murti page"),
      p("journey-head-moved", "2023, the head of the murti being moved by forklift", "Murti page"),
      p("journey-body", "2024, the body of the murti standing on its base, before the head was added", "Murti page"),
      p("journey-crane", "2024, a crane lifting the trishul up beside the murti", "Murti page"),
      p("journey-trishul", "2024, the top of the trishul being lowered into place", "Murti page"),
      p("journey-unpainted", "2024, unpainted", "Murti page", "Gallery"),
      p("journey-scaffolding", "2024, scaffolding", "Gallery"),
      p("journey-painting", "2025, painting", "Murti page"),
    ],
  },
  {
    id: "learning",
    title: "Classes and students",
    slots: [
      p("class-havan", "Puja lesson", "Learn", "Gallery"),
      p("class-puja-pair", "Two students at puja", "Learn", "Gallery"),
      p("class-puja-circle", "Puja circle", "Home", "Gallery"),
      p("puja-thali", "Puja thali", "Learn", "Gallery"),
      p("class-reciting", "Reciting", "Learn", "Gallery"),
      p("class-blackboard", "Blackboard lesson", "Learn", "Gallery"),
      p("class-pavilion", "Lesson in the pavilion", "Learn page header", "Gallery"),
      p("class-evening", "Evening class", "Admissions page header", "Gallery"),
      p("class-harmonium-group", "Harmonium class", "Home", "Learn", "Gallery"),
      p("class-harmonium", "Harmoniums", "Learn", "Gallery"),
      p("class-satsang", "Satsang", "Gallery"),
      p("class-altar", "Music at the altar", "Learn", "Gallery"),
      p("class-mandir", "In the mandir", "Gallery"),
      p("class-floor", "Students seated", "Gallery"),
      p("class-hall", "In the hall", "Gallery"),
      p("students-singing", "Students singing", "Home", "Events", "Gallery"),
      p("students-stage", "Students on stage", "Events page header", "Gallery"),
      p("teacher-recitation", "Teachers reciting", "Home", "Gallery"),
    ],
  },
  {
    id: "people",
    title: "People",
    slots: [
      p("certificates", "Certified pandits", "Home", "Our Story", "Gallery"),
      p("group-gate", "Group at the gate", "Home", "Gallery page header", "Gallery"),
      p("group-flags", "Group with flags", "Get Involved page header", "Gallery"),
      p("group-celebration", "Celebration", "Admissions", "Gallery"),
      p("teacher-tushar", "Guruji Tushar Chanoriya", "Learn"),
      p("teacher-sarvar", "Pandit Sarvar Ji", "Learn"),
      p("leaders-pandit-munesh-dhanrajh", "Pandit Munesh Dhanrajh", "Our Story"),
      p("leaders-dr-yudhishthir-dhanrajh", "Dr. Yudhishthir Dhanrajh", "Our Story"),
      p("dhanrajh-senior", "Pandit Dhanrajh Senior", "Home", "Our Story"),
      ...[1, 2, 3, 4, 5].map((n) => p(`archive-${n}`, `Family photograph ${n}`, "Our Story")),
    ],
  },
  {
    id: "place",
    title: "The ashram and events",
    slots: [
      p("ashram-front", "The ashram from the road", "Our Story page header", "Visit", "Gallery"),
      p("hanuman", "Hanuman Ji", "Home", "Events"),
    ],
  },
];

const slotSet = new Set(imageGroups.flatMap((g) => g.slots.map((s) => s.src)));
export const isImageSlot = (src: string) => slotSet.has(src);
