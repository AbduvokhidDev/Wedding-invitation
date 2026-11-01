import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#faf3e9]"
    >
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="relative flex items-center justify-center px-6 py-20 sm:px-12 lg:px-16">
          <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-[#ead6bc]/30 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="relative z-10 max-w-xl text-center"
          >
            <p className="mb-8 text-sm uppercase tracking-[0.35em] text-[#a78351] sm:text-base">
              Bizning baxtli kunimiz
            </p>

            <h1 className="font-['Great_Vibes'] text-7xl leading-tight text-[#70471f] sm:text-8xl md:text-9xl">
              Luqmon
            </h1>

            <div className="my-3 flex items-center justify-center gap-5">
              <span className="h-px w-16 bg-[#b99a68]" />
              <span className="font-['Great_Vibes'] text-5xl text-[#b99a68]">
                &
              </span>
              <span className="h-px w-16 bg-[#b99a68]" />
            </div>

            <h1 className="font-['Great_Vibes'] text-7xl leading-tight text-[#70471f] sm:text-8xl md:text-9xl">
              Gulshoda
            </h1>

            <p className="mx-auto mt-8 max-w-md text-lg leading-8 text-[#85694b] sm:text-xl sm:leading-9">
              Hayotimizning eng go‘zal kunida sizni biz bilan birga bo‘lishga
              taklif qilamiz!
            </p>

            <div className="my-7 text-2xl text-[#b99a68]">♡</div>

            <p className="text-xl tracking-[0.2em] text-[#9a7446] sm:text-2xl">
              20 · 12 · 2026
            </p>

            <a
              href="#countdown"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#a87940] px-8 py-4 text-sm font-medium text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#875c2d] sm:px-10 sm:text-base"
            >
              Taklifnomani ko‘rish
              <span className="text-xl">↓</span>
            </a>
          </motion.div>
        </div>

        <div className="relative min-h-[500px] lg:min-h-screen">
          <img
            src="/images/couple.jpg"
            alt="Kelin va kuyov"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#5b3519]/20 via-transparent to-[#faf3e9]/10" />

          <div className="absolute bottom-10 left-0 right-0 text-center text-white">
            <p className="font-['Great_Vibes'] text-5xl drop-shadow-lg sm:text-6xl">
              Our forever begins
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-[#d7b98a] via-[#f5e5cc] to-[#d7b98a]" />
    </section>
  );
}

export default Hero;
