import type { CareerTrack, TrackId } from "@/types/legit";

export const CAREER_TRACKS: CareerTrack[] = [
  {
    id: "advokat",
    code: "01",
    name: {
      id: "Advokat / Litigasi",
      en: "Litigation Lawyer (Advokat)",
    },
    shortTag: {
      id: "Sengketa & Persidangan",
      en: "Disputes & Courtroom",
    },
    summary: {
      id: "Membela klien dalam sengketa pidana, perdata, tata usaha negara, maupun arbitrase melalui argumentasi lisan dan pembuktian di pengadilan.",
      en: "Represent clients across civil, criminal, administrative, or arbitration disputes through courtroom advocacy and evidentiary strategy.",
    },
    dailyReality: {
      id: "Menyusun gugatan, eksepsi, dan pledoi, hadir di sidang pengadilan, membaca bukti perkara secara teliti, serta bernegosiasi di bawah tenggat ketat.",
      en: "Drafting pleadings and legal briefs, appearing in court hearings, dissecting case evidence, and negotiating under strict procedural deadlines.",
    },
    keyTraits: {
      id: [
        "Argumentasi lisan yang terstruktur",
        "Ketahanan mental di situasi konfrontatif",
        "Kepekaan membaca celah pembuktian",
      ],
      en: [
        "Structured oral persuasion",
        "Composure under adversarial pressure",
        "Sharp attention to evidentiary gaps",
      ],
    },
    starterFocus: {
      id: [
        "Kompetisi Peradilan Semu (Moot Court)",
        "Pendidikan Khusus Profesi Advokat (PKPA)",
        "Pelatihan Legal Argumentation & Debat Hukum",
      ],
      en: [
        "National & International Moot Court Competitions",
        "Special Advocate Profession Education (PKPA)",
        "Legal Debate & Trial Advocacy Clinics",
      ],
    },
  },
  {
    id: "corporate",
    code: "02",
    name: {
      id: "Corporate / In-House Legal",
      en: "Corporate & In-House Counsel",
    },
    shortTag: {
      id: "Transaksi & Bisnis",
      en: "Deals & Commercial Law",
    },
    summary: {
      id: "Menjaga kesepakatan bisnis, merger dan akuisisi, kepatuhan regulasi, serta perancangan kontrak komersial di firma hukum korporasi atau perusahaan.",
      en: "Structure business deals, M&A transactions, regulatory compliance, and commercial contracts inside corporate firms or in-house teams.",
    },
    dailyReality: {
      id: "Meninjau dan meredaksi perjanjian bisnis (SPA, NDA, perjanjian kerja sama), melakukan legal due diligence, dan memberi opini risiko bagi manajemen.",
      en: "Drafting and redlining commercial agreements (SPAs, NDAs, JVs), running legal due diligence, and advising executives on business risk.",
    },
    keyTraits: {
      id: [
        "Ketelitian tinggi terhadap klausul kontrak",
        "Berpikir strategis yang selaras dengan bisnis",
        "Nyaman bekerja kolaboratif lintas tim",
      ],
      en: [
        "Precision with contract clauses",
        "Commercial and risk-balanced judgment",
        "Collaborative work across business units",
      ],
    },
    starterFocus: {
      id: [
        "Kompetisi Legal Drafting & Contract Negotiation",
        "Sertifikasi Contract Drafting & Legal Audit",
        "Seminar Hukum Korporasi, M&A, dan Pasar Modal",
      ],
      en: [
        "Contract Drafting & Negotiation Competitions",
        "Commercial Contract & Legal Audit Certifications",
        "Corporate, M&A, and Capital Market Workshops",
      ],
    },
  },
  {
    id: "notaris",
    code: "03",
    name: {
      id: "Notaris / PPAT",
      en: "Notary & Land Deed Official",
    },
    shortTag: {
      id: "Akta Otentik & Pertanahan",
      en: "Authentic Deeds & Property",
    },
    summary: {
      id: "Berperan sebagai pejabat umum pembuat akta otentik untuk badan usaha, perjanjian, waris, hingga peralihan hak atas tanah.",
      en: "Serve as a neutral public official drafting legally binding authentic deeds for corporations, inheritance, and land title transfers.",
    },
    dailyReality: {
      id: "Memverifikasi keabsahan dokumen para pihak, merancang minuta akta dengan kepastian hukum penuh, dan mengurus administrasi kenotariatan serta BPN.",
      en: "Verifying party identities and legal standing, drafting flawless deed minutes, and managing notarial and land-registry filings.",
    },
    keyTraits: {
      id: [
        "Konsistensi dan ketelitian administratif tinggi",
        "Sikap netral dan berorientasi pencegahan sengketa",
        "Sabar menangani detail prosedural jangka panjang",
      ],
      en: [
        "High procedural and clerical accuracy",
        "Neutral posture focused on dispute prevention",
        "Patience for meticulous statutory compliance",
      ],
    },
    starterFocus: {
      id: [
        "Seminar Hukum Kenotariatan & Agraria",
        "Pelatihan Pembuatan Akta Perusahaan & Pertanahan",
        "Persiapan Studi Magister Kenotariatan (M.Kn.)",
      ],
      en: [
        "Notarial & Agrarian Law Seminars",
        "Corporate & Land Deed Drafting Workshops",
        "Master of Notary (M.Kn.) Pathway Briefings",
      ],
    },
  },
  {
    id: "jaksa_hakim",
    code: "04",
    name: {
      id: "Jaksa / Hakim",
      en: "Prosecutor or Judge",
    },
    shortTag: {
      id: "Peradilan & Kepentingan Publik",
      en: "Judiciary & Public Service",
    },
    summary: {
      id: "Menjalankan fungsi penegakan hukum negara, baik melalui penuntutan pidana (Jaksa) maupun pemeriksaan dan pemutusan perkara secara objektif (Hakim).",
      en: "Uphold public justice through criminal prosecution (Prosecutor) or impartial adjudication and judgment writing (Judge).",
    },
    dailyReality: {
      id: "Menelaah berkas penyidikan atau pertimbangan hukum perkara, memimpin atau mengikuti persidangan resmi, serta menyusun surat dakwaan atau putusan.",
      en: "Evaluating investigation dossiers or case records, conducting formal court proceedings, and authoring indictments or judicial verdicts.",
    },
    keyTraits: {
      id: [
        "Integritas moral dan objektivitas tinggi",
        "Ketegasan dalam menimbang fakta dan norma",
        "Kenyamanan dengan struktur birokrasi negara",
      ],
      en: [
        "Strong ethical integrity and impartiality",
        "Decisive balancing of facts and statutory rules",
        "Comfort within formal state institutions",
      ],
    },
    starterFocus: {
      id: [
        "Kompetisi Berkas Perkara & Legal Opinion Pidana",
        "Diskusi Hukum Tata Negara & Peradilan Indonesia",
        "Persiapan Seleksi CPNS Kejaksaan & Calon Hakim",
      ],
      en: [
        "Criminal Case Dossier & Legal Opinion Contests",
        "Constitutional & Indonesian Judiciary Forums",
        "Civil Service Judicial & Prosecution Prep",
      ],
    },
  },
  {
    id: "akademisi",
    code: "05",
    name: {
      id: "Akademisi / Peneliti Hukum",
      en: "Legal Academic & Researcher",
    },
    shortTag: {
      id: "Riset, Kebijakan & Pengajaran",
      en: "Research, Policy & Teaching",
    },
    summary: {
      id: "Mengembangkan pemikiran hukum melalui penelitian ilmiah, naskah akademik regulasi, advokasi kebijakan publik, dan pengajaran di perguruan tinggi.",
      en: "Advance legal scholarship through empirical and doctrinal research, legislative policy papers, public advocacy, and university teaching.",
    },
    dailyReality: {
      id: "Menulis jurnal hukum dan naskah akademik RUU, membandingkan doktrin lintas yurisdiksi, membimbing mahasiswa, serta berdiskusi di forum riset.",
      en: "Authoring law journal articles and policy briefs, comparing cross-jurisdictional doctrines, mentoring students, and leading research forums.",
    },
    keyTraits: {
      id: [
        "Rasa ingin tahu konseptual dan analitis mendalam",
        "Kegemaran menulis dan mensintesis bacaan panjang",
        "Kesabaran meneliti akar masalah regulasi",
      ],
      en: [
        "Deep conceptual and analytical curiosity",
        "Strength in long-form writing and synthesis",
        "Patience to examine root regulatory problems",
      ],
    },
    starterFocus: {
      id: [
        "Kompetisi Karya Tulis Ilmiah Hukum (KTI)",
        "Pelatihan Metodologi Riset & Naskah Akademik",
        "Asistensi Riset Pusat Studi Fakultas Hukum",
      ],
      en: [
        "National Legal Essay & Paper Competitions",
        "Legal Research Methodology & Policy Writing",
        "Law Faculty Research Center Assistantships",
      ],
    },
  },
];

export const TRACK_MAP: Record<TrackId, CareerTrack> = CAREER_TRACKS.reduce(
  (acc, track) => {
    acc[track.id] = track;
    return acc;
  },
  {} as Record<TrackId, CareerTrack>
);
