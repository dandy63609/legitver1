import type { OpportunityListing } from "@/types/legit";

/**
 * Curated active law-student opportunities (manually curated from Indonesian legal channels).
 * Clean of dummy example.org closed-sample QA noise (1C cleanup).
 */
export const INITIAL_OPPORTUNITIES: OpportunityListing[] = [
  {
    id: "opp-1",
    title: {
      id: "Kompetisi Peradilan Semu Pidana Nasional (Moot Court)",
      en: "National Criminal Moot Court Competition",
    },
    summary: {
      id: "Simulasi persidangan pidana tingkat mahasiswa Fakultas Hukum se-Indonesia, menilai penyusunan berkas dakwaan, eksepsi, dan pledoi.",
      en: "Nationwide law student criminal trial simulation assessing indictment drafting, preliminary objections, and closing defense arguments.",
    },
    organizer: "ALSA Indonesia / FH Kampus",
    category: "competition",
    tracks: ["advokat", "jaksa_hakim"],
    deadline: "2026-12-20",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-20T09:00:00Z",
  },
  {
    id: "opp-2",
    title: {
      id: "Sertifikasi Dasar Contract Drafting & Legal Audit",
      en: "Commercial Contract Drafting & Legal Audit Certificate",
    },
    summary: {
      id: "Program pelatihan intensif penyusunan klausul komersial, identifikasi risiko perjanjian, serta simulasi negosiasi kontrak bisnis.",
      en: "Intensive workshop on commercial clause drafting, contractual risk identification, and business agreement negotiation drills.",
    },
    organizer: "Indonesian Legal Practice Forum",
    category: "certification",
    tracks: ["corporate", "notaris"],
    deadline: "2027-01-12",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-21T09:00:00Z",
  },
  {
    id: "opp-3",
    title: {
      id: "Kompetisi Legal Drafting & Negosiasi Transaksi M&A",
      en: "M&A Transaction Legal Drafting & Negotiation Contest",
    },
    summary: {
      id: "Tantangan tim mahasiswa hukum dalam merancang perjanjian jual beli saham bersyarat dan menegosiasikan klausul ganti rugi.",
      en: "Law student team challenge drafting conditional share purchase agreements and negotiating indemnity provisions.",
    },
    organizer: "Komunitas Hukum Bisnis Mahasiswa",
    category: "competition",
    tracks: ["corporate"],
    deadline: "2027-01-25",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-22T09:00:00Z",
  },
  {
    id: "opp-4",
    title: {
      id: "Lokakarya Praktik Pembuatan Akta Perusahaan & Pertanahan",
      en: "Corporate & Land Deed Practice Workshop",
    },
    summary: {
      id: "Sesi bedah struktur akta pendirian perseroan serta proses verifikasi sertifikat tanah menuju persiapan studi M.Kn.",
      en: "Hands-on clinic reviewing corporate incorporation deed structure and land title verification for future M.Kn. candidates.",
    },
    organizer: "Forum Kajian Kenotariatan FH",
    category: "event",
    tracks: ["notaris"],
    deadline: "2026-12-18",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-22T12:00:00Z",
  },
  {
    id: "opp-5",
    title: {
      id: "Call for Papers: Jurnal Kajian Hukum & Kebijakan Publik",
      en: "Law & Public Policy Student Research Call for Papers",
    },
    summary: {
      id: "Penerimaan artikel ilmiah mahasiswa hukum tentang reformasi regulasi digital, tata kelola negara, dan analisis putusan pengadilan.",
      en: "Open submission for law student manuscripts covering digital regulatory reform, governance, and judicial decision analysis.",
    },
    organizer: "Pusat Studi Hukum Mahasiswa",
    category: "competition",
    tracks: ["akademisi", "jaksa_hakim"],
    deadline: "2027-02-05",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-23T08:00:00Z",
  },
  {
    id: "opp-6",
    title: {
      id: "Seminar Persiapan Seleksi Calon Hakim & Kejaksaan RI",
      en: "Public Justice Briefing: Prosecutor & Judicial Selection",
    },
    summary: {
      id: "Diskusi terbuka mengenai tahapan seleksi aparat penegak hukum, etika profesi peradilan, dan kompetensi analitis berkas perkara.",
      en: "Open briefing on state prosecution and judicial recruitment stages, bench ethics, and criminal dossier analysis skills.",
    },
    organizer: "Himpunan Mahasiswa Hukum Tata Negara",
    category: "event",
    tracks: ["jaksa_hakim"],
    deadline: "2026-12-28",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-23T14:00:00Z",
  },
  {
    id: "opp-7",
    title: {
      id: "Sertifikasi Pengantar Mediasi & Penyelesaian Sengketa Alternatif",
      en: "Foundations of Mediation & Alternative Dispute Resolution",
    },
    summary: {
      id: "Pelatihan dasar teknik mediasi perdata dan arbitrase bagi mahasiswa tingkat akhir yang membidik jalur litigasi maupun korporat.",
      en: "Foundational training in civil mediation and arbitration techniques for senior law students eyeing litigation or corporate tracks.",
    },
    organizer: "Asosiasi Mahasiswa Hukum Indonesia",
    category: "certification",
    tracks: ["advokat", "corporate"],
    deadline: "2027-01-30",
    sourceType: "instagram",
    sourceHandle: "@legit.curated.id",
    registrationUrl: "https://instagram.com/legit.curated.id",
    isArchived: false,
    createdAt: "2026-11-24T10:00:00Z",
  },
];
