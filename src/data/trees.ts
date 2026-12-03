import type {
  BilingualText,
  CareerTreeProfile,
  DimensionCode,
  TrackId,
  TreeId,
} from "@/types/legit";

export const DIMENSION_ORDER: readonly DimensionCode[] = [
  "ADV",
  "ANL",
  "DOK",
  "KON",
  "SOS",
  "BIS",
  "STR",
  "IMP",
  "INV",
  "GLO",
  "TEK",
  "ANG",
] as const;

export const DIMENSION_LABELS: Record<DimensionCode, BilingualText> = {
  ADV: { id: "Advokasi & persuasi", en: "Advocacy & persuasion" },
  ANL: { id: "Analisis & riset", en: "Analysis & research" },
  DOK: { id: "Ketelitian dokumen", en: "Document precision" },
  KON: { id: "Ketahanan konflik", en: "Conflict resilience" },
  SOS: { id: "Keadilan sosial", en: "Social justice" },
  BIS: { id: "Bisnis & negosiasi", en: "Business & negotiation" },
  STR: { id: "Struktur institusi", en: "Institutional structure" },
  IMP: { id: "Penilaian imparsial", en: "Impartial judgment" },
  INV: { id: "Investigasi fakta", en: "Fact investigation" },
  GLO: { id: "Wawasan global", en: "Global outlook" },
  TEK: { id: "Teknologi & inovasi", en: "Technology & innovation" },
  ANG: { id: "Angka & keuangan", en: "Numbers & finance" },
};

export const PARENT_CLUSTER_ORDER: readonly TrackId[] = [
  "advokat",
  "corporate",
  "notaris",
  "jaksa_hakim",
  "akademisi",
] as const;

export const PARENT_CLUSTER_LABELS: Record<TrackId, BilingualText> = {
  advokat: { id: "Litigasi & Advokasi", en: "Litigation & Advocacy" },
  corporate: {
    id: "Korporasi, Bisnis & Keuangan",
    en: "Corporate, Business & Finance",
  },
  notaris: {
    id: "Kenotariatan, Regulasi & Kepatuhan",
    en: "Notarial, Regulation & Compliance",
  },
  jaksa_hakim: {
    id: "Peradilan & Penegakan Hukum",
    en: "Judiciary & Law Enforcement",
  },
  akademisi: {
    id: "Akademik, Riset & Global",
    en: "Academia, Research & Global",
  },
};

