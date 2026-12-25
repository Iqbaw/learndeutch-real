import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Apakah benar bisa fasih bahasa Jerman dalam 30 hari?",
    a: "Tidak. Konsep kami jujur: 30 hari adalah satu sprint latihan. Pencapaian level tergantung bekal awal, waktu belajar, dan kemampuan yang dibuktikan lewat tugas serta evaluasi. Satu level dapat memerlukan beberapa sprint.",
  },
  {
    q: "Saya benar-benar nol, apakah cocok?",
    a: "Sangat cocok. Kami mulai dari bunyi huruf dan kalimat paling dasar, dijelaskan dalam bahasa Indonesia yang mudah, dengan pola dulu baru istilah grammar.",
  },
  {
    q: "Apa itu German King Method?",
    a: "Metode cepat berbasis pola: Sentence Lego, Verb Position Radar, Der Die Das Memory System, Case Compass, Redemittel Bank, dan Error Notebook. Tujuannya membuat grammar terasa masuk akal, bukan menakutkan.",
  },
  {
    q: "Apakah ada latihan speaking?",
    a: "Ya. Speaking Lab menyediakan roleplay situasi nyata dan mencocokkan transkrip dengan contoh. Isi respons dapat ditinjau, tetapi pelafalan dan kelancaran audio memerlukan penilaian audio atau pengajar.",
  },
  {
    q: "Bagaimana saya tahu kemampuan saya berkembang?",
    a: "Lihat tiga bukti secara terpisah: akurasi soal, misi mandiri yang memenuhi kriteria, dan keberhasilan pada situasi baru setelah jeda. Tes penempatan memberi perkiraan awal; hasil internal bukan sertifikat CEFR.",
  },
  {
    q: "Apakah sertifikatnya resmi seperti Goethe/telc?",
    a: "Tidak. Aplikasi mencatat penyelesaian dan hasil latihan internal, bukan menerbitkan sertifikat kemampuan. Untuk kebutuhan resmi visa, studi, atau kerja, gunakan ujian resmi yang diakui.",
  },
];

/** Native disclosure: works without JavaScript and only one answer stays open at a time. */
export function FAQ() {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        // React 18's types predate the exclusive-accordion `name` attribute.
        <details key={f.q} {...{ name: "faq" }} open={i === 0} data-reveal>
          <summary>
            <span>{f.q}</span>
            <Plus size={22} aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
