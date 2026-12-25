// src/components/Daftar.tsx
import { MessageCircle } from "lucide-react";
import { FormDaftar } from "@/components/FormDaftar";
import { siteConfig } from "@/config/site";

export function Daftar() {
  return (
    <section
      id="daftar"
      className="section-spacing bg-[var(--surface)]"
      aria-labelledby="daftar-heading"
    >
      <div className="container-site">
        <div className="text-center mb-12 lg:mb-16">
          <span className="badge mb-4 inline-flex">Daftar</span>
          <h2
            id="daftar-heading"
            className="font-heading font-bold text-[var(--deep-green)] text-[28px] lg:text-[40px] mb-4"
          >
            Jadwalkan jemput jelantahmu
          </h2>
          <p className="text-[var(--text-muted)] text-[16px] lg:text-[18px] max-w-lg mx-auto">
            Isi form singkat ini, tim JelantahKu akan menghubungimu lewat
            WhatsApp untuk mengatur jadwal jemput di Semarang.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="card lg:col-span-2">
            <FormDaftar />
          </div>

          <aside className="card" aria-labelledby="daftar-wa-heading">
            <div className="icon-circle icon-circle-seafoam mb-4">
              <MessageCircle size={22} aria-hidden="true" />
            </div>
            <h3
              id="daftar-wa-heading"
              className="font-heading font-semibold text-[var(--deep-green)] text-[18px] mb-2"
            >
              Lebih suka WhatsApp?
            </h3>
            <p className="text-[var(--text-muted)] text-[15px] leading-relaxed mb-5">
              Tanya-tanya dulu juga boleh. Sampaikan nama, kecamatan, dan
              perkiraan volume jelantahmu, kami balas pada jam layanan.
            </p>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=Halo%20JelantahKu%2C%20saya%20ingin%20bertanya%20tentang%20setoran%20minyak%20jelantah.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              Chat WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
