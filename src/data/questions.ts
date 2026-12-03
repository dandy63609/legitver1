import type {
  BilingualText,
  NarrativeEvent,
  SeasonBreakScript,
  SeasonNumber,
} from "@/types/legit";

export const SEASON_LABELS: Record<SeasonNumber, BilingualText> = {
  1: { id: "Musim 1: Akar", en: "Season 1: Roots" },
  2: { id: "Musim 2: Batang", en: "Season 2: Trunk" },
  3: { id: "Musim 3: Daun", en: "Season 3: Leaves" },
};

export const SEASON_BREAKS: Record<2 | 3, SeasonBreakScript> = {
  2: {
    nextSeason: 2,
    completedLabel: {
      id: "15 dari 45 peristiwa selesai",
      en: "15 of 45 events completed",
    },
    title: {
      id: "Akarmu sudah tertanam kuat",
      en: "Your roots have taken hold",
    },
    body: {
      id: 'Semester pertama berlalu. Pak Darmo menepuk potmu: "Akarnya kuat. Sekarang biarkan batangnya mencari jalannya sendiri." Musim berikutnya membawa lomba, magang, dan kasus pertamamu bersama Kak Raka dan Bu Laras.',
      en: 'Your first semester comes to a close. Pak Darmo taps your pot: "The roots are strong. Now let the trunk find its own direction." The next season brings competitions, internships, and your first real cases with Kak Raka and Bu Laras.',
    },
    cta: { id: "Lanjut ke Musim 2: Batang", en: "Continue to Season 2: Trunk" },
    backLabel: { id: "Kembali ke Peristiwa 15", en: "Back to Event 15" },
  },
  3: {
    nextSeason: 3,
    completedLabel: {
      id: "30 dari 45 peristiwa selesai",
      en: "30 of 45 events completed",
    },
    title: {
      id: "Batangmu berdiri tegak",
      en: "Your trunk stands upright",
    },
    body: {
      id: 'Pohonmu kini setinggi pinggang. "Tinggal daunnya," kata Pak Darmo. "Daun selalu menghadap ke arah yang paling ia sukai." Musim terakhir menghadirkan pilihan-pilihan besar menjelang lulus.',
      en: 'Your sapling now reaches waist height. "Only the leaves remain," says Pak Darmo. "Leaves always turn toward the light they prefer." The final season brings the defining choices before graduation.',
    },
    cta: { id: "Lanjut ke Musim 3: Daun", en: "Continue to Season 3: Leaves" },
    backLabel: { id: "Kembali ke Peristiwa 30", en: "Back to Event 30" },
  },
};

