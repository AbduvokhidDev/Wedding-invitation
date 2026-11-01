import { motion } from "framer-motion";
import { CalendarDays, Clock, Heart, MapPin } from "lucide-react";

function WeddingDetails() {
  const details = [
    {
      icon: CalendarDays,
      title: "Sana",
      value: "20-dekabr, 2026",
      description: "Yakshanba",
    },
    {
      icon: Clock,
      title: "Vaqt",
      value: "16:00",
      description: "Mehmonlarni kutib olish",
    },
    {
      icon: MapPin,
      title: "Manzil",
      value: "Grand Palace",
      description: "To‘y saroyi, Toshkent",
    },
  ];

  return (
    <section
      id="details"
      className="relative overflow-hidden bg-[#f7ecdc] px-5 py-24 sm:px-10"
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#d8b98c]/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-16 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#b99a68] sm:w-24" />

          <h2 className="font-['Great_Vibes'] text-5xl text-[#70471f] sm:text-6xl">
            To‘y marosimi
          </h2>

          <span className="h-px w-12 bg-[#b99a68] sm:w-24" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="grid gap-5 sm:grid-cols-3">
            {details.map((detail, index) => {
              const Icon = detail.icon;

              return (
                <motion.div
                  key={detail.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="rounded-2xl border border-[#e5cfb0] bg-[#fffaf3] px-4 py-8 text-center shadow-sm"
                >
                  <Icon className="mx-auto mb-5 h-7 w-7 text-[#a87940]" />

                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#a78351]">
                    {detail.title}
                  </p>

                  <h3 className="text-lg font-medium text-[#70471f]">
                    {detail.value}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#92785b]">
                    {detail.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl border-4 border-[#fffaf3] shadow-xl"
          >
            <img
              src="/images/toyxona.jpeg"
              alt="To‘y saroyi"
              className="h-[350px] w-full object-cover sm:h-[420px]"
            />
          </motion.div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://maps.google.com/?q=Grand+Palace+Tashkent"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#a87940] px-8 py-4 text-sm font-medium text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#875c2d]"
          >
            <MapPin size={18} />
            Xaritani ochish
            <span>→</span>
          </a>

          <div className="mt-8 flex items-center justify-center gap-3 text-[#b99a68]">
            <span className="h-px w-12 bg-[#c6ad83]" />
            <Heart size={18} />
            <span className="h-px w-12 bg-[#c6ad83]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeddingDetails;
