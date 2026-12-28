import { PhoneIcon } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <>
      {/* Fondo unificado: halos de luz + foto desvanecida sin cortes */}
      <motion.div
        className="fixed inset-0 overflow-hidden -z-20 pointer-events-none"
        initial={{ opacity: 0.4 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Capa fotográfica con desvanecimiento suave hacia abajo y los bordes */}
        <div className="absolute inset-x-0 top-0 h-[85vh] [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,#000_35%,transparent_100%)]">
          <img
            src="/assets/mq_recepciones.webp"
            alt="Celebración y baile en MQ Recepciones"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-25 mix-blend-luminosity"
          />
        </div>

        {/* Halos de luz originales fusionados encima */}
        <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-72 sm:size-104 md:size-130 bg-[#D10A8A]/75 blur-[110px]" />
        <div className="absolute rounded-full top-80 right-0 -translate-x-1/2 size-72 sm:size-104 md:size-130 bg-[#2E08CF]/75 blur-[110px]" />
        <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-72 sm:size-104 md:size-130 bg-[#EFB810]/70 blur-[110px]" />
      </motion.div>

      <motion.section className="flex flex-col items-center w-full overflow-x-clip px-2 sm:px-0 pt-24 sm:pt-32 md:pt-36 pb-16">
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 320,
            damping: 70,
            mass: 1,
          }}
        >
          <p className="text-xs sm:text-sm text-gray-100">
            Celebra sin preocupaciones
          </p>
          <button
            type="button"
            className="btn glass py-1 px-3 text-xs whitespace-nowrap"
          >
            Agenda 2026 - 2027
          </button>
        </motion.div>

        <motion.h1
          className="text-center text-3xl leading-tight sm:text-5xl sm:leading-tight md:text-6xl/19 mt-4 font-semibold tracking-tight max-w-3xl"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
        >
          Creamos momentos inolvidables para tu gran día.
        </motion.h1>

        <motion.p
          className="text-center text-gray-100 text-sm leading-relaxed sm:text-base/7 max-w-md mt-4 sm:mt-6"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 320,
            damping: 70,
            mass: 1,
          }}
        >
          Diseñamos, organizamos y transformamos cada espacio en una experiencia
          única. Desde bodas y quinceañeros hasta eventos corporativos
          inolvidables, nos encargamos de cada detalle.
        </motion.p>

        <motion.div
          className="flex flex-col md:flex-row w-full md:w-auto items-center justify-center gap-3 md:gap-4 mt-6"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
          <Link
            href="/reservar"
            className="btn w-full md:w-auto glass px-6 py-3 text-center whitespace-nowrap"
          >
            Cotiza tu Evento
          </Link>
          <a
            href="tel:+51949619086"
            className="btn w-full md:w-auto glass flex items-center justify-center gap-2 px-6 py-3 whitespace-nowrap"
          >
            <PhoneIcon className="size-4.5 shrink-0" />
            Llámanos
          </a>
        </motion.div>
      </motion.section>
    </>
  );
}
