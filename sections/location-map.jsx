"use client";

import SectionTitle from "@/components/section-title";

const LOCATION_DATA = {
  eyebrow: "Ubicación",
  title: "Encuéntranos y agenda tu visita",
  subtitle:
    "Ven a conocer nuestro espacio para eventos y recepciones, revisa accesos y coordina tu fecha con nuestro equipo.",
  address: "Av. Huaca Grande, Sunampe 11702, Chincha", // Actualiza con la dirección exacta del local
  reference:
    "Cerca de avenidas principales y de fácil acceso para tus invitados.",
  hours: "Visitas y cotizaciones previa coordinación",
  whatsappHref:
    "https://wa.me/51949619086?text=Hola%20MQ%20Recepciones%2C%20quiero%20consultar%20ubicaci%C3%B3n%20y%20disponibilidad",
  googleMapsUrl:
    "https://www.google.com/maps?cid=17248864318134490612&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF",
  // Reemplaza este src por el enlace "Insertar un mapa" (embed) exacto del local en Google Maps
  embedSrc:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3880.797014929619!2d-76.157152!3d-13.424888!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x911017005df269b3%3A0xef6046b57d5115f4!2sMQ%20Recepciones!5e0!3m2!1ses!2spe!4v1795825898053!5m2!1ses!2spe",
};

export default function LocationMapSection() {
  return (
    <section
      id="ubicacion"
      aria-labelledby="location-heading"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <SectionTitle
        eyebrow={LOCATION_DATA.eyebrow}
        title={LOCATION_DATA.title}
        subtitle={LOCATION_DATA.subtitle}
      />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Columna de información y acciones */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-sm">
          <div className="space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Dirección
              </p>
              <p className="mt-1 text-base sm:text-lg font-medium">
                {LOCATION_DATA.address}
              </p>
              <p className="mt-1 text-sm opacity-75">
                {LOCATION_DATA.reference}
              </p>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Atención y recorridos
              </p>
              <p className="mt-1 text-sm opacity-85">{LOCATION_DATA.hours}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={LOCATION_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-medium bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
            >
              Abrir en Google Maps
            </a>

            <a
              href={LOCATION_DATA.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-medium border border-white/15 hover:bg-white/10 transition-colors"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>

        {/* Columna del mapa */}
        <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-neutral-900">
          <iframe
            title="Mapa de ubicación de MQ Recepciones y Eventos"
            src={LOCATION_DATA.embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
          />
        </div>
      </div>
    </section>
  );
}
