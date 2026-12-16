// =====================================================================
//  SEMUA KONTEN WEBSITE ADA DI FILE INI. Edit di sini saja — kode lain tidak perlu disentuh.
//  Tambah project / skill / pengalaman / testimoni = tambah satu objek { ... } di array-nya.
//  (Isi "contoh" di bawah hanya placeholder — ganti dengan data aslimu.)
// =====================================================================
export const portfolio = {
  brand: "Aiz Creative",
  name: "Ahmad Faiz Muharram",
  role: "Developer • Creator • Lifelong Learner",
  profileImage: "/assets/image.png", // taruh fotomu di public/assets/profile.png

  // TV di atas gerobak. Taruh video loop-mu di public/assets/tv.mp4 (tanpa suara, MP4/H.264 paling aman).
  tv: { video: "/assets/tv.mp4" },

  // Menu: papan di tiang + tombol navigasi bawah. Klik menu -> kamera terbang ke objeknya di gerobak:
  //   Identitas = papan foto · Skill = toples biji kopi (isi = level) · Pengalaman = polaroid di tali
  //   Project = papan menu kopi (tiap baris = project) · Kontak = kotak surat
  // Urutan = urutan tampil.
  // type: about | skills | experience | projects | contact | text (type testimonials juga masih tersedia, lihat catatan README)
  // Mau menu baru? Tambah { id, label, type:"text", title, content:["paragraf 1","paragraf 2"] }
  sections: [
    { id: "about", label: "Me", type: "about" },
    { id: "skills", label: "Skill", type: "skills" },
    { id: "experience", label: "Pengalaman", type: "experience" },
    { id: "projects", label: "Project", type: "projects" },
    { id: "contact", label: "Kontak", type: "contact" },
  ],

  about: {
    bio: "Hi, I'm Ahmad Faiz Muharram -a santri, content creator, and digital educator passionate about sharing Islamic knowledge through meaningful content.",
    facts: [
      { label: "Nama", value: "Ahmad Faiz Muharram" },
      { label: "Profesi", value: "Developer, Creator, Educator" },
      { label: "Lokasi", value: "Bekasi, Indonesia" },
      { label: "Fokus", value: "Web, 3D, Game, Desain, Diniyyah" },
    ],
  },

  // level = 0–100 (batang progres). Tambah grup / item sesukamu.
  skills: [
    {
      group: "Frontend",
      items: [
        { name: "HTML", level: 90,  },
        { name: "CSS", level: 85,  },
        { name: "JavaScript", level: 85,  },
        { name: "React", level: 40,},
        { name: "Tailwind CSS", level: 90,  },
      ],
    },
    { group: "3D & Kreatif", items: [{ name: "Three.js", level: 60,  }] },
    {
      group: "Backend & Tools",
      items: [
        { name: "Node.js", level: 70,  },
        { name: "Supabase", level: 60,  },
        { name: "Git & GitHub", level: 80,  },
      ],
    },
    {
      group: "Languages",
      items: [
        { name: "Arabic", level: 80,  },
        { name: "English", level: 60,  },
        { name: "Jawa", level: 20, },
      ],
    },
     {
      group: "Application & Tools",
      items: [
        { name: "Canva", level: 60,  },
        { name: "Inkscape", level: 40,  },
        { name: "Capcut", level: 50, },
      ],
    },
    
  ],  

  // CONTOH — ganti dengan pengalaman aslimu. Foto: taruh di public/assets/experience/ lalu isi `images`
  // (boleh lebih dari satu; foto pertama dipakai sebagai polaroid di tali gerobak). Tanpa foto pun boleh.
  experience: [
    {
      title: "Peserta Devfest 2026",
      place: "GDG Jogjakarta",
      period: "2026",
      desc: "Berpartisipasi dalam kegiatan Devfest 2026.",
      images: ["/assets/gdg2.png"],
    },
    {
      title: "Leader",
      place: "HSI Green Division",
      period: "2026",
      desc: "Berperan sebagai leader dalam sebuah komunitas lingkungan.",
      images: ["/assets/hsidg.png"],
    },
    {
      title: "Arabic MC",
      place: "SMP Mutiara Islam",
      period: "2026",
      desc: "Berperan sebagai MC dalam kegiatan pembukaan SMP Mutiara Islam.",
      images: ["/assets/mc.png"],
    },
    {
      title: "Speaker",
      place: "Panti Jompo Adi Yuswo",
      period: "2026",
      desc: "Berperan sebagai Speaker dalam kegiatan silaturahmi dengan PPSLU.",
      images: ["/assets/pantijompo.png"],
    },
    {
      title: "Ketua Kelas A",
      place: "HSI Boarding School",
      period: "2026",
      desc: "Menjadi Ketua Kelas dalam kegiatan pembelajaran.",
      images: ["/assets/pakketu.png"],
    },
  ],

  // Tambah project = tambah objek. Tidak ada batas jumlah. image = path di public/assets/projects/
  projects: [
    {
      name: "Mahkota Tahfidz",
      category: "Social Deduction Game",
      image: "/assets/mahkota-tahfidz.png",
      year: "2026",
      demo: "https://mahkota-tahfidz.up.railway.app/",
    },
    {
      name: "Slicing Hanasui",
      category: "Web Development",
      image: "/assets/slicing.png",
      year: "2026",
      demo: "https://faiz64muharram-lgtm.github.io/slicing-hanasui/",
    },
     {
      name: "Noname Production",
      category: "Desain Grafis",
      image: "/assets/noname.png",
      year: "2026",
      demo: "https://drive.google.com/drive/folders/1oTXQDpnwlXUv-YsPdLRpiHxFD7CnHqih?usp=sharing",
    },
    {
      name: "Diaz Snack",
      category: "Business Management",
      image: "/assets/noname.png",
      year: "2026",
      demo: "https://faiz64muharram-lgtm.github.io/Diaz/",
    },
    {
      name: "The last ward",
      category: "Horror Game",
      image: "/assets/thelastword.png",
      year: "2026",
      demo: "https://faiz64muharram-lgtm.github.io/Last-ward/",
    },
     {
      name: "RecipeFinder",
      category: "Web Development",
      image: "/assets/recipe-finder.png",
      year: "2026",
      demo: "https://faiz64muharram-lgtm.github.io/skl-2-finder-api-recipes/",
    },
    {
      name: "DIGITARA",
      category: "Animation  grafis",
      image: "/assets/animation.png",
      year: "2026",
      demo: "https://www.tiktok.com/@digitaraaa",
    },
     {
      name: "HSIPLASFREEGEN",
      category: "Komunitas lingkungan",
      image: "/assets/hsiplas.png",
      year: "2026",
      demo: "https://www.instagram.com/hsi.plasticfree/?__pwa=1#",
    },
  ],

  // Isi hanya yang dipakai; "#" atau kosong = tombol redup. Kunci tambahan otomatis ikut tampil.
  contact: {
    intro: "Punya ide? Ayo bikin sesuatu yang keren bareng",
    email: "faiz64muharram@gmail.com",
    tiktok: "https://www.tiktok.com/@faiz.i.d",
    github: "https://github.com/faiz64muharram-lgtm",
    instagram: "https://www.instagram.com/faiz.i.d/?__pwa=1#",
  },
};
