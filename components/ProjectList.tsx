'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-emerald-600', 'bg-blue-600', 'bg-teal-600', 'bg-indigo-600', 'bg-cyan-700', 'bg-purple-600', 'bg-amber-600', 'bg-teal-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: "01",
    title: { id: "Kegawatdaruratan Maternal-Neonatal & Manajemen Kebidanan", en: "Maternal-Neonatal Emergency & Midwifery Management" },
    description: { id: "APN, screening hingga rujukan kasus darurat, resusitasi neonatal, serta rekap indikator mutu (BOR, LOS, TOI).", en: "Normal delivery care, emergency screening to referral, neonatal resuscitation, and quality indicator summaries (BOR, LOS, TOI)." },
    framework: "RSUD SLEMAN 2026",
    techStack: ["APN", "Emergency"],
  },
  {
    number: "02",
    title: { id: "Kebidanan Komunitas, KIA & KB", en: "Community Midwifery, MCH & Family Planning" },
    description: { id: "ANC, imunisasi, MTBS, posyandu, konseling dan layanan KB, serta asuhan komprehensif.", en: "ANC, immunization, IMCI, posyandu, family planning counselling and services, and comprehensive care." },
    framework: "PUSKESMAS SUKODONO 2025",
    techStack: ["ANC", "Family Planning"],
  },
  {
    number: "03",
    title: { id: "Kebidanan Komunitas & Inovasi", en: "Community Midwifery & Innovation" },
    description: { id: "Pelayanan ANC, imunisasi, MTBS, posyandu, KB, dan karya inovasi MAMA LELIIANA.", en: "ANC, immunization, IMCI, posyandu, family planning, and the MAMA LELIIANA innovation." },
    framework: "PUSKESMAS NGARGOYOSO 2025",
    techStack: ["Posyandu", "Innovation"],
  },
  {
    number: "04",
    title: { id: "Pelayanan Kebidanan & KB", en: "Midwifery & Family Planning Services" },
    description: { id: "ANC, imunisasi, MTBS, posyandu, penyuluhan, serta konseling dan layanan KB.", en: "ANC, immunization, IMCI, posyandu, education, and family planning counselling and services." },
    framework: "PUSKESMAS NOGOSARI 2024",
    techStack: ["ANC", "Counselling"],
  },
  {
    number: "05",
    title: { id: "Persalinan & Kegawatdaruratan Ibu-Neonatus", en: "Childbirth & Maternal-Neonatal Emergency" },
    description: { id: "Pertolongan persalinan dengan APN, penapisan, stabilisasi, rujukan, dan resusitasi neonatus.", en: "Childbirth with normal delivery care, screening, stabilisation, referral, and neonatal resuscitation." },
    framework: "RSUD WARAS WIRIS 2024",
    techStack: ["APN", "Resuscitation"],
  },
  {
    number: "06",
    title: { id: "Persalinan & Kegawatdaruratan Maternal-Neonatal", en: "Childbirth & Maternal-Neonatal Emergency" },
    description: { id: "APN, penanganan awal kegawatdaruratan, resusitasi neonatal, dan rekam asuhan.", en: "Normal delivery care, initial emergency handling, neonatal resuscitation, and care records." },
    framework: "RSUD KARANGANYAR 2023",
    techStack: ["APN", "Emergency"],
  },
  {
    number: "07",
    title: { id: "Pelayanan Ibu & Anak", en: "Mother & Child Services" },
    description: { id: "ANC, imunisasi, MTBS, posyandu, edukasi, dan layanan KB.", en: "ANC, immunization, IMCI, posyandu, education, and family planning services." },
    framework: "PUSKESMAS KARANGPANDAN 2023",
    techStack: ["MCH", "Education"],
  },
  {
    number: "08",
    title: { id: "Pelayanan Kebidanan Terpadu", en: "Integrated Midwifery Services" },
    description: { id: "ANC, imunisasi, MTBS, posyandu, konseling kontrasepsi, dan layanan KB.", en: "ANC, immunization, IMCI, posyandu, contraception counselling, and family planning services." },
    framework: "PUSKESMAS PRACIMANTORO 1, 2022",
    techStack: ["Immunization", "Posyandu"],
  },
  {
    number: "09",
    title: { id: "Keterampilan Klinik Dasar", en: "Basic Clinical Skills" },
    description: { id: "Membantu pemasangan infus dan kateter, EKG, perawatan luka, serta pemberian obat.", en: "Assisting with IV and catheter insertion, ECG, wound care, and medication." },
    framework: "RSUD WONOSARI 2022",
    techStack: ["IV Line", "Wound Care"],
  },
  {
    number: "10",
    title: { id: "Kuliah Kerja Nyata (KKN)", en: "Student Community Service (KKN)" },
    description: { id: "Pelaksanaan KKN di Banjarsari RW 7, 23 Juni — 11 Juli 2025.", en: "Community service in Banjarsari RW 7, 23 June — 11 July 2025." },
    framework: "BANJARSARI RW 7, 2025",
    techStack: ["KKN", "Community"],
  },
  {
    number: "11",
    title: { id: "Koordinator Tabulasi Data", en: "Data Tabulation Coordinator" },
    description: { id: "Mengelola, memverifikasi, dan memvalidasi data kegiatan serta menyusun laporan administrasi.", en: "Managing, verifying, and validating activity data and preparing administrative reports." },
    framework: "KOMUNITAS KEBIDANAN 2025",
    techStack: ["Organisation", "Data"],
  },
  {
    number: "12",
    title: { id: "Predikat Cum Laude", en: "Cum Laude Honours" },
    description: { id: "Profesi Kebidanan IPK 4.00 dan Sarjana Terapan Kebidanan IPK 3.76.", en: "Professional Midwifery GPA 4.00 and Applied Bachelor GPA 3.76." },
    framework: "POLTEKKES KEMENKES SURAKARTA",
    techStack: ["Cum Laude", "GPA 4.00"],
  },
  {
    number: "13",
    title: { id: "Karya Inovasi MAMA LELIIANA", en: "MAMA LELIIANA Innovation" },
    description: { id: "Media peningkatan pengetahuan ibu balita tentang pencegahan berat badan kurang pada balita.", en: "A medium to improve mothers’ knowledge on preventing underweight in toddlers." },
    framework: "PUSKESMAS NGARGOYOSO 2025",
    techStack: ["Innovation", "Nutrition"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'MIDWIFERY CLINICAL PORTFOLIO' : 'PORTOFOLIO KLINIK KEBIDANAN'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Clinical Practice, Organisation & Innovation' : 'Praktik Klinik, Organisasi & Karya'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A record of midwifery clinical practice at nine healthcare facilities, community service, organisational work, honours, and an innovation.'
              : 'Rekam jejak praktik klinik kebidanan di sembilan fasilitas pelayanan kesehatan, KKN, organisasi, predikat, dan karya inovasi.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
