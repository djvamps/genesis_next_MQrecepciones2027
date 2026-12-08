import { motion } from "framer-motion";

export default function TrustedCompanies() {
  const logos = [
    { src: "/assets/categories/mq_recep1.png", alt: "Bodas y Matrimonios" },
    { src: "/assets/categories/mq_recep3.png", alt: "Quinceañeros" },
    { src: "/assets/categories/mq_recep2.png", alt: "Eventos Corporativos" },
    { src: "/assets/categories/mq_recep4.png", alt: "Fiestas de Graduación" },
    {
      src: "/assets/categories/mq_recep5.png",
      alt: "Aniversarios y Reuniones",
    },
  ];

  return (
    <motion.section
      className="mt-12 sm:mt-16 md:mt-20 px-4 w-full"
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 200, damping: 70, mass: 1 }}
    >
      <p className="text-center text-sm sm:text-base md:text-lg font-medium text-gray-200/90 tracking-wide mb-8 sm:mb-10">
        Nuestra experiencia en cada celebración
      </p>

      <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 sm:gap-10 md:gap-12 max-w-6xl mx-auto w-full px-4">
        {logos.map((logo, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 hover:opacity-100 opacity-85"
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-16 sm:h-20 md:h-24 w-auto object-contain max-w-[140px] sm:max-w-[170px] md:max-w-[200px]"
            />
          </div>
        ))}
      </div>
    </motion.section>
  );
}