export const CAREER_TREES: readonly CareerTreeProfile[] = [
  {
    id: "jati",
    plateNumber: "01",
    scientificName: "Tectona grandis",
    treeName: { id: "Pohon Jati", en: "Teak Tree (Jati)" },
    profession: { id: "Advokat litigasi", en: "Litigation advocate" },
    shortHubLabel: { id: "Advokat", en: "Litigation" },
    oneLineRole: {
      id: "Membela klien dan beradu argumen langsung di ruang sidang.",
      en: "Defends clients and argues cases directly in the courtroom.",
    },
    parentCluster: "advokat",
    vector: [5, 3, 3, 5, 3, 3, 2, 2, 4, 2, 2, 2],
    meaning: {
      id: "Jati tumbuh kokoh dan tahan di segala cuaca. Seperti advokat litigasi, kamu kuat menghadapi tekanan dan tidak mudah tumbang saat dibantah.",
      en: "Teak grows sturdy through harsh seasons. Like a litigation advocate, you hold firm under pressure and stay composed when challenged.",
    },
    strengths: {
      id: [
        "Berani berbicara dan mempertahankan posisi",
        "Cepat menemukan celah dalam argumen lawan",
        "Tetap tenang di bawah tekanan persidangan",
      ],
      en: [
        "Speaks clearly and defends a legal position with conviction",
        "Spots gaps in opposing arguments quickly",
        "Stays steady under courtroom pressure",
      ],
    },
    watchOuts: {
      id: [
        "Bisa sulit mengalah, bahkan di luar ruang sidang",
        "Mudah bosan dengan pekerjaan dokumen yang panjang",
      ],
      en: [
        "Can find it hard to step back outside formal debates",
        "Loses patience during repetitive long-form paperwork",
      ],
    },
    careTips: {
      id: [
        "Ikut lomba peradilan semu (moot court) dan debat hukum",
        "Ambil mata kuliah hukum acara pidana dan perdata dengan serius",
        "Magang di kantor advokat yang sering bersidang",
      ],
      en: [
        "Join moot court competitions and legal debate teams",
        "Focus closely on criminal and civil procedural law courses",
        "Intern at an active litigation law firm",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Ikut Pendidikan Khusus Profesi Advokat (PKPA) dan lulus Ujian Profesi Advokat",
        "Magang minimal 2 tahun berturut-turut di kantor advokat",
        "Diangkat organisasi advokat dan disumpah di Pengadilan Tinggi",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Complete PKPA advocate training and pass the Advocate Bar Exam (UPA)",
        "Complete at least 2 consecutive years of law firm apprenticeship",
        "Receive bar admission and take the High Court oath",
      ],
    },
    neighbors: ["ulin", "kayu_manis"],
  },
  {
    id: "ulin",
    plateNumber: "02",
    scientificName: "Eusideroxylon zwageri",
    treeName: { id: "Pohon Ulin", en: "Ironwood Tree (Ulin)" },
    profession: { id: "Jaksa", en: "Public prosecutor" },
    shortHubLabel: { id: "Jaksa", en: "Prosecutor" },
    oneLineRole: {
      id: "Menuntut perkara pidana dan menegakkan aturan demi kepentingan umum.",
      en: "Prosecutes criminal cases and enforces the law for the public interest.",
    },
    parentCluster: "jaksa_hakim",
    vector: [5, 3, 3, 5, 3, 1, 5, 3, 4, 2, 2, 2],
    meaning: {
      id: "Ulin dijuluki kayu besi: keras, teguh, dan awet puluhan tahun. Seperti jaksa, kamu tegas menegakkan aturan atas nama kepentingan umum.",
      en: "Ulin is known as ironwood: dense, steadfast, and built to endure. Like a public prosecutor, you enforce the law firmly on behalf of the public interest.",
    },
    strengths: {
      id: [
        "Tegas dan konsisten pada aturan",
        "Berani berhadapan dengan pihak yang konfrontatif",
        "Nyaman di institusi dengan jenjang yang jelas",
      ],
      en: [
        "Firm and consistent in applying legal standards",
        "Willing to confront adversarial parties directly",
        "Comfortable inside structured public institutions",
      ],
    },
    watchOuts: {
      id: [
        "Bisa terlihat kaku bagi orang lain",
        "Kurang sabar dengan proses yang berbelit",
      ],
      en: [
        "Can come across as overly rigid to peers",
        "Grows impatient with drawn-out informal discussions",
      ],
    },
    careTips: {
      id: [
        "Dalami hukum pidana khusus seperti korupsi dan pencucian uang",
        "Ikut moot court pidana sebagai tim penuntut umum",
        "Pantau jadwal seleksi CPNS Kejaksaan sejak semester akhir",
      ],
      en: [
        "Study special criminal law such as anti-corruption and money laundering",
        "Compete in criminal moot court as the prosecution team",
        "Track Attorney General Office (Kejaksaan RI) CPNS recruitment early",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Lulus seleksi CPNS Kejaksaan RI (formasi calon jaksa)",
        "Ikut Pendidikan dan Pelatihan Pembentukan Jaksa (PPPJ)",
        "Diangkat dan disumpah sebagai jaksa",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Pass Kejaksaan RI civil service selection for prosecutor candidates",
        "Complete Prosecutor Formation Training (PPPJ)",
        "Be appointed and sworn in as a public prosecutor",
      ],
    },
    neighbors: ["jati", "kayu_manis"],
  },
  {
    id: "trembesi",
    plateNumber: "03",
    scientificName: "Samanea saman",
    treeName: { id: "Pohon Trembesi", en: "Rain Tree (Trembesi)" },
    profession: { id: "Hakim", en: "Judge" },
    shortHubLabel: { id: "Hakim", en: "Judge" },
    oneLineRole: {
      id: "Menimbang fakta kedua pihak secara netral lalu memutus perkara.",
      en: "Weighs both sides impartially and renders binding court judgments.",
    },
    parentCluster: "jaksa_hakim",
    vector: [2, 4, 4, 4, 3, 1, 5, 5, 3, 2, 2, 2],
    meaning: {
      id: "Tajuk trembesi melebar luas dan menaungi siapa pun di bawahnya tanpa memilih. Seperti hakim, kamu ingin berdiri netral dan adil bagi semua pihak.",
      en: "The rain tree spreads a wide canopy that shelters everyone equally. Like a judge, you aim to stay impartial and weigh every side fairly.",
    },
    strengths: {
      id: [
        "Adil dan sabar mendengarkan kedua pihak",
        "Tenang saat mengambil keputusan berat",
        "Teliti membaca fakta dan bukti",
      ],
      en: [
        "Listens patiently and neutrally to opposing sides",
        "Stays calm when making weighty decisions",
        "Reads evidentiary records and facts carefully",
      ],
    },
    watchOuts: {
      id: [
        "Bisa lama memutuskan hal-hal kecil",
        "Kadang terlihat berjarak dengan orang lain",
      ],
      en: [
        "Can deliberate too long on minor everyday decisions",
        "Sometimes appears emotionally distant to teammates",
      ],
    },
    careTips: {
      id: [
        "Biasakan membaca dan meringkas putusan pengadilan",
        "Ikut kegiatan eksaminasi atau anotasi putusan",
        "Hadiri sidang terbuka untuk umum di pengadilan negeri",
      ],
      en: [
        "Practice reading and summarizing real court judgments",
        "Join judgment annotation or case examination workshops",
        "Observe public trials at your local District Court",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Lulus seleksi calon hakim yang dibuka Mahkamah Agung",
        "Ikut pendidikan dan pelatihan calon hakim terpadu",
        "Diangkat sebagai hakim di lingkungan peradilan",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Pass the Supreme Court judicial candidate selection",
        "Complete integrated judicial candidate education and training",
        "Be appointed as a judge within the Indonesian judiciary",
      ],
    },
    neighbors: ["kenari", "ketapang"],
  },
  {
    id: "bakau",
    plateNumber: "04",
    scientificName: "Rhizophora apiculata",
    treeName: { id: "Pohon Bakau", en: "Mangrove Tree (Bakau)" },
    profession: { id: "Pegiat LBH / NGO", en: "Legal aid & NGO advocate" },
    shortHubLabel: { id: "LBH / NGO", en: "Legal Aid" },
    oneLineRole: {
      id: "Mendampingi masyarakat rentan dan mengadvokasi keadilan sosial.",
      en: "Represents vulnerable communities and drives public-interest advocacy.",
    },
    parentCluster: "advokat",
    vector: [4, 3, 2, 4, 5, 1, 2, 3, 3, 2, 2, 1],
    meaning: {
      id: "Akar bakau menahan ombak dan melindungi kampung pesisir di belakangnya. Seperti pegiat bantuan hukum, kamu ingin melindungi mereka yang paling rentan.",
      en: "Mangrove roots break the tide to protect coastal communities behind them. Like a legal aid advocate, you stand up for vulnerable people.",
    },
    strengths: {
      id: [
        "Empati besar pada kelompok rentan",
        "Berani bersuara untuk orang lain",
        "Tahan bekerja dengan sumber daya terbatas",
      ],
      en: [
        "Deep empathy for underrepresented communities",
        "Courage to speak up for people without institutional backing",
        "Resourceful even when budgets and staffing are tight",
      ],
    },
    watchOuts: {
      id: [
        "Mudah lelah karena terlalu memikirkan orang lain",
        "Kurang tertarik pada urusan bisnis dan angka",
      ],
      en: [
        "Risk of burnout from carrying clients' burdens home",
        "Lower interest in commercial finance and balance sheets",
      ],
    },
    careTips: {
      id: [
        "Jadi relawan di klinik hukum kampus atau LBH",
        "Ikut penyuluhan hukum ke desa atau komunitas",
        "Pelajari isu HAM, agraria, dan perlindungan konsumen",
      ],
      en: [
        "Volunteer at your faculty legal clinic or a local LBH",
        "Join community legal literacy and outreach programs",
        "Study human rights, agrarian law, and consumer protection",
      ],
    },
    careerPath: {
      id: [
        "Mulai sebagai relawan atau paralegal di LBH atau NGO",
        "Lulus S1 Hukum",
        "Ikut PKPA dan ujian advokat agar bisa beracara mendampingi klien",
        "Bergabung sebagai advokat atau staf advokasi di lembaga bantuan hukum",
      ],
      en: [
        "Start as a student volunteer or paralegal at an LBH or NGO",
        "Graduate with a Bachelor of Laws (S.H.)",
        "Complete PKPA and the Advocate Bar Exam to represent clients in court",
        "Join a legal aid institute or public-interest advocacy organization",
      ],
    },
    neighbors: ["jati", "ketapang"],
  },
  {
    id: "mahoni",
    plateNumber: "05",
    scientificName: "Swietenia mahagoni",
    treeName: { id: "Pohon Mahoni", en: "Mahogany Tree (Mahoni)" },
    profession: {
      id: "Konsultan hukum korporat",
      en: "Corporate legal consultant",
    },
    shortHubLabel: { id: "Korporat", en: "Corporate" },
    oneLineRole: {
      id: "Menyusun struktur transaksi besar, M&A, dan kontrak bisnis strategis.",
      en: "Structures major commercial deals, M&A, and strategic business contracts.",
    },
    parentCluster: "corporate",
    vector: [3, 3, 4, 3, 1, 5, 3, 2, 2, 4, 3, 4],
    meaning: {
      id: "Mahoni tumbuh cepat dan kayunya bernilai tinggi. Seperti konsultan korporat, kamu senang bekerja cepat dalam transaksi besar yang bernilai.",
      en: "Mahogany grows briskly into prized timber. Like a corporate lawyer, you thrive in fast-moving commercial transactions of high value.",
    },
    strengths: {
      id: [
        "Pandai bernegosiasi dan mencari solusi menang-menang",
        "Cepat memahami angka dan risiko bisnis",
        "Rapi menyusun dan meninjau kontrak",
      ],
      en: [
        "Skilled at structuring win-win commercial negotiations",
        "Grasps business numbers and deal risk quickly",
        "Disciplined when drafting and reviewing complex contracts",
      ],
    },
    watchOuts: {
      id: [
        "Kurang bersemangat pada perkara tanpa nilai bisnis",
        "Perlu menjaga keseimbangan hidup saat jam kerja panjang",
      ],
      en: [
        "Less engaged by disputes with no commercial stake",
        "Needs clear boundaries during intensive deal hours",
      ],
    },
    careTips: {
      id: [
        "Ambil mata kuliah hukum perusahaan, kontrak, dan pasar modal",
        "Ikut lomba legal drafting kontrak atau due diligence",
        "Latih bahasa Inggris hukum untuk dokumen transaksi",
      ],
      en: [
        "Take corporate law, contract law, and capital markets electives",
        "Compete in contract drafting and legal due diligence contests",
        "Build strong legal English for cross-border deal documents",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Bergabung sebagai associate di firma hukum korporat",
        "Ikut PKPA dan ujian advokat (umumnya diminta firma)",
        "Untuk pasar modal: terdaftar sebagai konsultan hukum pasar modal (HKHPM dan OJK)",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Join a corporate law firm as a junior associate",
        "Complete PKPA and Advocate Bar Exam (commonly expected by firms)",
        "For capital markets: register with HKHPM and OJK as a capital market legal consultant",
      ],
    },
    neighbors: ["mangga", "gaharu"],
  },
  {
    id: "mangga",
    plateNumber: "06",
    scientificName: "Mangifera indica",
    treeName: { id: "Pohon Mangga", en: "Mango Tree (Mangga)" },
    profession: {
      id: "In-house counsel (legal perusahaan)",
      en: "In-house legal counsel",
    },
    shortHubLabel: { id: "In-House", en: "In-House" },
    oneLineRole: {
      id: "Menjaga operasional bisnis harian perusahaan tetap aman secara hukum.",
      en: "Guides daily business operations and manages internal legal risk.",
    },
    parentCluster: "corporate",
    vector: [3, 3, 4, 2, 2, 4, 4, 3, 2, 3, 3, 3],
    meaning: {
      id: "Mangga berbuah rutin setiap musim untuk rumah yang menanamnya. Seperti in-house counsel, kamu memberi manfaat stabil bagi satu organisasi dari dalam.",
      en: "A mango tree yields steadily each season for the household it belongs to. Like an in-house counsel, you provide reliable legal guidance from inside one company.",
    },
    strengths: {
      id: [
        "Menyeimbangkan kepentingan hukum dan bisnis",
        "Nyaman dengan ritme kerja yang stabil",
        "Mudah bekerja sama dengan banyak divisi",
      ],
      en: [
        "Balances legal safeguards with practical business goals",
        "Thrives in a steady, sustainable work rhythm",
        "Collaborates smoothly across non-legal teams",
      ],
    },
    watchOuts: {
      id: [
        "Bisa merasa kurang tertantang oleh pekerjaan rutin",
        "Kadang terjepit antara aturan dan target bisnis",
      ],
      en: [
        "Can feel under-stimulated during routine contract cycles",
        "Must navigate tension between compliance and commercial targets",
      ],
    },
    careTips: {
      id: [
        "Pelajari hukum ketenagakerjaan, kontrak, dan kepatuhan",
        "Magang di divisi legal perusahaan",
        "Kenali cara kerja bisnis: keuangan dasar, operasional, pemasaran",
      ],
      en: [
        "Study employment law, commercial contracts, and corporate compliance",
        "Intern inside a company's legal department",
        "Learn practical business fundamentals: finance, operations, and marketing",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Mulai sebagai legal staff atau legal officer di perusahaan",
        "Naik menjadi legal manager atau head of legal",
        "Opsional: lisensi advokat untuk memperluas peran",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Start as a legal staff or legal officer inside a company",
        "Progress to legal manager or head of legal",
        "Optional: earn an advocate license to broaden your remit",
      ],
    },
    neighbors: ["mahoni", "cendana"],
  },
  {
    id: "cemara",
    plateNumber: "07",
    scientificName: "Casuarina equisetifolia",
    treeName: { id: "Pohon Cemara", en: "Casuarina Tree (Cemara)" },
    profession: { id: "Notaris / PPAT", en: "Notary & Land Deed Official" },
    shortHubLabel: { id: "Notaris / PPAT", en: "Notary" },
    oneLineRole: {
      id: "Membuat akta otentik properti dan badan usaha dengan ketelitian tinggi.",
      en: "Drafts authentic property and corporate deeds with exact legal precision.",
    },
    parentCluster: "notaris",
    vector: [1, 3, 5, 2, 2, 3, 4, 4, 2, 1, 2, 3],
    meaning: {
      id: "Cemara tumbuh rapi, simetris, dan teratur dari ujung ke ujung. Seperti notaris, kamu menjaga setiap kata dalam akta tetap tepat dan tertib.",
      en: "Casuarina grows symmetrical and orderly from base to tip. Like a notary, you keep every clause in an authentic deed exact and compliant.",
    },
    strengths: {
      id: [
        "Sangat teliti terhadap detail",
        "Tertib dan konsisten mengikuti prosedur",
        "Mudah dipercaya klien",
      ],
      en: [
        "Exceptional eye for textual and procedural detail",
        "Orderly and dependable with formal requirements",
        "Earns client trust through calm neutrality",
      ],
    },
    watchOuts: {
      id: [
        "Kurang nyaman dengan situasi serba mendadak",
        "Cenderung menghindari konflik terbuka",
      ],
      en: [
        "Uncomfortable with last-minute chaotic changes",
        "Prefers avoiding open confrontation",
      ],
    },
    careTips: {
      id: [
        "Dalami hukum perdata, waris, dan agraria",
        "Latih penulisan dokumen yang presisi",
        "Cari tahu program Magister Kenotariatan",
      ],
      en: [
        "Build deep mastery in civil, inheritance, and agrarian law",
        "Practice writing exact, unambiguous legal instruments",
        "Research Master of Notary (M.Kn.) university programs",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum lalu Magister Kenotariatan",
        "Magang minimal 24 bulan berturut-turut di kantor notaris",
        "Lulus ujian dari organisasi notaris",
        "Diangkat Menteri Hukum; untuk PPAT, lulus ujian PPAT dari Kementerian ATR/BPN",
      ],
      en: [
        "Graduate with S.H. followed by a Master of Notary (M.Kn.)",
        "Complete at least 24 consecutive months of notary apprenticeship",
        "Pass the Indonesian Notary Association competency exam",
        "Receive appointment from the Ministry of Law; pass ATR/BPN exam for PPAT",
      ],
    },
    neighbors: ["pinus", "cendana"],
  },
  {
    id: "pinus",
    plateNumber: "08",
    scientificName: "Pinus merkusii",
    treeName: { id: "Pohon Pinus", en: "Sumatran Pine (Pinus)" },
    profession: {
      id: "Perancang peraturan (legal drafter)",
      en: "Legislative & regulatory drafter",
    },
    shortHubLabel: { id: "Legal Drafter", en: "Drafter" },
    oneLineRole: {
      id: "Merancang naskah undang-undang, peraturan daerah, dan kebijakan publik.",
      en: "Drafts statutes, regulations, and structured public policy frameworks.",
    },
    parentCluster: "notaris",
    vector: [2, 4, 5, 2, 3, 1, 5, 3, 2, 2, 2, 1],
    meaning: {
      id: "Pinus tumbuh tegak lurus dengan cabang tersusun bertingkat. Seperti perancang peraturan, kamu menyusun aturan pasal demi pasal secara sistematis.",
      en: "Sumatran pine grows straight upward with cleanly tiered branches. Like a legal drafter, you structure statutes article by article with precision.",
    },
    strengths: {
      id: [
        "Bahasa yang presisi dan sistematis",
        "Paham struktur dan hierarki aturan",
        "Sabar merevisi sampai sempurna",
      ],
      en: [
        "Writes clear, exact, and structured statutory language",
        "Understands regulatory hierarchies and cross-references",
        "Patiently revises drafts until contradictions disappear",
      ],
    },
    watchOuts: {
      id: [
        "Cenderung perfeksionis",
        "Kurang suka tampil di depan umum",
      ],
      en: [
        "Can lean toward perfectionism on minor phrasing",
        "Less interested in public spotlight roles",
      ],
    },
    careTips: {
      id: [
        "Ikut pelatihan legal drafting peraturan",
        "Pelajari UU Pembentukan Peraturan Perundang-undangan",
        "Magang di biro hukum kementerian, pemda, atau DPR/DPRD",
      ],
      en: [
        "Join legislative and regulatory drafting workshops",
        "Master Indonesia's Law on Lawmaking (UU PPP)",
        "Intern at a ministry legal bureau, local government, or parliament",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Lulus seleksi CPNS di instansi pemerintah",
        "Diangkat dalam jabatan fungsional Perancang Peraturan Perundang-undangan",
        "Ikut diklat perancang dan naik jenjang jabatan",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Pass civil service (CPNS) selection at a government agency",
        "Be appointed as a Functional Legislative Drafter",
        "Complete statutory drafting training and advance through functional ranks",
      ],
    },
    neighbors: ["cemara", "kenari"],
  },
  {
    id: "kenari",
    plateNumber: "09",
    scientificName: "Canarium indicum",
    treeName: { id: "Pohon Kenari", en: "Canarium Tree (Kenari)" },
    profession: {
      id: "Akademisi / peneliti hukum",
      en: "Legal academic & researcher",
    },
    shortHubLabel: { id: "Akademisi", en: "Academic" },
    oneLineRole: {
      id: "Meneliti doktrin hukum mendalam, menulis jurnal, dan mengajar mahasiswa.",
      en: "Conducts deep legal research, publishes scholarship, and teaches law.",
    },
    parentCluster: "akademisi",
    vector: [3, 5, 3, 2, 3, 1, 2, 4, 3, 3, 2, 2],
    meaning: {
      id: "Biji kenari berbentuk seperti otak dan butuh waktu lama untuk matang. Seperti akademisi, kamu senang berpikir mendalam dan sabar meneliti.",
      en: "Canarium seeds take patience to mature and resemble a calm, structured mind. Like a legal academic, you enjoy deep inquiry and thoughtful research.",
    },
    strengths: {
      id: [
        "Rasa ingin tahu yang besar",
        "Analisis yang mendalam dan kritis",
        "Senang menulis dan berbagi ilmu",
      ],
      en: [
        "Deep intellectual curiosity about why rules work or fail",
        "Rigorous, critical doctrinal and empirical analysis",
        "Enjoys writing, teaching, and clarifying complex ideas",
      ],
    },
    watchOuts: {
      id: [
        "Bisa terlalu lama berkutat di teori",
        "Sulit berhenti riset dan mulai menulis",
      ],
      en: [
        "Can spend too long in theory before testing practical impact",
        "Finds it hard to stop researching and ship the first draft",
      ],
    },
    careTips: {
      id: [
        "Jadi asisten dosen atau asisten peneliti",
        "Ikut lomba karya tulis ilmiah dan tulis di jurnal mahasiswa",
        "Jaga IPK dan kemampuan bahasa Inggris untuk beasiswa S2",
      ],
      en: [
        "Work as a lecturer assistant or faculty research assistant",
        "Enter legal essay competitions and publish in student law journals",
        "Maintain strong GPA and academic English for master's scholarships",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum dengan IPK baik",
        "Lanjut S2 (syarat minimal menjadi dosen)",
        "Melamar sebagai dosen atau peneliti di kampus atau lembaga riset",
        "Membangun jabatan akademik lewat penelitian dan publikasi",
      ],
      en: [
        "Graduate with a strong S.H. GPA",
        "Complete a Master of Laws (M.H. / LL.M., minimum lecturer qualification)",
        "Apply as a university lecturer or policy/legal institute researcher",
        "Build academic rank through ongoing research and peer-reviewed publications",
      ],
    },
    neighbors: ["trembesi", "pinus"],
  },
  {
    id: "kayu_manis",
    plateNumber: "10",
    scientificName: "Cinnamomum burmannii",
    treeName: { id: "Pohon Kayu Manis", en: "Cinnamon Tree (Kayu Manis)" },
    profession: {
      id: "Penyidik (Polri, PPNS, KPK)",
      en: "Criminal investigator (Polri, PPNS, KPK)",
    },
    shortHubLabel: { id: "Penyidik", en: "Investigator" },
    oneLineRole: {
      id: "Mengumpulkan bukti lapangan dan mengurai kronologi tindak pidana.",
      en: "Gathers field evidence and reconstructs complex criminal timelines.",
    },
    parentCluster: "jaksa_hakim",
    vector: [3, 3, 3, 4, 3, 1, 5, 2, 5, 1, 3, 2],
    meaning: {
      id: "Rempah kayu manis didapat dengan mengupas kulit kayunya lapis demi lapis. Seperti penyidik, kamu senang mengupas fakta sampai kebenarannya terlihat.",
      en: "Cinnamon spice is revealed by peeling bark layer by layer. Like an investigator, you persist in uncovering hidden facts until the truth stands clear.",
    },
    strengths: {
      id: [
        "Gigih menelusuri kejanggalan",
        "Tahan bekerja di situasi menegangkan",
        "Disiplin mengikuti prosedur penyidikan",
      ],
      en: [
        "Relentless when tracing anomalies and missing evidence",
        "Composed in tense field or interrogation settings",
        "Disciplined about evidentiary chain-of-custody procedure",
      ],
    },
    watchOuts: {
      id: [
        "Bisa terlalu curiga pada orang lain",
        "Kurang betah dengan pekerjaan yang lambat dan rutin",
      ],
      en: [
        "Can become overly skeptical in everyday interactions",
        "Restless in slow, repetitive desk roles",
      ],
    },
    careTips: {
      id: [
        "Pelajari hukum acara pidana dan forensik digital",
        "Ikut simulasi olah perkara atau lomba investigasi",
        "Jaga kebugaran fisik bila tertarik jalur kepolisian",
      ],
      en: [
        "Study criminal procedure and digital forensics fundamentals",
        "Join case-reconstruction drills or investigative journalism/law contests",
        "Maintain physical fitness if targeting police officer recruitment",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Pilih jalur: seleksi perwira Polri, CPNS kementerian sebagai PPNS, atau rekrutmen KPK",
        "Ikut pendidikan dasar penyidik",
        "Bertugas sebagai penyidik di unit terkait",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Enter Polri officer selection, ministry PPNS CPNS track, or KPK recruitment",
        "Complete foundational criminal investigator training",
        "Serve as an investigator in an enforcement unit",
      ],
    },
    neighbors: ["ulin", "gaharu"],
  },
  {
    id: "kelapa",
    plateNumber: "11",
    scientificName: "Cocos nucifera",
    treeName: { id: "Pohon Kelapa", en: "Coconut Palm (Kelapa)" },
    profession: {
      id: "Diplomat / hukum internasional",
      en: "Diplomat & international lawyer",
    },
    shortHubLabel: { id: "Diplomat", en: "Diplomat" },
    oneLineRole: {
      id: "Bernegosiasi lintas negara dalam perjanjian dan hukum internasional.",
      en: "Negotiates cross-border treaties and handles international legal affairs.",
    },
    parentCluster: "akademisi",
    vector: [4, 4, 3, 3, 3, 2, 4, 3, 2, 5, 2, 1],
    meaning: {
      id: "Buah kelapa bisa terapung menyeberangi lautan dan tumbuh di pulau lain. Seperti diplomat, kamu siap membawa kepentingan Indonesia ke berbagai negara.",
      en: "A coconut travels across oceans to take root on distant shores. Like a diplomat, you carry Indonesian interests confidently across borders.",
    },
    strengths: {
      id: [
        "Nyaman bergaul lintas budaya",
        "Pandai berbicara dan bernegosiasi",
        "Paham peta hubungan antarnegara",
      ],
      en: [
        "At ease navigating cross-cultural settings",
        "Articulate in multilateral negotiation and dialogue",
        "Reads international relations and treaty frameworks clearly",
      ],
    },
    watchOuts: {
      id: [
        "Bisa jenuh dengan urusan administrasi yang panjang",
        "Harus siap sering berpindah tempat",
      ],
      en: [
        "Can tire of heavy bureaucratic protocol",
        "Must be ready for frequent relocations abroad",
      ],
    },
    careTips: {
      id: [
        "Ikut kompetisi Jessup atau model PBB",
        "Latih bahasa asing selain Inggris",
        "Pelajari hukum internasional publik dan perjanjian internasional",
      ],
      en: [
        "Compete in Philip C. Jessup Moot Court or Model United Nations",
        "Develop a second foreign language alongside English",
        "Study public international law and treaty practice",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 (Hukum termasuk jurusan yang diterima)",
        "Lulus seleksi CPNS Kementerian Luar Negeri",
        "Ikut Sekolah Dinas Luar Negeri (Sekdilu)",
        "Bertugas di Kemlu dan perwakilan RI di luar negeri",
      ],
      en: [
        "Graduate with S.H. (eligible for diplomatic service intake)",
        "Pass Ministry of Foreign Affairs (Kemlu) CPNS selection",
        "Complete Foreign Service School (Sekdilu)",
        "Serve at Kemlu headquarters and Indonesian embassies abroad",
      ],
    },
    neighbors: ["ketapang", "kenari"],
  },
  {
    id: "ketapang",
    plateNumber: "12",
    scientificName: "Terminalia catappa",
    treeName: { id: "Pohon Ketapang", en: "Sea Almond Tree (Ketapang)" },
    profession: { id: "Mediator / arbiter", en: "Mediator & arbitrator" },
    shortHubLabel: { id: "Mediator", en: "Mediator" },
    oneLineRole: {
      id: "Menjembatani sengketa agar selesai damai tanpa harus ke pengadilan.",
      en: "Facilitates fair out-of-court settlements through mediation and arbitration.",
    },
    parentCluster: "advokat",
    vector: [3, 3, 3, 3, 3, 3, 2, 5, 3, 3, 1, 2],
    meaning: {
      id: "Cabang ketapang tumbuh bertingkat dan teduh, tempat orang duduk dan bicara bersama. Seperti mediator, kamu membantu pihak yang bersengketa menemukan jalan tengah.",
      en: "Sea almond branches spread in calm tiers where people gather in the shade to talk. Like a mediator, you guide disputing parties toward workable common ground.",
    },
    strengths: {
      id: [
        "Pendengar yang baik",
        "Pandai mencari titik temu",
        "Tenang di tengah dua pihak yang bertentangan",
      ],
      en: [
        "Attentive, active listener",
        "Skilled at identifying shared interests behind conflict",
        "Steady presence between polarized sides",
      ],
    },
    watchOuts: {
      id: [
        "Bisa ragu saat harus tegas memilih satu sisi",
        "Kurang tertarik pada pekerjaan teknis yang sepi interaksi",
      ],
      en: [
        "Can hesitate when a situation requires picking one hard side",
        "Less energized by isolated, purely technical desk tasks",
      ],
    },
    careTips: {
      id: [
        "Ikut pelatihan negosiasi dan resolusi konflik",
        "Ikut kompetisi mediasi atau arbitrase mahasiswa",
        "Pelajari alternatif penyelesaian sengketa (APS)",
      ],
      en: [
        "Attend negotiation and conflict-resolution workshops",
        "Compete in student mediation or arbitration moots",
        "Study Alternative Dispute Resolution (ADR) frameworks",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum dan bangun pengalaman di bidang sengketa",
        "Ikut pelatihan mediator bersertifikat yang diakui Mahkamah Agung",
        "Untuk arbiter: bangun keahlian dan terdaftar di lembaga arbitrase seperti BANI",
        "Praktik sebagai mediator pengadilan, mediator swasta, atau arbiter",
      ],
      en: [
        "Graduate with S.H. and gain practical dispute-handling experience",
        "Complete Supreme Court-accredited mediator certification",
        "For arbitration: build domain expertise and register with bodies like BANI",
        "Practice as a court-annexed mediator, private mediator, or arbitrator",
      ],
    },
    neighbors: ["trembesi", "bakau"],
  },
  {
    id: "gaharu",
    plateNumber: "13",
    scientificName: "Aquilaria malaccensis",
    treeName: { id: "Pohon Gaharu", en: "Agarwood Tree (Gaharu)" },
    profession: {
      id: "Kurator & pengurus kepailitan",
      en: "Insolvency receiver & administrator",
    },
    shortHubLabel: { id: "Kurator", en: "Receiver" },
    oneLineRole: {
      id: "Mengurus pemberesan aset dan utang perusahaan dalam proses kepailitan.",
      en: "Manages corporate insolvency assets, creditors, and debt restructuring.",
    },
    parentCluster: "corporate",
    vector: [3, 3, 4, 4, 2, 4, 3, 3, 3, 1, 2, 5],
    meaning: {
      id: "Gaharu yang harum justru terbentuk dari luka pada batangnya. Seperti kurator, kamu membereskan perusahaan yang sedang sulit dan menyelamatkan nilai yang tersisa.",
      en: "Prized agarwood resin forms when the trunk heals from stress. Like an insolvency receiver, you step into distressed companies to restructure and recover remaining value.",
    },
    strengths: {
      id: [
        "Tenang menghadapi situasi krisis",
        "Nyaman dengan angka dan laporan keuangan",
        "Mampu menyeimbangkan banyak kepentingan kreditur",
      ],
      en: [
        "Keeps a cool head in corporate crisis situations",
        "Comfortable reading financial statements and debt tables",
        "Balances competing creditor and stakeholder claims fairly",
      ],
    },
    watchOuts: {
      id: [
        "Pekerjaan bisa penuh tekanan dan konflik",
        "Perlu ketahanan menghadapi pihak yang kecewa",
      ],
      en: [
        "Engagements often involve high stress and sharp disputes",
        "Requires emotional stamina when dealing with frustrated stakeholders",
      ],
    },
    careTips: {
      id: [
        "Ambil mata kuliah hukum kepailitan dan PKPU",
        "Pelajari dasar akuntansi dan membaca laporan keuangan",
        "Ikuti seminar asosiasi kurator dan pengurus",
      ],
      en: [
        "Take bankruptcy and debt-restructuring (PKPU) electives",
        "Learn accounting basics and balance-sheet literacy",
        "Attend seminars held by Indonesian receiver associations",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum (atau akuntansi)",
        "Jadi advokat atau akuntan terlebih dahulu",
        "Ikut pendidikan kurator dan lulus ujian asosiasi kurator",
        "Terdaftar sebagai kurator dan pengurus di Kementerian Hukum",
      ],
      en: [
        "Graduate with S.H. (or Accounting degree)",
        "Qualify as a licensed advocate or accountant first",
        "Complete receiver training and pass the receiver association exam",
        "Register as a licensed receiver and administrator with the Ministry of Law",
      ],
    },
    neighbors: ["mahoni", "karet"],
  },
  {
    id: "flamboyan",
    plateNumber: "14",
    scientificName: "Delonix regia",
    treeName: { id: "Pohon Flamboyan", en: "Flamboyant Tree (Flamboyan)" },
    profession: {
      id: "Konsultan HKI & hukum teknologi",
      en: "IP & technology legal consultant",
    },
    shortHubLabel: { id: "HKI & Tech", en: "IP & Tech" },
    oneLineRole: {
      id: "Melindungi hak cipta, paten, merek, privasi data, dan produk digital.",
      en: "Protects patents, trademarks, data privacy, and digital technology products.",
    },
    parentCluster: "corporate",
    vector: [2, 4, 4, 2, 2, 4, 2, 2, 2, 3, 5, 2],
    meaning: {
      id: "Flamboyan mencolok dengan bunga merah menyala yang selalu menarik perhatian. Seperti konsultan HKI dan teknologi, kamu dekat dengan ide, karya, dan inovasi baru.",
      en: "Flamboyant blooms vividly and stands out along the street. Like an IP and tech lawyer, you work right beside creators, software, and new ideas.",
    },
    strengths: {
      id: [
        "Cepat mengikuti perkembangan teknologi",
        "Paham nilai sebuah karya dan inovasi",
        "Teliti menyusun permohonan dan lisensi",
      ],
      en: [
        "Tracks emerging digital products and tech shifts rapidly",
        "Recognizes the commercial value of creative and technical IP",
        "Careful when drafting filings, trademarks, and licensing terms",
      ],
    },
    watchOuts: {
      id: [
        "Bisa cepat bosan dengan bidang hukum tradisional",
        "Perlu terus belajar karena aturannya cepat berubah",
      ],
      en: [
        "Can lose interest in slow-moving traditional practice areas",
        "Must continually refresh knowledge as tech regulation evolves",
      ],
    },
    careTips: {
      id: [
        "Ambil mata kuliah HKI, hukum siber, dan pelindungan data",
        "Magang di startup atau konsultan kekayaan intelektual",
        "Ikuti komunitas legal tech",
      ],
      en: [
        "Take intellectual property, cyber law, and personal data protection courses",
        "Intern at a technology startup or IP boutique firm",
        "Engage with student and industry legal-tech communities",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Ikut pelatihan dan ujian konsultan kekayaan intelektual",
        "Terdaftar sebagai konsultan KI di Direktorat Jenderal Kekayaan Intelektual",
        "Praktik di firma HKI, startup, atau perusahaan teknologi",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Complete IP consultant training and pass the qualifying exam",
        "Register with the Directorate General of Intellectual Property (DJKI)",
        "Practice at an IP firm, startup, or technology company",
      ],
    },
    neighbors: ["mahoni", "cendana"],
  },
  {
    id: "karet",
    plateNumber: "15",
    scientificName: "Hevea brasiliensis",
    treeName: { id: "Pohon Karet", en: "Rubber Tree (Karet)" },
    profession: {
      id: "Konsultan & kuasa hukum pajak",
      en: "Tax consultant & tax court counsel",
    },
    shortHubLabel: { id: "Pajak", en: "Tax Counsel" },
    oneLineRole: {
      id: "Menangani kepatuhan, perencanaan, dan sengketa hukum perpajakan.",
      en: "Handles tax compliance, advisory strategy, and tax court disputes.",
    },
    parentCluster: "corporate",
    vector: [2, 4, 4, 2, 1, 4, 3, 2, 2, 2, 3, 5],
    meaning: {
      id: "Karet disadap dengan perhitungan teliti setiap hari dan hasilnya terukur. Seperti konsultan pajak, kamu nyaman dengan angka, aturan, dan perhitungan yang rinci.",
      en: "Rubber trees are tapped with measured daily precision. Like a tax consultant, you feel at home combining detailed statutes with exact numbers.",
    },
    strengths: {
      id: [
        "Nyaman dengan angka dan perhitungan",
        "Teliti membaca aturan yang rinci",
        "Pandai menjelaskan hal rumit kepada klien",
      ],
      en: [
        "Comfortable working with figures, ledgers, and tax math",
        "Thorough when interpreting detailed technical regulations",
        "Translates dense tax rules into clear client advice",
      ],
    },
    watchOuts: {
      id: [
        "Bisa jenuh dengan pekerjaan yang sangat rutin",
        "Harus terus mengikuti perubahan aturan pajak",
      ],
      en: [
        "Can feel fatigued by repetitive filing seasons",
        "Must stay current with frequent tax regulation updates",
      ],
    },
    careTips: {
      id: [
        "Ambil mata kuliah hukum pajak dan hukum keuangan negara",
        "Pelajari dasar akuntansi",
        "Magang di kantor konsultan pajak",
      ],
      en: [
        "Take tax law and public finance law courses",
        "Learn foundational financial accounting",
        "Intern at a registered tax advisory firm",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum (atau akuntansi/perpajakan)",
        "Ikut Ujian Sertifikasi Konsultan Pajak (USKP)",
        "Terdaftar sebagai konsultan pajak",
        "Opsional: izin kuasa hukum di Pengadilan Pajak",
      ],
      en: [
        "Graduate with S.H. (or Accounting / Taxation degree)",
        "Pass the Tax Consultant Certification Exam (USKP)",
        "Register as a licensed tax consultant",
        "Optional: obtain Tax Court counsel authorization",
      ],
    },
    neighbors: ["gaharu", "cendana"],
  },
  {
    id: "cendana",
    plateNumber: "16",
    scientificName: "Santalum album",
    treeName: { id: "Pohon Cendana", en: "Sandalwood Tree (Cendana)" },
    profession: {
      id: "Compliance & legal perbankan",
      en: "Banking legal & compliance officer",
    },
    shortHubLabel: { id: "Compliance", en: "Compliance" },
    oneLineRole: {
      id: "Memastikan bank dan lembaga keuangan patuh pada regulasi OJK dan BI.",
      en: "Keeps banks and financial institutions aligned with regulatory standards.",
    },
    parentCluster: "notaris",
    vector: [1, 4, 5, 2, 2, 3, 5, 3, 3, 2, 3, 4],
    meaning: {
      id: "Cendana sangat berharga sehingga selalu dijaga ketat. Seperti compliance officer, kamu menjaga lembaga keuangan tetap patuh dan terlindungi.",
      en: "Sandalwood is rare and carefully guarded. Like a banking compliance officer, you safeguard financial institutions against regulatory and operational risk.",
    },
    strengths: {
      id: [
        "Sangat teliti dan disiplin",
        "Paham aturan yang rinci dan berlapis",
        "Mampu melihat risiko sebelum terjadi",
      ],
      en: [
        "Highly disciplined and methodical in daily reviews",
        "Comfortable navigating layered OJK and Bank Indonesia rules",
        "Spots compliance risks before they become violations",
      ],
    },
    watchOuts: {
      id: [
        "Bisa dianggap \"penghambat\" oleh tim bisnis",
        "Pekerjaan cenderung rutin dan administratif",
      ],
      en: [
        "Can be perceived as slowing down fast-moving commercial teams",
        "Work involves regular audit checklists and documentation",
      ],
    },
    careTips: {
      id: [
        "Pelajari hukum perbankan, pasar modal, dan aturan OJK",
        "Pelajari dasar manajemen risiko",
        "Magang di divisi legal atau kepatuhan bank",
      ],
      en: [
        "Study banking law, capital markets, and OJK regulations",
        "Learn risk-management fundamentals",
        "Intern in a bank's legal or compliance division",
      ],
    },
    careerPath: {
      id: [
        "Lulus S1 Hukum",
        "Bergabung di divisi legal atau kepatuhan bank atau lembaga keuangan",
        "Ikut sertifikasi kompetensi kepatuhan atau manajemen risiko",
        "Naik menjadi compliance manager atau kepala kepatuhan",
      ],
      en: [
        "Graduate with a Bachelor of Laws (S.H.)",
        "Join a bank or financial institution's legal or compliance unit",
        "Earn banking compliance or risk-management certification",
        "Advance to compliance manager or head of compliance",
      ],
    },
    neighbors: ["mangga", "cemara"],
  },
] as const;

export const TREE_MAP: Record<TreeId, CareerTreeProfile> = CAREER_TREES.reduce(
  (acc, tree) => {
    acc[tree.id] = tree;
    return acc;
  },
  {} as Record<TreeId, CareerTreeProfile>
);

export const TREES_BY_CLUSTER: Record<TrackId, CareerTreeProfile[]> =
  PARENT_CLUSTER_ORDER.reduce(
    (acc, clusterId) => {
      acc[clusterId] = CAREER_TREES.filter(
        (tree) => tree.parentCluster === clusterId
      );
      return acc;
    },
    {} as Record<TrackId, CareerTreeProfile[]>
  );
