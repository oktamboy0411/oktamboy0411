import { diplomaImage, hackathonImage, icons, olympiadCertificate, tenxCertificate } from "../assets";

export const technologies = [
  {
    title: "Dasturlash tillari",
    tools: [
      { name: "JavaScript", icon: icons.javascript },
      { name: "TypeScript", icon: icons.typescript },
    ],
  },
  {
    title: "Interfeys",
    tools: [
      { name: "React", icon: icons.react },
      { name: "Next.js", icon: icons.nextjs, iconClass: "invert" },
      { name: "React Router", icon: icons.reactrouter, iconClass: "rounded bg-white p-0.5" },
      { name: "Tailwind CSS", icon: icons.tailwindcss },
    ],
  },
  {
    title: "Holat va API",
    tools: [
      { name: "Redux Toolkit", icon: icons.redux, iconClass: "brightness-150" },
      { name: "RTK Query", icon: icons.redux, iconClass: "brightness-150" },
      { name: "REST API", icon: icons.rest },
    ],
  },
  {
    title: "Server tomoni",
    tools: [
      { name: "Node.js", icon: icons.nodejs },
      { name: "Express.js", icon: icons.express, iconClass: "invert" },
      { name: "NestJS", icon: icons.nestjs },
    ],
  },
  {
    title: "Ish vositalari",
    tools: [
      { name: "Vite", icon: icons.vitejs },
      { name: "Git", icon: icons.git },
      { name: "GitHub", icon: icons.github, iconClass: "invert" },
      { name: "Figma", icon: icons.figma },
      { name: "Oxlint", icon: icons.oxc, iconClass: "invert" },
      { name: "Vercel", icon: icons.vercel, iconClass: "invert" },
    ],
  },
];

export const achievements = [
  {
    title: "National AI Hackathon",
    description:
      "Termizdagi hakatonda jamoamiz bilan aqlli issiqxona loyihasini taqdim etdik. Maqsadimiz namlik va boshqa ko‘rsatkichlarga qarab sug‘orish hamda issiqxonadagi boshqa jarayonlarni avtomatlashtirish edi.",
    contribution:
      "Men loyihaning frontend qismini ishlab chiqishda qatnashdim va interfeysni serverga ulash uchun REST API’lar bilan ishladim.",
    image: hackathonImage,
    imageAlt: "Termizdagi National AI Hackathon’da jamoamiz mukofot bilan",
    place: "2-o‘rin",
    prize: "20 000 000 so‘m",
  },
];

export const certificates = [
  {
    title: "Bakalavr diplomi",
    image: diplomaImage,
    issuer: "Termiz davlat universiteti",
    year: 2026,
    description:
      "«Kompyuter ilmlari va dasturlash texnologiyalari» yo‘nalishini tamomlab, bakalavr darajasini oldim.",
  },
  {
    title: "Respublika fan olimpiadasi",
    image: olympiadCertificate,
    issuer: "TATU Samarqand filiali",
    year: 2026,
    description:
      "«Informatika va axborot texnologiyalari» bo‘yicha talabalar olimpiadasining respublika bosqichida qatnashdim.",
  },
  {
    title: "Frontend dasturlash sertifikati",
    image: tenxCertificate,
    issuer: "TenX Academy",
    year: 2024,
    description:
      "«Front-End Development» kursida veb-sahifalar yaratishni o‘rgandim va kursni tamomlaganim uchun sertifikat oldim.",
  },
];

export const aboutSections = [
  {
    heading: "Ish tajribasi",
    entries: [
      {
        id: "tenx-teacher",
        period: "2024-yil oktabr — 2025-yil fevral",
        title: "O‘qituvchi · TenX",
        description:
          "Mavzularni sodda misollar bilan tushuntirdim va o‘quvchilarga topshiriqlarni mustaqil bajarishni o‘rgatdim.",
      },
      {
        id: "record-mir-developer",
        period: "2025-yil sentabr — 2026-yil avgust",
        title: "Dasturchi · Record Mir",
        description:
          "5 dan ortiq loyihada qatnashdim va bu loyihalarning asosiy funksiyalarini ishlab chiqdim. Shu jarayonda backend dasturlashni hamda frontend va backendni o‘zaro bog‘lashni o‘rgandim.",
      },
      {
        id: "record-mir-teacher",
        period: "2026-yil noyabr · 1 oy mobaynida",
        title: "O‘qituvchi · Record Mir",
        description:
          "Amaliy mashg‘ulotlarda o‘quvchilar bilan birga topshiriqlarni tahlil qildim va xatolarni qanday tuzatishni ko‘rsatdim.",
      },
    ],
  },
  {
    heading: "Ta’lim",
    entries: [
      {
        id: "school",
        period: "2011–2022-yillar",
        title: "O‘rta ta’lim",
        description:
          "Umumta’lim maktabini tamomladim.",
      },
      {
        id: "termez-university",
        period: "2022–2026-yillar",
        title: "Termiz davlat universiteti",
        description:
          "Axborot texnologiyalari fakultetida «Kompyuter ilmlari va dasturlash texnologiyalari» yo‘nalishida tahsil oldim.",
      },
      {
        id: "tenx-frontend",
        period: "2023–2024-yillar · 1 yil",
        title: "Frontend dasturlash · TenX",
        description:
          "Universitetda o‘qish bilan birga TenX’da frontend dasturlash kursida tahsil oldim.",
      },
    ],
  },
];
