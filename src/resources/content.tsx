import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Adly",
  lastName: "Rafli Mustafa",
  name: "Adly Rafli Mustafa",
  role: "Mahasiswa & Full Stack Web Developer",
  avatar: "/images/avatar.jpeg",
  email: "adlychek1503@gmail.com",

  // Timezone (harus menggunakan format IANA)
  location: "Asia/Jakarta",

  // Lokasi yang ditampilkan di website
  city: "Banda Aceh, Indonesia",

  languages: ["Bahasa Indonesia", "English"],
  locale: "id",
};

const newsletter: Newsletter = {
  display: true,
  title: <>Berlangganan Newsletter {person.firstName}</>,
  description: (
    <>Berisi artikel, proyek terbaru, dan pengalaman saya di dunia teknologi.</>
  ),
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/USERNAME_GITHUB",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/USERNAME",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://instagram.com/USERNAME",
    essential: true,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://threads.net/@USERNAME",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Beranda",
  title: `Portfolio ${person.name}`,
  description: `Website portfolio ${person.name}`,
  headline: <>Membangun Solusi Digital yang Modern dan Berkualitas</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Proyek Unggulan</strong>
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Lihat Selengkapnya
        </Text>
      </Row>
    ),
    href: "/work",
  },
  subline: (
    <>
      Halo, saya <strong>{person.firstName}</strong>, seorang{" "}
      <strong>{person.role}</strong> yang memiliki minat dalam pengembangan
      website modern menggunakan Laravel, Next.js, React, Tailwind CSS, dan
      berbagai teknologi terbaru. Saya senang membangun aplikasi yang cepat,
      responsif, dan memiliki pengalaman pengguna yang baik.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "Tentang",
  title: `Tentang - ${person.name}`,
  description: `Profil lengkap ${person.name}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Perkenalan",
    description: (
      <>
        Saya adalah mahasiswa yang memiliki ketertarikan besar pada dunia
        pengembangan perangkat lunak, khususnya di bidang Full Stack Web
        Development. Saya terbiasa menggunakan Laravel, PHP, MySQL, React,
        Next.js, Tailwind CSS, JavaScript, dan berbagai teknologi modern untuk
        membangun aplikasi web yang efisien, aman, dan mudah digunakan.
      </>
    ),
  },
  work: {
    display: true,
    title: "Pengalaman",
    experiences: [
      {
        company: "Freelance Web Developer",
        timeframe: "2023 - Sekarang",
        role: "Full Stack Web Developer",
        achievements: [
          <>
            Mengembangkan berbagai website menggunakan Laravel, Next.js, dan
            Tailwind CSS.
          </>,
          <>
            Membangun sistem informasi, website company profile, aplikasi
            manajemen data, hingga sistem penyewaan berbasis web.
          </>,
          <>
            Mengoptimalkan performa website serta meningkatkan pengalaman
            pengguna melalui desain yang responsif.
          </>,
        ],
        images: [],
      },
      {
        company: "Proyek Pribadi",
        timeframe: "2022 - Sekarang",
        role: "Developer",
        achievements: [
          <>
            Mengembangkan berbagai proyek untuk kebutuhan akademik maupun
            portofolio.
          </>,
          <>
            Membuat aplikasi menggunakan Laravel, React, Next.js, serta
            melakukan deployment pada VPS dan hosting.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Pendidikan",
    institutions: [
      {
        name: "Universitas Syiah Kuala",
        description: (
          <>Program Studi D-III Manajemen Informatika.</>
        ),
      },
      {
        name: "Belajar Mandiri",
        description: (
          <>
            Mendalami Laravel, React, Next.js, UI/UX Design, REST API,
            JavaScript, TypeScript, dan pengembangan aplikasi web modern.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Keahlian Teknis",
    skills: [
      {
        title: "Laravel",
        description: (
          <>
            Berpengalaman membangun aplikasi web menggunakan Laravel dengan
            fitur autentikasi, CRUD, API, dashboard admin, dan berbagai sistem
            informasi.
          </>
        ),
        tags: [
          {
            name: "Laravel",
            icon: "laravel",
          },
          {
            name: "PHP",
            icon: "php",
          },
          {
            name: "MySQL",
            icon: "mysql",
          },
        ],
        images: [],
      },
      {
        title: "Next.js & React",
        description: (
          <>
            Mengembangkan website modern menggunakan Next.js, React,
            TypeScript, dan Tailwind CSS.
          </>
        ),
        tags: [
          {
            name: "React",
            icon: "react",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Tailwind",
            icon: "tailwind",
          },
        ],
        images: [],
      },
      {
        title: "UI / UX Design",
        description: (
          <>
            Mendesain antarmuka yang modern, bersih, responsif, dan mudah
            digunakan menggunakan Figma.
          </>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Artikel & Catatan",
  description: `Tulisan terbaru dari ${person.name}`,
};

const work: Work = {
  path: "/work",
  label: "Proyek",
  title: `Proyek - ${person.name}`,
  description: `Kumpulan proyek yang telah saya kerjakan`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Galeri",
  title: `Galeri - ${person.name}`,
  description: "Dokumentasi kegiatan, proyek, dan hasil karya saya.",
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "Galeri 1",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "Galeri 2",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "Galeri 3",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "Galeri 4",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "Galeri 5",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "Galeri 6",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "Galeri 7",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "Galeri 8",
      orientation: "vertical",
    },
  ],
};

export {
  person,
  social,
  newsletter,
  home,
  about,
  blog,
  work,
  gallery,
};