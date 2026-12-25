import type { CSSProperties } from "react";
import Link from "next/link";
import { preload } from "react-dom";
import { Barlow_Condensed } from "next/font/google";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import "./landing.css";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { MotionRoot } from "@/components/marketing/motion-root";
import { DepartureBoard } from "@/components/marketing/departure-board";
import { VerbGame } from "@/components/marketing/verb-game";
import { FAQ } from "@/components/marketing/faq";
import { EntryGate } from "@/components/entry-gate";
import { Photo, photoSrcSet, type PhotoName } from "@/components/ui/photo";
import { TrainArt } from "@/components/ui/train-art";
import { a1Days, levels } from "@/data/levels";
import { dailyMissions } from "@/data/daily-missions";

// Station signage only: a DIN-like condensed face, loaded on this route alone.
const sign = Barlow_Condensed({ subsets: ["latin"], weight: "600", variable: "--font-sign", display: "swap" });

const vars = (v: Record<string, string | number>) => v as CSSProperties;

const statement =
  "Der, die, das. Akusatif, datif. Kata kerja yang pindah tempat. Semuanya datang sekaligus, lalu banyak pemula berhenti di tengah jalan. Di sini kamu cukup naik satu perjalanan per hari: satu tema, satu pola, satu misi yang bisa langsung dipakai.";

// Day 17 of the A1 sprint: the same lesson, three different missions depending on the goal.
const missionDay = 17;
const mission = dailyMissions[missionDay - 1];
const goals: { photo: PhotoName; title: string; alt: string; index: number }[] = [
  { photo: "kuliah", title: "Kuliah", alt: "Tiga mahasiswa berdiskusi di depan gedung kampus", index: 0 },
  { photo: "ausbildung", title: "Karier & Ausbildung", alt: "Seorang peserta magang bekerja bersama teknisi senior di bengkel", index: 1 },
  { photo: "keseharian", title: "Travel & keseharian", alt: "Seorang perempuan berhijab memesan di konter toko roti", index: 2 },
];

const dailyFlow = [
  { title: "Story Hook", desc: "Cerita pendek yang membuka tema hari ini." },
  { title: "Pattern Reveal", desc: "Pola kalimat dijelaskan secara visual." },
  { title: "Guided Example", desc: "Contoh berwarna: subjek, verb, informasi." },
  { title: "Interactive Drill", desc: "Kamu susun dan pilih kalimat sendiri." },
  { title: "Listening & Speaking", desc: "Dengar, lalu ucapkan dengan lantang." },
  { title: "Writing Check", desc: "Tulis jawabanmu dan terima koreksi." },
  { title: "Mistake Explanation", desc: "Kamu tahu kenapa salah, bukan cuma salah." },
  { title: "Mini Victory", desc: "Ringkasan kemampuan baru hari ini." },
];

const phrases = [
  "Wie bitte?", "Ich hätte gern …", "Können Sie das wiederholen?", "Wo ist der Bahnhof?",
  "Passt das?", "Die Rechnung, bitte.", "Ich bin neu hier.", "Von welchem Gleis?",
];

function StationClock() {
  return (
    <svg className="clock" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="97" className="clock-face" />
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} x1="100" y1="9" x2="100" y2={i % 5 ? 15 : 28} className={i % 5 ? "clock-min" : "clock-hour"} transform={`rotate(${i * 6} 100 100)`} />
      ))}
      <line x1="100" y1="112" x2="100" y2="48" className="clock-h" transform="rotate(232 100 100)" />
      <g className="clock-sweep"><line x1="100" y1="116" x2="100" y2="22" className="clock-m" /></g>
      <g className="clock-second"><line x1="100" y1="124" x2="100" y2="46" /><circle cx="100" cy="40" r="8" /></g>
      <circle cx="100" cy="100" r="5" className="clock-pin" />
    </svg>
  );
}

function CorrectionLine() {
  return (
    <span className="swap" lang="de">
      Ich <span className="swap-slot"><s>habe</s><b>bin</b></span> gestern nach Berlin gefahren.
    </span>
  );
}