export const NARRATIVE_EVENTS: readonly NarrativeEvent[] = [
  // ================= MUSIM 1: AKAR (0..14) =================
  {
    index: 0,
    season: 1,
    title: { id: "Gerbang fakultas", en: "The faculty gate" },
    narrative: {
      id: 'Hari pertama kuliah, hujan turun deras. Sebelum kamu masuk, Pak Darmo, penjaga kebun kampus, menitipkan pot kecil berisi benih. "Rawat baik-baik. Benih ini tumbuh mengikuti pemiliknya." Tiba-tiba angin menerbangkan map pendaftaran milik mahasiswa baru di sebelahmu. Lembarannya berserakan di genangan air.',
      en: 'Rain pours on your first morning at law school. At the gate, campus gardener Pak Darmo hands you a small pot with a seed. "Care for it well. This seed grows after its owner." Suddenly, a gust scatters a freshman\'s registration folder into the puddles beside you.',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu memunguti lembarannya, lalu mengecek satu per satu apakah ada yang hilang atau luntur",
          en: "You gather every page and check one by one whether anything is missing or smudged",
        },
        dims: ["DOK", "INV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menenangkan dia yang mulai panik dan mengajaknya berbagi payung",
          en: "You calm them down as they panic and share your umbrella",
        },
        dims: ["SOS", "IMP"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menyarankan dia memotret semua berkas dan menyimpannya di cloud mulai sekarang",
          en: "You suggest photographing every document and backing it up to the cloud from now on",
        },
        dims: ["TEK", "STR"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menemaninya ke loket dan meminta petugas memberi waktu tambahan",
          en: "You walk them to the registration desk and ask the clerk for extra time",
        },
        dims: ["ADV", "BIS"],
      },
    ],
  },
  {
    index: 1,
    season: 1,
    title: { id: "Tantangan ospek", en: "Orientation challenge" },
    narrative: {
      id: "Kak Raka, ketua panitia ospek, mengumumkan tantangan: setiap kelompok harus mengumpulkan donasi buku sebanyak mungkin dalam tiga jam. Teman-teman sekelompokmu saling pandang, lalu menatapmu.",
      en: "Kak Raka, head of orientation, announces a challenge: each group must collect as many donated books as possible within three hours. Your teammates look around, then look straight at you.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu membagi tugas: siapa ke mana, target per orang, dan cara mencatat hasilnya",
          en: "You assign routes, individual targets, and a tally sheet to track every book",
        },
        dims: ["STR", "ANG"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu mendatangi pemilik kantin dan membujuknya ikut menyumbang",
          en: "You walk over to the canteen owners and persuade them to pitch in",
        },
        dims: ["ADV", "BIS"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu mencari tahu dulu perpustakaan desa mana yang paling kekurangan buku",
          en: "You first check which village reading rooms actually need books the most",
        },
        dims: ["SOS", "INV"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu membuat poster digital dan menyebarkannya ke grup alumni di luar negeri",
          en: "You design a quick digital flyer and share it with alumni groups abroad",
        },
        dims: ["TEK", "GLO"],
      },
    ],
  },
  {
    index: 2,
    season: 1,
    title: { id: "Malam pertama di kos", en: "First night at the boarding house" },
    narrative: {
      id: "Malam pertama di kos baru. Dari lorong terdengar dua penghuni lama bertengkar keras soal tagihan Wi-Fi yang membengkak. Pemilik kos sedang pulang kampung, dan suara mereka makin tinggi.",
      en: "On your first night at the boarding house, two senior tenants argue loudly in the hallway over an inflated Wi-Fi bill. The landlord is out of town and tempers are rising.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu keluar kamar dan meminta mereka bicara bergantian",
          en: "You step into the hall and ask them to speak one at a time",
        },
        dims: ["IMP", "KON"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu membuka grup kos dan menelusuri riwayat pembayaran bulan-bulan sebelumnya",
          en: "You open the house chat and trace the payment history from previous months",
        },
        dims: ["INV", "ANG"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu mengusulkan kesepakatan tertulis soal pembagian tagihan",
          en: "You propose a simple written agreement for splitting monthly bills",
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu membaca ulang perjanjian sewa dan mencari tahu hak penghuni kos",
          en: "You reread the rental terms and look up tenants' rights",
        },
        dims: ["ANL", "SOS"],
      },
    ],
  },
  {
    index: 3,
    season: 1,
    title: { id: "Kuliah pertama", en: "First lecture" },
    narrative: {
      id: 'Bu Laras, dosen Pengantar Ilmu Hukum, menulis satu kalimat di papan: "Apakah hukum yang tidak adil tetap harus ditaati?" Ia menoleh ke kelas. Hening. Matanya berhenti di barisanmu.',
      en: 'Bu Laras, your Introduction to Law lecturer, writes one line on the board: "Must an unjust law still be obeyed?" She turns to the quiet room, and her gaze stops on your row.',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mengangkat tangan dan menyampaikan pendapatmu dengan lantang",
          en: "You raise your hand and state your position firmly to the class",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menimbang kedua sisi dulu, lalu menjawab dengan hati-hati",
          en: "You weigh both arguments first, then give a measured answer",
        },
        dims: ["IMP", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu bertanya-tanya bagaimana negara lain menjawab soal ini",
          en: "You wonder how legal thinkers in other countries settled this question",
        },
        dims: ["GLO", "ANL"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu teringat orang-orang kecil yang paling dirugikan aturan yang tidak adil",
          en: "You think immediately of ordinary people hurt most by unfair rules",
        },
        dims: ["SOS", "KON"],
      },
    ],
  },
  {
    index: 4,
    season: 1,
    title: { id: "Warung Ibu Sum", en: "Ibu Sum's food stall" },
    narrative: {
      id: 'Ibu Sum, pemilik warung langgananmu, bercerita sambil menahan tangis. Warungnya akan digusur minggu depan karena "izinnya bermasalah". Ia menyodorkan setumpuk surat yang tidak ia mengerti.',
      en: 'Ibu Sum, owner of your regular campus food stall, holds back tears. Her stall faces eviction next week over "permit issues." She hands you a thick bundle of official letters she cannot decipher.',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu membaca setiap lembar dengan teliti, mencatat tanggal dan nomor suratnya",
          en: "You read every page carefully, logging each date and reference number",
        },
        dims: ["DOK", "INV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu berjanji mencarikan bantuan hukum gratis untuknya",
          en: "You promise to connect her with free legal aid right away",
        },
        dims: ["SOS", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu bertanya berapa kerugiannya kalau warung tutup sebulan",
          en: "You ask how much income she would lose if the stall closes for a month",
        },
        dims: ["ANG", "BIS"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu bertanya-tanya apakah keputusan itu sudah sesuai prosedur pemerintah",
          en: "You check whether the notice followed proper administrative procedure",
        },
        dims: ["STR", "IMP"],
      },
    ],
  },
  {
    index: 5,
    season: 1,
    title: { id: "Expo UKM", en: "Student club fair" },
    narrative: {
      id: "Lapangan kampus dipenuhi stan unit kegiatan mahasiswa. Musik, brosur, dan teriakan promosi bercampur jadi satu. Langkahmu berhenti di depan sebuah stan.",
      en: "The campus courtyard buzzes with student organization booths, music, and flyers. Your footsteps stop in front of one booth.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Stan debat. Dua orang sedang adu argumen panas, dan penonton bersorak",
          en: "The debate society, where two speakers trade sharp rebuttals before a cheering crowd",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "B",
        text: {
          id: "Stan klub model PBB. Semua orang berbicara bahasa Inggris dan bernegosiasi",
          en: "The Model UN club, where students negotiate resolutions in English",
        },
        dims: ["GLO", "BIS"],
      },
      {
        letter: "C",
        text: {
          id: "Stan legal tech yang memamerkan aplikasi konsultasi hukum buatan mahasiswa",
          en: "The legal-tech club showcasing a student-built legal consultation app",
        },
        dims: ["TEK", "ANL"],
      },
      {
        letter: "D",
        text: {
          id: "Stan klinik hukum yang membuka posko pengaduan warga",
          en: "The campus legal clinic running a community intake desk",
        },
        dims: ["SOS", "INV"],
      },
    ],
  },
  {
    index: 6,
    season: 1,
    title: { id: "Pukul sepuluh malam", en: "Ten o'clock at night" },
    narrative: {
      id: "Makalah kelompok harus dikumpulkan besok pagi. Pukul sepuluh malam, satu anggota belum mengirim bagiannya. Pesanmu hanya dibaca, tidak dibalas.",
      en: "Your group paper is due tomorrow morning. At 10 PM, one teammate still has not sent their section, leaving your messages on read.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mengerjakan bagiannya sendiri sambil merapikan format seluruh makalah",
          en: "You write the missing section yourself and clean up the entire paper's formatting",
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu meneleponnya terus sampai diangkat dan menagihnya dengan tegas",
          en: "You keep calling until they pick up and hold them firmly to their commitment",
        },
        dims: ["KON", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu bertanya ke teman-temannya. Jangan-jangan sesuatu terjadi padanya",
          en: "You check with their close friends in case something happened to them",
        },
        dims: ["INV", "SOS"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mengajak anggota lain membagi ulang tugas malam itu juga",
          en: "You rally the rest of the group to redistribute the remaining work fairly",
        },
        dims: ["BIS", "IMP"],
      },
    ],
  },
  {
    index: 7,
    season: 1,
    title: { id: "Rak paling belakang", en: "The back shelf" },
    narrative: {
      id: "Di rak paling belakang perpustakaan, kamu menemukan buku tua bersampul cokelat. Isinya catatan tangan seorang hakim tentang perkara-perkara yang pernah ia putus, lengkap dengan keraguannya.",
      en: "On the library's back shelf, you uncover an old brown-bound notebook: a retired judge's handwritten reflections on past verdicts, including every doubt they wrestled with.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu duduk dan membacanya sampai perpustakaan tutup",
          en: "You sit down and read through every entry until closing time",
        },
        dims: ["ANL", "IMP"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu memotret setiap halamannya agar tidak hilang dimakan usia",
          en: "You photograph every page so the fragile manuscript is preserved digitally",
        },
        dims: ["TEK", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu bertekad mencari tahu siapa hakim itu dan bagaimana akhir perkaranya",
          en: "You set out to identify the judge and find out how those cases ended",
        },
        dims: ["INV", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu membandingkannya dengan cara hakim di negara lain memutus perkara",
          en: "You compare the reasoning style with how judges decide cases abroad",
        },
        dims: ["GLO", "ANL"],
      },
    ],
  },
  {
    index: 8,
    season: 1,
    title: { id: "Uang kas angkatan", en: "Class treasury shortfall" },
    narrative: {
      id: "Bendahara angkatan panik. Uang kas Rp2 juta tidak cocok dengan catatan. Dalam hitungan menit, grup angkatan penuh tuduhan dan stiker marah.",
      en: "Your batch treasurer panics because Rp2 million in class funds does not match the ledger. Within minutes, the batch group chat erupts with accusations.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu meminta semua bukti transfer dan mencocokkannya satu per satu",
          en: "You collect every transfer receipt and reconcile them line by line",
        },
        dims: ["ANG", "INV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu mengingatkan semua orang agar tidak menuduh tanpa bukti",
          en: "You step into the chat to remind everyone not to accuse anyone without proof",
        },
        dims: ["IMP", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu mengusulkan cara pencatatan kas yang lebih tertib",
          en: "You propose a clearer, standardized ledger system for future collections",
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mengajak bendahara bicara berdua karena ia terlihat sangat tertekan",
          en: "You pull the treasurer aside privately because they look overwhelmed",
        },
        dims: ["SOS", "IMP"],
      },
    ],
  },
  {
    index: 9,
    season: 1,
    title: { id: "Telepon dari rumah", en: "Phone call from home" },
    narrative: {
      id: 'Ibumu menelepon. Tetangga di kampung terjerat pinjaman online, dan kini ditagih dengan ancaman serta foto yang disebar. "Kamu kan anak hukum," kata ibumu. "Tolong bantu, ya."',
      en: 'Your mother calls from home. A neighbor is trapped by an illegal online lender sending threats and circulating their photos. "You are a law student," your mom says. "Please help them."',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu meminta tangkapan layar semua pesan penagihan sebagai bukti",
          en: "You ask for screenshots of every threatening message as digital evidence",
        },
        dims: ["INV", "TEK"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menghitung ulang bunga dan denda yang ditagihkan",
          en: "You recalculate the interest rates and penalties being demanded",
        },
        dims: ["ANG", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menyusun kronologi dan langkah-langkah melapor ke OJK dan polisi",
          en: "You draft a clean chronology and step-by-step guide for filing OJK and police reports",
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menelepon tetanggamu langsung dan menguatkannya agar tidak takut",
          en: "You call your neighbor directly to reassure them so they do not panic",
        },
        dims: ["SOS", "KON"],
      },
    ],
  },
  {
    index: 10,
    season: 1,
    title: { id: "Rapat BEM", en: "Student council meeting" },
    narrative: {
      id: 'Kak Raka mengajakmu ke rapat BEM. Kampus berencana menaikkan uang kuliah, dan BEM harus menentukan sikap. "Kami butuh orang baru," katanya. "Kamu mau pegang bagian apa?"',
      en: 'Kak Raka invites you to a student council meeting. The university plans to raise tuition, and the council needs a response. "We need fresh hands," he says. "Which role do you want?"',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Berorasi di depan mahasiswa saat aksi",
          en: "Speaking on the microphone to rally students during the demonstration",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "B",
        text: {
          id: "Membedah laporan keuangan kampus: apakah kenaikannya wajar?",
          en: "Auditing the university's financial report to see if the hike is justified",
        },
        dims: ["ANG", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: "Menjadi juru runding yang bertemu pihak rektorat",
          en: "Serving as a negotiator meeting directly with university leadership",
        },
        dims: ["BIS", "IMP"],
      },
      {
        letter: "D",
        text: {
          id: "Membuat survei daring untuk mendata mahasiswa yang paling terdampak",
          en: "Building an online survey to document which students are hit hardest",
        },
        dims: ["SOS", "TEK"],
      },
    ],
  },
  {
    index: 11,
    season: 1,
    title: { id: "Sesi alumni", en: "Alumni Q&A session" },
    narrative: {
      id: "Seorang alumni yang kini bekerja di Jenewa membuka sesi tanya jawab daring. Kolom chat penuh. Kamu sempat mengetik satu pertanyaan.",
      en: "An alumnus now working in Geneva hosts an online Q&A. The chat box moves fast, and you get one question in.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: '"Seperti apa rasanya mewakili Indonesia di forum internasional?"',
          en: '"What is it like representing Indonesia in international forums?"',
        },
        dims: ["GLO", "ADV"],
      },
      {
        letter: "B",
        text: {
          id: '"Bagaimana teknologi mengubah pekerjaan hukum di Eropa?"',
          en: '"How is technology reshaping legal practice across Europe?"',
        },
        dims: ["TEK", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: '"Bagaimana cara membangun relasi dengan klien perusahaan besar?"',
          en: '"How do you build lasting relationships with major corporate clients?"',
        },
        dims: ["BIS", "ANG"],
      },
      {
        letter: "D",
        text: {
          id: '"Pernahkah Anda harus memutuskan sesuatu yang sulit secara netral?"',
          en: '"Have you ever had to make a difficult call while staying completely neutral?"',
        },
        dims: ["IMP", "STR"],
      },
    ],
  },
  {
    index: 12,
    season: 1,
    title: { id: "Malam sebelum UTS", en: "The night before midterms" },
    narrative: {
      id: "Nadia, teman sekosmu, menangis di depan pintu kamarmu. Laptopnya hilang dicuri dari ruang tamu kos. Padahal UTS besok pagi dan semua catatannya ada di sana.",
      en: "Your housemate Nadia stands crying at your door. Her laptop was stolen from the common room, and tomorrow's midterm notes were all inside.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu meminta pemilik kos membuka rekaman CCTV",
          en: "You ask the landlord immediately to review the CCTV footage",
        },
        dims: ["INV", "TEK"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menemaninya melapor dan mengurus surat keterangan kehilangan",
          en: "You go with her to file an official police loss report",
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu meminjamkan laptopmu dan menemaninya belajar sampai subuh",
          en: "You lend her your laptop and stay up studying with her until dawn",
        },
        dims: ["SOS", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mencari cara tercepat menggantinya: cicilan atau klaim asuransi",
          en: "You look up the fastest way to replace it via insurance claim or installment plan",
        },
        dims: ["ANG", "BIS"],
      },
    ],
  },
  {
    index: 13,
    season: 1,
    title: { id: "Tunas yang condong", en: "The leaning sprout" },
    narrative: {
      id: 'Benihmu sudah bertunas. Pak Darmo mengamati potmu lama sekali. "Tunasmu condong ke satu arah," katanya. "Ke mana kamu akan membiarkannya tumbuh?"',
      en: 'Your seed has sprouted. Pak Darmo studies your pot for a long moment. "Your sprout leans in one direction," he says. "Where will you let it grow?"',
    },
    options: [
      {
        letter: "A",
        text: {
          id: '"Ke arah matahari yang paling terik. Biar ia kuat."',
          en: '"Toward the sharpest sunlight, so it grows strong."',
        },
        dims: ["KON", "ADV"],
      },
      {
        letter: "B",
        text: {
          id: '"Lurus ke atas, rapi seperti yang seharusnya."',
          en: '"Straight upward, orderly and true to form."',
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: '"Ke arah orang-orang yang butuh tempat berteduh."',
          en: '"Toward the people who need shade and shelter."',
        },
        dims: ["SOS", "IMP"],
      },
      {
        letter: "D",
        text: {
          id: '"Ke arah yang belum pernah dijelajahi tanaman lain."',
          en: '"Toward open ground no other plant has explored yet."',
        },
        dims: ["INV", "GLO"],
      },
    ],
  },
  {
    index: 14,
    season: 1,
    title: { id: "Ujian lisan", en: "First oral exam" },
    narrative: {
      id: "Ujian lisan pertamamu. Dosen penguji membantah setiap jawabanmu dengan nada tinggi, sengaja menguji seberapa kuat kamu bertahan.",
      en: "In your first oral exam, the examiner challenges every answer in a sharp voice, testing whether you will fold under pressure.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu tetap tenang dan membalas dengan argumen yang lebih kuat",
          en: "You keep your composure and push back with a tighter counterargument",
        },
        dims: ["KON", "ADV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu meminta waktu sejenak untuk menimbang bantahannya dengan adil",
          en: "You pause briefly to weigh the objection fairly before responding",
        },
        dims: ["IMP", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menunjukkan pasal dan halaman buku yang menjadi dasar jawabanmu",
          en: "You cite the exact article and textbook page supporting your answer",
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu bertanya balik untuk memahami apa yang sebenarnya ingin diuji",
          en: "You ask a clarifying question to pinpoint the exact premise being tested",
        },
        dims: ["INV", "ANL"],
      },
    ],
  },

  // ================= MUSIM 2: BATANG (15..29) =================
  {
    index: 15,
    season: 2,
    title: { id: "Lomba peradilan semu", en: "National moot court" },
    narrative: {
      id: 'Timmu lolos ke lomba peradilan semu tingkat nasional. Pelatih membentangkan daftar peran di papan tulis. "Pilih yang paling kamu mau. Sisanya kita atur."',
      en: 'Your team qualifies for the national moot court competition. The coach writes the roles on the board: "Pick the one you want most. We will sort the rest."',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Advokat yang beradu argumen di ruang sidang",
          en: "Oralist advocate arguing directly in the courtroom",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "B",
        text: {
          id: "Majelis hakim yang memimpin sidang dan memutus perkara",
          en: "Panel judge presiding over hearings and authoring the verdict",
        },
        dims: ["IMP", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Penyusun berkas gugatan dan daftar bukti",
          en: "Drafter assembling the pleadings and evidentiary index",
        },
        dims: ["DOK", "ANL"],
      },
      {
        letter: "D",
        text: {
          id: "Peneliti yang menggali fakta kasus dari database putusan",
          en: "Researcher mining precedent databases for key case facts",
        },
        dims: ["INV", "TEK"],
      },
    ],
  },
  {
    index: 16,
    season: 2,
    title: { id: "Bus pulang", en: "The bus ride home" },
    narrative: {
      id: "Timmu kalah tipis di semifinal. Di bus pulang, tidak ada yang bicara. Hujan mengetuk kaca jendela.",
      en: "Your team loses narrowly in the semifinals. Nobody speaks on the bus ride home as rain taps against the windows.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu membuka catatan juri dan menyusun daftar perbaikan",
          en: "You open the judges' score sheets and draft a list of improvements",
        },
        dims: ["ANL", "DOK"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu mempertanyakan apakah penilaian juri sudah adil",
          en: "You scrutinize whether the scoring rubric was applied fairly",
        },
        dims: ["IMP", "KON"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu pindah duduk ke sebelah adik tingkat yang merasa paling bersalah",
          en: "You move seats to sit beside the junior teammate blaming themselves",
        },
        dims: ["SOS", "IMP"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu diam-diam mencari lomba berikutnya, kali ini yang internasional",
          en: "You quietly look up the next competition, aiming for an international moot",
        },
        dims: ["GLO", "ADV"],
      },
    ],
  },
  {
    index: 17,
    season: 2,
    title: { id: "Rahasia surat penggusuran", en: "Hidden flaw in the eviction order" },
    narrative: {
      id: "Kamu kembali memeriksa berkas Ibu Sum. Ternyata surat penggusurannya diterbitkan sebelum rapat warga digelar. Ada yang tidak beres.",
      en: "Re-reading Ibu Sum's file, you spot a major discrepancy: the eviction order was dated before the required neighborhood hearing even took place.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mendatangi warga yang hadir di rapat dan mengumpulkan kesaksian mereka",
          en: "You visit residents who attended the meeting and gather their statements",
        },
        dims: ["INV", "SOS"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu memeriksa apakah prosedur penerbitan surat itu sesuai aturan",
          en: "You verify whether the issuance sequence violated administrative procedure",
        },
        dims: ["STR", "IMP"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu membantu menyusun surat keberatan yang rapi dan tegas",
          en: "You help draft a structured, assertive formal objection letter",
        },
        dims: ["DOK", "ADV"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mengusulkan jalan tengah: relokasi ke tempat yang layak dengan ganti rugi",
          en: "You propose a practical compromise: proper relocation with fair compensation",
        },
        dims: ["BIS", "ANG"],
      },
    ],
  },
  {
    index: 18,
    season: 2,
    title: { id: "Tiga tawaran magang", en: "Internship offers arrive" },
    narrative: {
      id: "Libur semester tiba, dan tawaran magang masuk hampir bersamaan. Semuanya menarik, tapi kamu hanya bisa memilih satu.",
      en: "Semester break arrives and several internship offers land at once. All sound promising, but you can only accept one.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kantor advokat yang hampir setiap hari bersidang",
          en: "A litigation law firm appearing in court almost daily",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "B",
        text: {
          id: "Divisi legal sebuah bank besar",
          en: "The legal and compliance division of a major bank",
        },
        dims: ["STR", "ANG"],
      },
      {
        letter: "C",
        text: {
          id: "Kedutaan besar sebuah negara sahabat",
          en: "An embassy handling bilateral legal and consular affairs",
        },
        dims: ["GLO", "DOK"],
      },
      {
        letter: "D",
        text: {
          id: "Startup teknologi yang sedang naik daun",
          en: "A fast-growing technology startup",
        },
        dims: ["TEK", "BIS"],
      },
    ],
  },
  {
    index: 19,
    season: 2,
    title: { id: "Meja magang", en: "The internship desk" },
    narrative: {
      id: 'Hari pertama magang. Atasanmu meletakkan empat map di meja. "Kerjakan yang menurutmu paling menarik dulu." Tanganmu meraih:',
      en: 'On day one of your internship, your supervisor sets four folders on your desk. "Start with whichever interests you most." You reach for:',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Draf perjanjian kerja sama yang harus dicek pasal demi pasal",
          en: "A partnership agreement draft needing clause-by-clause review",
        },
        dims: ["DOK", "BIS"],
      },
      {
        letter: "B",
        text: {
          id: "Tumpukan putusan lama yang harus diriset untuk satu perkara",
          en: "A stack of past court decisions to research for a live case",
        },
        dims: ["ANL", "IMP"],
      },
      {
        letter: "C",
        text: {
          id: "Rekaman wawancara klien yang harus disusun jadi kronologi",
          en: "Client interview recordings to organize into a clear timeline",
        },
        dims: ["INV", "SOS"],
      },
      {
        letter: "D",
        text: {
          id: "Laporan keuangan perusahaan klien yang sedang dikejar para kreditur",
          en: "Financial statements of a distressed client pursued by creditors",
        },
        dims: ["ANG", "KON"],
      },
    ],
  },
  {
    index: 20,
    season: 2,
    title: { id: "Klien yang marah", en: "An angry client" },
    narrative: {
      id: "Seorang klien membanting map di ruang rapat. Mitra bisnisnya melanggar kontrak, dan ia rugi besar. Atasanmu melirikmu: bantu tangani.",
      en: "A client slams a folder on the meeting table after a business partner breaches their contract, causing steep losses. Your supervisor nods at you to help.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mencatat setiap poin keluhannya dan menelusuri isi kontraknya",
          en: "You log each complaint precisely and check the exact contract terms",
        },
        dims: ["DOK", "INV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menenangkannya, lalu menjelaskan langkah hukum yang bisa ditempuh",
          en: "You steady the room and walk them through their legal remedies",
        },
        dims: ["KON", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menghitung kerugian yang bisa dituntut",
          en: "You calculate the quantifiable damages that can be claimed",
        },
        dims: ["ANG", "BIS"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mengusulkan agar kedua pihak dipertemukan dulu sebelum menggugat",
          en: "You suggest bringing both sides to the table before filing suit",
        },
        dims: ["BIS", "IMP"],
      },
    ],
  },
  {
    index: 21,
    season: 2,
    title: { id: "Data bocor", en: "Campus data leak" },
    narrative: {
      id: "Aplikasi kampus mengalami kebocoran data. Nomor telepon dan alamat ribuan mahasiswa tersebar, dan mulai banyak telepon penipuan.",
      en: "A campus app suffers a data breach, leaking phone numbers and home addresses of thousands of students and triggering scam calls.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mencari tahu bagaimana kebocoran itu bisa terjadi",
          en: "You investigate how the technical breach occurred",
        },
        dims: ["TEK", "INV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menulis pernyataan sikap yang menuntut kampus bertanggung jawab",
          en: "You draft a public statement demanding accountability from the campus",
        },
        dims: ["ADV", "SOS"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu membaca UU Pelindungan Data Pribadi untuk tahu kewajiban kampus",
          en: "You read the Personal Data Protection Law to map the university's legal duties",
        },
        dims: ["ANL", "STR"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menghitung biaya sistem keamanan yang seharusnya dibeli kampus",
          en: "You estimate the security budget the campus should have allocated",
        },
        dims: ["TEK", "ANG"],
      },
    ],
  },
  {
    index: 22,
    season: 2,
    title: { id: "Ajakan Bu Laras", en: "Bu Laras's research offer" },
    narrative: {
      id: 'Bu Laras memanggilmu ke ruangannya. "Saya butuh asisten peneliti. Silakan pilih topik yang paling membuatmu penasaran."',
      en: 'Bu Laras calls you into her office. "I need a research assistant. Pick whichever topic sparks your curiosity most."',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Perbandingan aturan pelindungan data di negara-negara ASEAN",
          en: "Comparing data protection statutes across ASEAN countries",
        },
        dims: ["GLO", "TEK"],
      },
      {
        letter: "B",
        text: {
          id: "Efektivitas bantuan hukum gratis di desa-desa",
          en: "Evaluating free legal aid reach in rural villages",
        },
        dims: ["SOS", "INV"],
      },
      {
        letter: "C",
        text: {
          id: "Pola pertimbangan hakim dalam perkara korupsi",
          en: "Patterns in judicial reasoning across corruption verdicts",
        },
        dims: ["IMP", "ANL"],
      },
      {
        letter: "D",
        text: {
          id: "Dampak aturan pajak baru bagi UMKM",
          en: "The impact of new tax regulations on small businesses",
        },
        dims: ["ANG", "BIS"],
      },
    ],
  },
  {
    index: 23,
    season: 2,
    title: { id: "Ribut anggaran", en: "Budget deadlock" },
    narrative: {
      id: 'Dua divisi BEM berselisih soal anggaran acara tahunan. Rapat sudah tiga jam dan belum selesai. Kak Raka berbisik, "Tolong bantu, aku sudah buntu."',
      en: 'Two student council divisions clash over the annual event budget. Three hours in, Kak Raka whispers to you: "Please help, we are deadlocked."',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mendengarkan kedua divisi, lalu mengusulkan pembagian yang adil",
          en: "You hear both divisions out and propose an equitable split",
        },
        dims: ["IMP", "SOS"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu memeriksa rincian anggaran baris demi baris",
          en: "You audit both budget proposals line by line",
        },
        dims: ["ANG", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu merancang sistem pengajuan anggaran online untuk tahun depan",
          en: "You design a structured online budget-request workflow for next year",
        },
        dims: ["STR", "TEK"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu membela divisi yang menurutmu lebih masuk akal",
          en: "You back the division with the stronger case and argue their corner",
        },
        dims: ["ADV", "KON"],
      },
    ],
  },
  {
    index: 24,
    season: 2,
    title: { id: "Video viral", en: "A viral arrest video" },
    narrative: {
      id: "Video penangkapan seorang pejabat beredar di media sosial. Grup angkatan langsung ramai, ada yang membela, ada yang menghujat.",
      en: "A video of a public official's arrest goes viral. Your class chat splits instantly between fierce condemnation and skeptical defense.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu penasaran ke mana saja uang yang diduga dikorupsi itu mengalir",
          en: "You wonder where the allegedly embezzled funds actually flowed",
        },
        dims: ["INV", "ANG"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menunggu fakta lengkap sebelum berpendapat",
          en: "You hold off on taking sides until complete facts emerge",
        },
        dims: ["IMP", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menulis utas tentang dampak korupsi itu bagi warga",
          en: "You write a clear thread explaining how the corruption affects citizens",
        },
        dims: ["SOS", "ADV"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu membandingkannya dengan kasus serupa di negara lain",
          en: "You compare how similar public-integrity cases unfolded abroad",
        },
        dims: ["GLO", "ANL"],
      },
    ],
  },
  {
    index: 25,
    season: 2,
    title: { id: "Tawaran sponsor", en: "The controversial sponsor" },
    narrative: {
      id: "Sebuah perusahaan rokok menawarkan sponsor besar untuk acara angkatan. Jumlahnya cukup untuk menutup semua biaya. Rapat panitia terbelah dua.",
      en: "A tobacco company offers a sponsorship large enough to cover your entire annual event. The organizing committee splits right down the middle.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu menghitung apakah acara tetap bisa jalan tanpa sponsor itu",
          en: "You model whether the event budget still works without their money",
        },
        dims: ["ANG", "STR"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menolak dengan tegas karena bertentangan dengan nilai acara",
          en: "You firmly reject the offer because it clashes with the event's values",
        },
        dims: ["KON", "SOS"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu membaca kontrak sponsornya untuk mencari syarat tersembunyi",
          en: "You read the sponsorship agreement to spot hidden strings attached",
        },
        dims: ["DOK", "INV"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mencari sponsor pengganti dari perusahaan multinasional lain",
          en: "You pitch alternative multinational sponsors to replace the offer",
        },
        dims: ["BIS", "GLO"],
      },
    ],
  },
  {
    index: 26,
    season: 2,
    title: { id: "Delegasi ke Singapura", en: "Delegation to Singapore" },
    narrative: {
      id: "Kampus akan mengirim delegasi ke konferensi mahasiswa hukum se-Asia di Singapura. Pendaftaran tim dibuka hari ini.",
      en: "Your faculty is sending a delegation to an Asian law student conference in Singapore, and team sign-ups open today.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mendaftar sebagai pembicara",
          en: "You apply to represent the team as a speaker",
        },
        dims: ["GLO", "ADV"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu mengurus dokumen dan izin perjalanan seluruh delegasi",
          en: "You manage official letters, visas, and travel paperwork for the delegation",
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu mencari sponsor untuk biaya perjalanan",
          en: "You lead fundraising and sponsor outreach for travel costs",
        },
        dims: ["BIS", "ANG"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menyiapkan bahan riset dari balik layar",
          en: "You compile research briefs and digital reference decks behind the scenes",
        },
        dims: ["ANL", "TEK"],
      },
    ],
  },
  {
    index: 27,
    season: 2,
    title: { id: "Sidang terbuka", en: "Open courtroom" },
    narrative: {
      id: "Kamu menonton sidang terbuka di pengadilan negeri. Ruangan pengap dan penuh. Dari sekian banyak hal, satu yang paling menarik perhatianmu.",
      en: "You attend a crowded public trial at the District Court. Amid the heat and bustle, one detail holds your focus.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Cara pengacara mematahkan keterangan saksi",
          en: "How the lawyer dismantles a witness's inconsistent testimony",
        },
        dims: ["ADV", "INV"],
      },
      {
        letter: "B",
        text: {
          id: "Cara hakim menjaga sidang tetap tertib dan adil",
          en: "How the presiding judge keeps proceedings orderly and impartial",
        },
        dims: ["IMP", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Keluarga terdakwa yang menunggu di luar dengan wajah cemas",
          en: "The defendant's family waiting anxiously outside the courtroom doors",
        },
        dims: ["SOS", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Panitera yang mencatat setiap kata ke sistem e-court",
          en: "The court clerk logging every statement into the e-court system",
        },
        dims: ["DOK", "TEK"],
      },
    ],
  },
  {
    index: 28,
    season: 2,
    title: { id: "Presentasi akhir magang", en: "Final internship presentation" },
    narrative: {
      id: "Magangmu hampir selesai. Atasan memintamu mempresentasikan satu temuan di depan seluruh tim. Kamu memilih membahas:",
      en: "Your internship is wrapping up, and your supervisor asks you to present one key finding to the whole team. You choose:",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Celah dalam kontrak klien yang bisa merugikan miliaran rupiah",
          en: "A contract loophole that could cost a client billions of rupiah",
        },
        dims: ["DOK", "ANG"],
      },
      {
        letter: "B",
        text: {
          id: "Proses kerja kantor yang bisa dipercepat dengan sebuah aplikasi",
          en: "An internal workflow that a simple software tool could speed up",
        },
        dims: ["TEK", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Klien kecil yang menurutmu diperlakukan tidak adil",
          en: "A small client whose case reveals an unfair systemic gap",
        },
        dims: ["SOS", "IMP"],
      },
      {
        letter: "D",
        text: {
          id: "Strategi memenangkan perkara yang sedang berjalan",
          en: "A sharper litigation strategy for an active dispute",
        },
        dims: ["ADV", "KON"],
      },
    ],
  },
  {
    index: 29,
    season: 2,
    title: { id: "Ranting mana", en: "Which branch to keep" },
    narrative: {
      id: 'Pak Darmo sedang memangkas pohon di kebun. "Kalau semua ranting dibiarkan, pohon tidak akan kuat," katanya. "Kalau kamu, ranting mana yang dijaga?"',
      en: 'Pak Darmo trims a garden tree. "If every branch stays, the tree grows weak," he tells you. "Which branch would you keep?"',
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Ranting tertinggi yang berani menantang angin",
          en: "The highest branch facing straight into the wind",
        },
        dims: ["KON", "ADV"],
      },
      {
        letter: "B",
        text: {
          id: "Ranting yang tumbuh paling lurus dan rapi",
          en: "The straightest, most symmetrical branch",
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: "Ranting yang menjulur ke luar pagar, ke dunia di seberang",
          en: "The branch reaching past the garden fence into the wider world",
        },
        dims: ["GLO", "INV"],
      },
      {
        letter: "D",
        text: {
          id: "Ranting yang buahnya paling lebat",
          en: "The branch bearing the heaviest harvest",
        },
        dims: ["ANG", "BIS"],
      },
    ],
  },

  // ================= MUSIM 3: DAUN (30..44) =================
  {
    index: 30,
    season: 3,
    title: { id: "Dua surel", en: "Four inbox alerts" },
    narrative: {
      id: "Menjelang semester akhir, dua surel masuk di hari yang sama. Lalu dua lagi. Semuanya tawaran yang menarik, tapi kamu hanya bisa menerima satu.",
      en: "Near your final semester, four compelling opportunities arrive in your inbox on the same day. You can pursue only one.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Firma hukum korporat dengan gaji tinggi",
          en: "A high-paying corporate law firm associate offer",
        },
        dims: ["BIS", "ANG"],
      },
      {
        letter: "B",
        text: {
          id: "Lembaga bantuan hukum yang dananya pas-pasan",
          en: "A tight-budget legal aid institute defending local communities",
        },
        dims: ["SOS", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Pengumuman seleksi CPNS kejaksaan dan pengadilan",
          en: "Official civil service recruitment for prosecutors and judges",
        },
        dims: ["STR", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Posisi asisten peneliti di universitas luar negeri",
          en: "A research assistant fellowship at a university abroad",
        },
        dims: ["ANL", "GLO"],
      },
    ],
  },
  {
    index: 31,
    season: 3,
    title: { id: "Pabrik yang tutup", en: "The shuttered factory" },
    narrative: {
      id: "Kantormu menangani pabrik garmen yang tidak sanggup membayar gaji 500 buruh dan utang ke bank. Di depan gerbang, para buruh berkumpul.",
      en: "Your office handles a garment factory unable to pay 500 workers or service its bank loans. Workers gather outside the factory gates.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu menghitung aset yang masih bisa diselamatkan",
          en: "You inventory remaining company assets to see what value can be recovered",
        },
        dims: ["ANG", "DOK"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu memastikan hak-hak buruh dibayar lebih dulu",
          en: "You fight to ensure workers' unpaid wages are prioritized first",
        },
        dims: ["SOS", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu mempertemukan pemilik pabrik, bank, dan buruh untuk mencari kesepakatan",
          en: "You convene owners, banks, and labor reps to negotiate a settlement",
        },
        dims: ["IMP", "BIS"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menelusuri apakah ada direksi yang diam-diam memindahkan aset",
          en: "You investigate whether any directors quietly siphoned off assets",
        },
        dims: ["INV", "KON"],
      },
    ],
  },
  {
    index: 32,
    season: 3,
    title: { id: "Lagu yang dijiplak", en: "The copied song" },
    narrative: {
      id: "Teman SMA-mu membuat lagu yang viral. Seminggu kemudian, sebuah perusahaan besar memakai melodinya untuk iklan tanpa izin.",
      en: "Your high school friend writes a viral song. A week later, a major brand uses the exact melody in a commercial without permission.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu membantunya mendaftarkan hak cipta dan merek",
          en: "You help register their copyright and trademark filings properly",
        },
        dims: ["TEK", "DOK"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu mengumpulkan bukti digital penjiplakan",
          en: "You gather timestamped digital evidence of the infringement",
        },
        dims: ["INV", "TEK"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menyusun surat somasi yang tegas",
          en: "You draft a firm formal cease-and-desist notice",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu mengusulkan lisensi berbayar agar perusahaan itu membayar royalti",
          en: "You propose a commercial licensing deal so the brand pays royalties",
        },
        dims: ["BIS", "ANG"],
      },
    ],
  },
  {
    index: 33,
    season: 3,
    title: { id: "Rancangan perda", en: "Drafting a city bylaw" },
    narrative: {
      id: "Pemerintah kota meminta masukan mahasiswa untuk rancangan peraturan daerah tentang pedagang kaki lima. Kamu diminta ikut tim.",
      en: "The city government invites law students to review a draft local regulation on street vendors, and you join the working group.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu memeriksa pasal demi pasal agar tidak saling bertentangan",
          en: "You check article by article so no provisions contradict each other",
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu turun ke pasar menanyai pedagang apa yang mereka butuhkan",
          en: "You visit local markets to ask street vendors what they actually need",
        },
        dims: ["SOS", "INV"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu membandingkannya dengan aturan serupa di kota lain dan luar negeri",
          en: "You compare it against street-vending rules in other cities and countries",
        },
        dims: ["GLO", "ANL"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menghitung apakah retribusinya adil bagi penghasilan pedagang",
          en: "You calculate whether the proposed daily fee is fair relative to vendor earnings",
        },
        dims: ["ANG", "IMP"],
      },
    ],
  },
  {
    index: 34,
    season: 3,
    title: { id: "Batas tanah", en: "Inheritance boundary dispute" },
    narrative: {
      id: "Saat pulang kampung, ketua RT memintamu membantu. Dua keluarga bersengketa soal batas tanah warisan, dan hubungan mereka makin panas.",
      en: "Back in your hometown, the neighborhood head asks for help: two families are locked in a heated dispute over inherited land boundaries.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mengajak kedua keluarga duduk bersama mencari jalan tengah",
          en: "You invite both families to sit together and find a peaceful middle ground",
        },
        dims: ["IMP", "SOS"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu memeriksa sertifikat dan surat waris keduanya",
          en: "You examine both land certificates and inheritance deeds closely",
        },
        dims: ["DOK", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menelusuri riwayat tanah itu dari saksi-saksi lama",
          en: "You trace the plot's history by interviewing older neighbors",
        },
        dims: ["INV", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menjelaskan jalur pengadilan jika musyawarah gagal",
          en: "You lay out the formal court procedure if mediation fails",
        },
        dims: ["STR", "ADV"],
      },
    ],
  },
  {
    index: 35,
    season: 3,
    title: { id: "Pekerja migran", en: "Migrant workers abroad" },
    narrative: {
      id: "Sebuah organisasi internasional mencari relawan untuk membantu pekerja migran Indonesia yang ditahan majikan di luar negeri.",
      en: "An international organization seeks volunteers to assist Indonesian migrant workers whose documents were withheld by employers abroad.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mendaftar dan siap berangkat ke sana",
          en: "You sign up ready to travel and assist them on the ground",
        },
        dims: ["GLO", "SOS"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menawarkan diri menyusun panduan hukum untuk para pekerja",
          en: "You volunteer to write a clear legal-rights handbook for workers",
        },
        dims: ["DOK", "ANL"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu ingin membantu bernegosiasi dengan agen penyalur",
          en: "You step up to negotiate directly with the placement agencies",
        },
        dims: ["BIS", "KON"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu memilih menelusuri jaringan penyalur ilegalnya dari dalam negeri",
          en: "You focus on mapping the unlicensed recruitment network back home",
        },
        dims: ["INV", "STR"],
      },
    ],
  },
  {
    index: 36,
    season: 3,
    title: { id: "Pukul dua pagi", en: "Two in the morning" },
    narrative: {
      id: "Pukul dua pagi, kamu masih terjaga menatap langit-langit kamar. Ada satu hal yang membuatmu tidak bisa tidur.",
      en: "At 2 AM you are still wide awake staring at the ceiling. One lingering thought keeps your mind spinning.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Argumen untuk debat besok yang belum sempurna",
          en: "An argument for tomorrow's debate that still feels one step short",
        },
        dims: ["ADV", "ANL"],
      },
      {
        letter: "B",
        text: {
          id: "Satu salah ketik di dokumen yang sudah telanjur terkirim",
          en: "A single typo inside a formal document you already submitted",
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Nasib klien klinik hukum yang belum mendapat kepastian",
          en: "The unresolved fate of a legal-clinic client still waiting for relief",
        },
        dims: ["SOS", "IMP"],
      },
      {
        letter: "D",
        text: {
          id: "Ide bisnis legal tech yang baru saja terlintas",
          en: "A fresh legal-tech product idea that just clicked",
        },
        dims: ["TEK", "BIS"],
      },
    ],
  },
  {
    index: 37,
    season: 3,
    title: { id: "Wawancara beasiswa", en: "Scholarship interview" },
    narrative: {
      id: 'Pewawancara beasiswa menatapmu. "Satu pertanyaan terakhir. Masalah apa yang paling ingin kamu selesaikan?"',
      en: 'The scholarship interviewer leans forward. "One last question. Which problem do you most want to solve?"',
    },
    options: [
      {
        letter: "A",
        text: {
          id: '"Korupsi yang membuat uang rakyat hilang tanpa jejak."',
          en: '"Corruption that drains public funds without a trace."',
        },
        dims: ["INV", "ANG"],
      },
      {
        letter: "B",
        text: {
          id: '"Akses keadilan bagi warga yang tidak mampu."',
          en: '"Access to justice for low-income citizens."',
        },
        dims: ["SOS", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: '"Aturan yang tumpang tindih dan membingungkan."',
          en: '"Overlapping, inconsistent laws that confuse everyone."',
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "D",
        text: {
          id: '"Indonesia yang tertinggal dalam aturan teknologi."',
          en: '"Keeping Indonesia\'s legal framework ready for rapid technological change."',
        },
        dims: ["TEK", "GLO"],
      },
    ],
  },
  {
    index: 38,
    season: 3,
    title: { id: "Rapat memanas", en: "A heated partnership meeting" },
    narrative: {
      id: "Rapat kerja sama antara kampus dan sebuah perusahaan memanas. Kedua pihak saling menyalahkan. Tiba-tiba semua orang menoleh padamu.",
      en: "A partnership meeting between your faculty and a corporate sponsor turns tense as both sides trade blame. Suddenly everyone looks to you.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu mengambil alih dan mengembalikan diskusi ke pokok masalah",
          en: "You take the floor calmly and steer the discussion back to core facts",
        },
        dims: ["IMP", "STR"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu membela kepentingan kampus dengan tegas",
          en: "You stand firm and defend your faculty's position directly",
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menawarkan opsi yang menguntungkan kedua pihak",
          en: "You put forward a commercial option where both sides gain",
        },
        dims: ["BIS", "ANG"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu meminta jeda dan memeriksa ulang draf kesepakatannya",
          en: "You call a brief pause to re-check the exact wording of the agreement",
        },
        dims: ["DOK", "ANL"],
      },
    ],
  },
  {
    index: 39,
    season: 3,
    title: { id: "Kebun terancam", en: "The garden under threat" },
    narrative: {
      id: "Kabar buruk: kebun tempat Pak Darmo bekerja akan dibongkar untuk gedung parkir. Pak Darmo hanya tersenyum kecil, tapi matanya sedih.",
      en: "Bad news spreads: the campus garden Pak Darmo tends is slated for demolition to build a parking lot. He gives a quiet smile, though his eyes look heavy.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu menggalang petisi dan berbicara di depan rektor",
          en: "You organize a student petition and address the rector directly",
        },
        dims: ["ADV", "SOS"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu meneliti status lahan dan rencana tata ruang kampus",
          en: "You inspect the campus zoning plan and legal land status",
        },
        dims: ["ANL", "STR"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu mengusulkan desain gedung yang tetap menyisakan kebun",
          en: "You propose a compromise layout that saves the garden alongside parking",
        },
        dims: ["IMP", "BIS"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu membuat kampanye daring berisi data dampak lingkungannya",
          en: "You launch an online data campaign documenting the environmental impact",
        },
        dims: ["TEK", "INV"],
      },
    ],
  },
  {
    index: 40,
    season: 3,
    title: { id: "Enam bulan di Singapura", en: "Six months in Singapore" },
    narrative: {
      id: "Kamu ditawari magang enam bulan di firma internasional di Singapura. Syaratnya, skripsimu harus ditunda satu semester.",
      en: "You receive a six-month internship offer at an international law firm in Singapore, but accepting means delaying your thesis by one semester.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Kamu menerimanya. Pengalaman lintas negara itu berharga",
          en: "You accept. Cross-border legal exposure is worth an extra semester",
        },
        dims: ["GLO", "BIS"],
      },
      {
        letter: "B",
        text: {
          id: "Kamu menolak. Lulus tepat waktu sesuai rencana lebih penting",
          en: "You decline. Finishing on schedule according to plan comes first",
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: "Kamu menghitung untung-ruginya dengan teliti sebelum memutuskan",
          en: "You calculate every financial and career trade-off carefully before deciding",
        },
        dims: ["ANG", "ANL"],
      },
      {
        letter: "D",
        text: {
          id: "Kamu menggali informasi sebanyak mungkin tentang firma itu dulu",
          en: "You research the firm's actual culture and past interns thoroughly first",
        },
        dims: ["INV", "IMP"],
      },
    ],
  },
  {
    index: 41,
    season: 3,
    title: { id: "Sungai yang keruh", en: "The clouded river" },
    narrative: {
      id: "Sungai di kampung halamanmu berubah warna. Warga menduga pabrik di hulu membuang limbah. Kamu ingin terlibat.",
      en: "The river in your hometown turns murky, and residents suspect an upstream factory is dumping waste. You want to help.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Sebagai kuasa hukum warga yang menggugat pabrik",
          en: "As legal counsel representing residents in a lawsuit against the factory",
        },
        dims: ["ADV", "SOS"],
      },
      {
        letter: "B",
        text: {
          id: "Sebagai penyelidik yang mengumpulkan bukti pencemaran",
          en: "As an investigator gathering solid proof of pollution",
        },
        dims: ["INV", "KON"],
      },
      {
        letter: "C",
        text: {
          id: "Sebagai penengah yang mempertemukan warga dan pabrik",
          en: "As a neutral mediator bringing residents and factory managers to agree",
        },
        dims: ["IMP", "BIS"],
      },
      {
        letter: "D",
        text: {
          id: "Sebagai ahli yang menghitung nilai kerugian lingkungannya",
          en: "As an analyst quantifying the economic and ecological damages",
        },
        dims: ["ANG", "ANL"],
      },
    ],
  },
  {
    index: 42,
    season: 3,
    title: { id: "Wisuda Kak Raka", en: "Kak Raka's graduation" },
    narrative: {
      id: 'Kak Raka akhirnya wisuda. Sambil memegang toga, ia bertanya, "Kalau kamu lulus nanti, apa yang paling ingin kamu bawa dari kampus ini?"',
      en: 'Kak Raka finally graduates. Holding his mortarboard, he asks: "When it is your turn to graduate, what do you most want to carry from this campus?"',
    },
    options: [
      {
        letter: "A",
        text: {
          id: '"Keberanian untuk bicara."',
          en: '"The courage to speak up."',
        },
        dims: ["ADV", "KON"],
      },
      {
        letter: "B",
        text: {
          id: '"Kebiasaan bekerja rapi dan teliti."',
          en: '"The habit of working cleanly and precisely."',
        },
        dims: ["DOK", "STR"],
      },
      {
        letter: "C",
        text: {
          id: '"Rasa ingin tahu yang tidak pernah habis."',
          en: '"Curiosity that never runs dry."',
        },
        dims: ["ANL", "INV"],
      },
      {
        letter: "D",
        text: {
          id: '"Teman dan jaringan dari mana-mana."',
          en: '"Friends and connections reaching everywhere."',
        },
        dims: ["GLO", "BIS"],
      },
    ],
  },
  {
    index: 43,
    season: 3,
    title: { id: "Mimpi", en: "Ten years ahead" },
    narrative: {
      id: "Malam itu kamu bermimpi berdiri di depan sebuah gedung, sepuluh tahun dari sekarang. Kamu tahu itu tempat kerjamu.",
      en: "That night you dream of standing outside a building ten years from now. You know immediately it is where you work.",
    },
    options: [
      {
        letter: "A",
        text: {
          id: "Gedung pengadilan. Kamu duduk di kursi paling tengah",
          en: "A courthouse, where you sit at the center bench",
        },
        dims: ["IMP", "STR"],
      },
      {
        letter: "B",
        text: {
          id: "Kantor lembaga bantuan hukum yang ramai warga",
          en: "A bustling legal aid office filled with citizens seeking help",
        },
        dims: ["SOS", "ADV"],
      },
      {
        letter: "C",
        text: {
          id: "Menara kantor di pusat bisnis, dengan kontrak bernilai triliunan",
          en: "A financial-district tower handling trillion-rupiah transactions",
        },
        dims: ["BIS", "ANG"],
      },
      {
        letter: "D",
        text: {
          id: "Gedung kedutaan di negara yang jauh",
          en: "An embassy building in a distant country",
        },
        dims: ["GLO", "ADV"],
      },
    ],
  },
  {
    index: 44,
    season: 3,
    title: { id: "Di mana pohonmu ditanam", en: "Where your tree takes root" },
    narrative: {
      id: 'Pohonmu sudah besar dan siap dipindah ke tanah. Pak Darmo tersenyum. "Akan kamu tanam di mana?"',
      en: 'Your sapling has outgrown its pot and is ready for open ground. Pak Darmo smiles. "Where will you plant it?"',
    },
    options: [
      {
        letter: "A",
        text: {
          id: '"Di tengah alun-alun, supaya semua orang bisa berteduh."',
          en: '"In the town square, so everyone can rest in its shade."',
        },
        dims: ["SOS", "IMP"],
      },
      {
        letter: "B",
        text: {
          id: '"Di depan gedung yang megah dan tertata."',
          en: '"In front of a stately, orderly civic building."',
        },
        dims: ["STR", "DOK"],
      },
      {
        letter: "C",
        text: {
          id: '"Di lahan baru yang belum pernah ditanami siapa pun."',
          en: '"On open land nobody has ever planted before."',
        },
        dims: ["TEK", "INV"],
      },
      {
        letter: "D",
        text: {
          id: '"Di dekat pasar, supaya buahnya bermanfaat dan bernilai."',
          en: '"Near the market, where its harvest creates real value."',
        },
        dims: ["BIS", "ANG"],
      },
    ],
  },
] as const;

export const TOTAL_EVENTS = NARRATIVE_EVENTS.length;
