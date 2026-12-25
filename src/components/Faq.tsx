// src/components/Faq.tsx
import { ChevronDown } from "lucide-react";

// Pertanyaan dari draf DESIGN.MD §9. Jawaban yang belum dikonfirmasi tim
// ditandai [ISI] — jangan diganti angka/kebijakan karangan.
const faqs = [
  {
    pertanyaan: "Minyak seperti apa yang diterima?",
    jawaban:
      "Minyak goreng bekas pakai dari dapur, misalnya minyak sawit, jagung, atau kedelai bekas, yang disimpan dalam wadah tertutup. Minyak yang bercampur banyak air, berbau sangat menyengat, atau bukan minyak goreng (seperti oli mesin) tidak kami terima. Rinciannya ada di bagian Panduan.",
  },
  {
    pertanyaan: "Berapa minimal setoran?",
    jawaban:
      "[ISI] Minimal setoran masih ditetapkan tim dan akan diumumkan sebelum peluncuran resmi.",
  },
  {
    pertanyaan: "Bagaimana cara menyiapkan dan menyimpan jelantah?",
    jawaban:
      "Biarkan minyak dingin sempurna setelah memasak, saring partikel besar bila memungkinkan, lalu simpan dalam botol atau jeriken bertutup rapat di tempat teduh.",
  },
  {
    pertanyaan: "Apakah dijemput? Biayanya?",
    jawaban:
      "Ya, untuk wilayah layanan di Semarang setoranmu dijemput setelah kamu mendaftar lewat form atau WhatsApp. [ISI] Ketentuan biaya jemput, bila ada, akan diumumkan sebelum peluncuran resmi.",
  },
  {
    pertanyaan: "Bagaimana poin dihitung dan kapan masuk?",
    jawaban:
      "Poin dihitung dari volume minyak yang diterima saat penimbangan dan masuk ke saldo digitalmu setelah penimbangan selesai. [ISI: 1 liter = X poin] Tarif poin masih ditetapkan tim.",
  },
  {
    pertanyaan: "Poin bisa ditukar dengan apa?",
    jawaban:
      "[ISI] Pilihan penukaran poin masih disiapkan tim dan akan diumumkan sebelum peluncuran resmi.",
  },
  {
    pertanyaan: "Wilayah mana saja yang dilayani?",
    jawaban:
      "Saat ini JelantahKu melayani Kota Semarang. Wilayah lain menyusul setelah layanan di Semarang berjalan.",
  },
  {
    pertanyaan: "Ke mana minyak saya disalurkan?",
    jawaban:
      "Minyak yang terkumpul disalurkan ke industri yang membutuhkannya sebagai bahan baku energi terbarukan, bukan dibuang ke lingkungan.",
  },
  {
    pertanyaan: "Apakah data saya aman?",
    jawaban:
      "Data pendaftaran hanya dipakai JelantahKu untuk menghubungimu terkait layanan pengepulan minyak jelantah. [ISI] Tautan kebijakan privasi resmi menyusul sebelum peluncuran.",
  },
  {
    pertanyaan: "Kapan aplikasinya rilis?",
    jawaban:
      "Aplikasi JelantahKu sedang disiapkan. Sambil menunggu, pendaftaran dan jadwal jemput bisa lewat halaman ini atau WhatsApp. [ISI] Tanggal rilis akan diumumkan di sini.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="section-spacing bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="container-site">
        <div className="text-center mb-12 lg:mb-16">
          <span className="badge mb-4 inline-flex">FAQ</span>
          <h2
            id="faq-heading"
            className="font-heading font-bold text-[var(--deep-green)] text-[28px] lg:text-[40px] mb-4"
          >
            Sering ditanyakan
          </h2>
          <p className="text-[var(--text-muted)] text-[16px] lg:text-[18px] max-w-lg mx-auto">
            Belum ketemu jawabannya? Tanya langsung lewat WhatsApp, kami
            senang membantu.
          </p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.pertanyaan}
              className="group rounded-xl border border-[var(--border)] bg-white"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-heading font-semibold text-[var(--deep-green)] text-[16px] focus-visible:outline-3 focus-visible:outline-[var(--deep-green)] focus-visible:outline-offset-2 rounded-xl">
                {faq.pertanyaan}
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 text-[var(--text-muted)] text-[15px] leading-relaxed">
                {faq.jawaban}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
