// src/components/Hero.tsx
import { CalendarCheck, Coins, MapPin, PackageCheck } from "lucide-react";

// Pratinjau produk bergaya mockup/dashboard. Nilai sengaja placeholder
// ("—" dan label status) sampai skema poin dikonfirmasi tim — lihat
// placeholder [ISI] di src/config/site.ts. Jangan isi angka contoh di sini.
const pratinjau = [
  {
    icon: Coins,
    label: "Saldo poin",
    nilai: "—",
    keterangan: "Poin masuk setelah penimbangan",
  },
  {
    icon: PackageCheck,
    label: "Jeriken aktif",
    nilai: "—",
    keterangan: "Status setoran yang sedang berjalan",
  },
  {
    icon: CalendarCheck,
    label: "Jadwal ambil",
    nilai: "—",
    keterangan: "Jadwal jemput berikutnya",
  },
];

export function Hero() {
  return (
    <section
      id="beranda"
      className="section-spacing bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="container-site">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Teks */}
          <div className="flex-1 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            <span className="badge mb-6 inline-flex">
              <MapPin size={16} aria-hidden="true" /> Melayani Semarang
            </span>

            <h1
              id="hero-heading"
              className="font-heading font-bold text-[var(--deep-green)] leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
            >
              Setorkan{" "}
              <span className="underline-wave">Minyak Jelantah</span>
              <br />
              kamu, Dapat Saldo
            </h1>

            <p className="text-[var(--text-muted)] text-[17px] lg:text-[18px] leading-[1.65] mb-8 max-w-[540px] mx-auto lg:mx-0">
              JelantahKu menjemput minyak jelantah dari rumah tangga dan warung
              di Semarang. Minyakmu ditimbang, kamu dapat poin yang bisa
              ditukar — sambil ikut menjaga lingkungan.
            </p>

            {/* Masalah singkat */}
            <p className="text-[14px] text-[var(--text-muted)] mb-8 max-w-[480px] mx-auto lg:mx-0 leading-relaxed">
              Jelantah dibuang ke saluran air merusak lingkungan. Dipakai
              berulang-ulang membahayakan kesehatan. Ada pilihan yang lebih
              baik — setor ke JelantahKu.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a href="#daftar" className="btn-primary">
                Jadwalkan Jemput
              </a>
              <a href="#cara-kerja" className="btn-secondary">
                Lihat Cara Kerja
              </a>
            </div>
          </div>

          {/* Pratinjau produk */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="rounded-xl bg-[var(--deep-green)] p-5 md:p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between mb-5">
                <p className="text-white font-heading font-bold text-[18px]">
                  JelantahKu
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--seafoam)] px-3 py-1 text-[12px] font-semibold text-[var(--deep-green)]">
                  <MapPin size={13} aria-hidden="true" /> Semarang
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {pratinjau.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 rounded-xl bg-white p-4 border border-[var(--border)]"
                    >
                      <div className="icon-circle icon-circle-seafoam">
                        <Icon size={22} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[var(--text-muted)]">
                          {item.label}
                        </p>
                        <p className="font-heading font-bold text-[20px] leading-tight text-[var(--deep-green)]">
                          {item.nilai}
                        </p>
                        <p className="text-[13px] text-[var(--text-muted)]">
                          {item.keterangan}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 text-[13px] leading-relaxed text-white/80">
                Satu tetes, satu perubahan — setoranmu tercatat dari
                penimbangan sampai poin masuk.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