// Runs before first paint. Keep the conditions in step with EntryGate.
const enterAppScript = `try{var s=(JSON.parse(localStorage.getItem("deutsch30-store")||"{}")).state||{};if(s.profile||s.introCompleted||matchMedia("(display-mode: standalone)").matches)document.documentElement.setAttribute("data-enter-app","")}catch(e){}`;

export default function LandingPage() {
  preload("/photos/tram-1600.webp", {
    as: "image", type: "image/avif", imageSrcSet: photoSrcSet("tram", "avif"), imageSizes: "100vw",
    fetchPriority: "high",
  } as Parameters<typeof preload>[1]);

  return (
    <>
      {/* On phones, returning learners go straight to the app; see DESIGN.md. */}
      <script dangerouslySetInnerHTML={{ __html: enterAppScript }} />
      <div className="landing-gate">
        <EntryGate />
      </div>

      <div className={`landing ${sign.variable}`}>
        <MotionRoot />
        <MarketingNav />

        <main>
          <section className="lp-hero">
            <div className="lp-hero-media">
              <Photo name="tram" alt="Trem kuning melintas cepat di jalan kota Berlin" sizes="100vw" />
            </div>
            <div className="lp-hero-inner">
              <div>
                <h1>
                  {["Belajar bahasa", "Jerman lewat", "sprint 30 hari."].map((line, i) => (
                    <span className="mask" key={line}><span style={vars({ "--i": i })}>{line}{" "}</span></span>
                  ))}
                </h1>
                <p className="lp-hero-sub">
                  Dari nol sampai berani mencoba. Materi terstruktur, latihan bicara, dan misi nyata untuk kuliah, karier, atau keseharian.
                </p>
                <div className="lp-hero-cta">
                  <Link href="/onboarding" className="lp-btn">Mulai dari A1.1 <ArrowRight size={20} aria-hidden="true" /></Link>
                  <Link href="/onboarding" className="lp-btn lp-btn-glass">Cek level saya</Link>
                </div>
              </div>
              <DepartureBoard rows={a1Days.map((d) => ({ day: d.day, theme: d.theme, minutes: d.estimatedMinutes }))} />
            </div>
          </section>

          <section className="lp-statement">
            <p style={vars({ "--n": statement.split(" ").length })}>
              {statement.split(" ").map((word, i) => <span key={i} style={vars({ "--i": i })}>{word} </span>)}
            </p>
          </section>

          <section className="lp-verb" id="method">
            <div className="lp-wrap">
              <div className="lp-head" data-reveal>
                <h2>Satu aturan Jerman, langsung kamu coba.</h2>
                <p>Ketuk kata mana pun untuk menaruhnya di depan. Gerbong lain bergeser, kata kerjanya tetap di posisi kedua.</p>
              </div>
              <VerbGame />
            </div>
          </section>

          <section className="lp-method">
            <div className="lp-wrap">
              <div className="lp-head" data-reveal>
                <h2>German King Method: grammar yang bisa kamu lihat.</h2>
                <p>Enam alat yang mengubah aturan rumit menjadi pola yang bisa kamu pegang.</p>
              </div>
              <div className="method-grid">
                <article className="tool tool-lego" data-reveal data-loop>
                  <div className="tool-demo" aria-hidden="true">
                    <span className="lego">Ich</span><span className="lego lego-verb">trinke</span>
                    <span className="lego lego-slot"><span><i>Kaffee</i><i>Wasser</i><i>Tee</i><i>Kaffee</i></span></span>
                  </div>
                  <h3>Sentence Lego</h3>
                  <p>Subjek, verb, objek, dan waktu sebagai blok yang bisa ditukar.</p>
                </article>
                <article className="tool tool-radar" data-reveal data-loop style={vars({ "--d": 1 })}>
                  <div className="tool-demo" aria-hidden="true"><span className="radar"><b>2</b></span></div>
                  <h3>Verb Position Radar</h3>
                  <p>Memastikan kata kerja selalu duduk di kursi nomor 2.</p>
                </article>
                <article className="tool tool-compass" data-reveal data-loop>
                  <div className="tool-demo" aria-hidden="true">
                    <span className="compass"><i>Nom</i><i>Akk</i><i>Dat</i><span className="needle" /></span>
                  </div>
                  <h3>Case Compass</h3>
                  <p>Siapa pelakunya, kena apa, dan untuk siapa.</p>
                </article>
                <article className="tool tool-artikel" data-reveal data-loop style={vars({ "--d": 1 })}>
                  <div className="tool-demo" lang="de" aria-hidden="true">
                    <span className="artikel a-der"><b>der</b> Tisch</span>
                    <span className="artikel a-die"><b>die</b> Lampe</span>
                    <span className="artikel a-das"><b>das</b> Buch</span>
                  </div>
                  <h3>Der Die Das Memory System</h3>
                  <p>Tiap artikel punya warna, jadi kamu mengingat pola dan bukan daftar.</p>
                </article>
                <article className="tool tool-redemittel" data-reveal data-loop>
                  <div className="tool-demo" lang="de" aria-hidden="true">
                    {[phrases.slice(0, 4), phrases.slice(4)].map((row, r) => (
                      <div className="ticker" key={r}><div>{[...row, ...row].map((p, i) => <span key={i}>{p}</span>)}</div></div>
                    ))}
                  </div>
                  <h3>Redemittel Bank</h3>
                  <p>Frasa siap pakai, supaya kamu tidak membuat semua kalimat dari nol.</p>
                </article>
                <article className="tool tool-error" data-reveal data-loop style={vars({ "--d": 1 })}>
                  <div className="tool-demo" aria-hidden="true">
                    <CorrectionLine />
                  </div>
                  <h3>Error Notebook</h3>
                  <p>Kesalahanmu tersimpan dan kembali sebagai latihan. AI menjelaskan alasannya: <span lang="de">fahren</span> menyatakan perpindahan, jadi memakai <span lang="de">sein</span>.</p>
                </article>
              </div>
            </div>
          </section>

          <section className="lp-goals">
            <div className="lp-wrap">
              <div className="lp-head" data-reveal>
                <h2>Hari yang sama, misi yang berbeda.</h2>
                <p>Hari {missionDay} di sprint A1 melatih cara menyebut tujuan perjalanan. Kalimat yang kamu tulis mengikuti alasanmu belajar.</p>
              </div>
              <div className="goal-panels" data-reveal>
                {goals.map((g) => (
                  <Link href="/onboarding" className="goal-panel" key={g.title}>
                    <Photo name={g.photo} alt={g.alt} sizes="(min-width: 1024px) 50vw, 80vw" />
                    <span className="goal-copy">
                      <span className="goal-title">{g.title} <ArrowUpRight size={24} aria-hidden="true" /></span>
                      <span className="goal-more"><span>
                        <b lang="de">{mission.examples[g.index]}</b>
                        <span>{mission.meanings[g.index]}</span>
                      </span></span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="lp-line" id="roadmap">
            <div className="line-stick">
              <div className="lp-wrap">
                <div className="lp-head">
                  <h2>Enam stasiun, dari A1 sampai C2.</h2>
                  <p>Tiap level adalah satu sprint 30 sesi. Lanjut atau ulangi berdasarkan hasil tugasmu, bukan kalender.</p>
                </div>
              </div>
              <div className="line-view" tabIndex={0} role="group" aria-label="Peta level A1 sampai C2">
                <ol className="line-track">
                  {levels.map((lvl) => (
                    <li key={lvl.id}>
                      <span className="line-stop" aria-hidden="true" />
                      <span className="line-level">{lvl.id}</span>
                      <h3>{lvl.title}</h3>
                      <p>{lvl.outcome}</p>
                      <span className="line-subs">{lvl.subLevels.map((s) => <span key={s.id}><b>{s.label}</b> {s.focus}</span>)}</span>
                    </li>
                  ))}
                </ol>
                <TrainArt className="line-train" />
              </div>
            </div>
          </section>

          <section className="lp-flow">
            <div className="lp-wrap flow-grid">
              <div className="flow-side">
                <StationClock />
                <h2>45 sampai 60 menit, delapan langkah.</h2>
                <p>Satu layar, satu fokus. Kalau waktumu lebih singkat, lanjutkan dari langkah terakhir di sesi berikutnya.</p>
              </div>
              <ol className="flow-steps">
                {dailyFlow.map((f) => <li key={f.title}><h3>{f.title}</h3><p>{f.desc}</p></li>)}
              </ol>
            </div>
          </section>

          <section className="lp-proof" id="stats">
            <div className="lp-wrap">
              <div className="lp-head" data-reveal>
                <h2>Selesai belum tentu bisa. Kami pisahkan keduanya.</h2>
                <p>Statistikmu mencatat tiga bukti yang berbeda. Angka di bawah adalah contoh tampilan.</p>
              </div>
              <dl className="proof">
                {[
                  { n: "12", t: "Sesi selesai", d: "Draf dan jawabanmu tersimpan, jadi kamu bisa melihat apa yang benar-benar pernah kamu tulis.", w: 100 },
                  { n: "9", t: "Misi memenuhi kriteria", d: "Dinilai dari informasi dan struktur yang diminta. Contoh bukan satu-satunya jawaban yang diterima.", w: 75 },
                  { n: "5", t: "Berhasil lagi setelah jeda", d: "Pola yang sama dipakai lagi di situasi baru. Ini bukti yang paling jujur.", w: 42 },
                ].map((p, i) => (
                  <div key={p.t} data-reveal style={vars({ "--w": `${p.w}%`, "--d": i })}>
                    <dt>{p.t}</dt>
                    <dd className="proof-n">{p.n}</dd>
                    <dd className="proof-d">{p.d}</dd>
                    <span className="proof-bar" aria-hidden="true" />
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="lp-ticket">
            <div className="lp-wrap ticket-grid">
              <div className="ticket-photo"><Photo name="jembatan" alt="Kereta kuning melintasi Oberbaumbrücke di Berlin" sizes="(min-width: 1024px) 42vw, 90vw" /></div>
              <div>
                <h2 data-reveal>Tiket pertamamu Rp0.</h2>
                <p className="ticket-lead" data-reveal>Coba sprint A1 lengkap tanpa pembayaran dan tanpa akun. Progresmu tersimpan di perangkat ini.</p>
                <div className="ticket" data-reveal>
                  <div className="ticket-main">
                    <span className="ticket-label">Fahrkarte</span>
                    <p className="ticket-route"><b>Nol</b><span aria-hidden="true" /><b>A1</b></p>
                    <ul>
                      {["30 sesi A1 bawaan", "Misi untuk 4 tujuan belajar", "Listening, writing, speaking, dan review berjarak"].map((f) => (
                        <li key={f}><Check size={17} aria-hidden="true" /> {f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="ticket-stub">
                    <b>Rp0</b>
                    <Link href="/onboarding" className="lp-btn lp-btn-dark">Ambil tiket <ArrowRight size={18} aria-hidden="true" /></Link>
                  </div>
                </div>
                <p className="ticket-note">Harga paket lanjutan belum ditetapkan. Halaman ini tidak memproses pembayaran.</p>
              </div>
            </div>
          </section>

          <section className="lp-faq" id="faq">
            <div className="lp-wrap faq-grid">
              <h2 data-reveal>Yang sering ditanyakan.</h2>
              <FAQ />
            </div>
          </section>

          <section className="lp-final">
            <div className="lp-final-media"><Photo name="ubahn" alt="" sizes="130vw" /></div>
            <div className="lp-wrap" data-reveal>
              <h2><span lang="de">Einsteigen, bitte.</span></h2>
              <p>Silakan naik. Hari pertamamu dalam bahasa Jerman mulai dari sini.</p>
              <Link href="/onboarding" className="lp-btn lp-btn-dark">Mulai dari A1.1 <ArrowRight size={20} aria-hidden="true" /></Link>
            </div>
          </section>
        </main>

        <MarketingFooter />
      </div>
    </>
  );
}
