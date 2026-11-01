import { motion } from "framer-motion";

function InvitationMessage() {
  return (
    <section className="relative overflow-hidden bg-[#faf3e9] px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#a78351]">
          Sizga samimiy taklifimiz bor
        </p>

        <div className="mb-8 text-5xl text-[#b99a68]">❝</div>

        <h2 className="mb-8 font-['Great_Vibes'] text-5xl text-[#70471f] sm:text-7xl">
          Hurmatli mehmonlar!
        </h2>

        <p className="text-lg leading-9 text-[#85694b] sm:text-xl sm:leading-10">
          Hayotimizning eng go‘zal va unutilmas kunida siz azizlarni yonimizda
          ko‘rish biz uchun katta baxt.
          <br />
          <br />
          Sizni quvonchimizga sherik bo‘lishga va ushbu unutilmas kunimizni biz
          bilan birga nishonlashga chin qalbimizdan taklif qilamiz.
        </p>

        <div className="my-10 flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-[#c6ad83]" />
          <span className="text-2xl text-[#b99a68]">♡</span>
          <span className="h-px w-16 bg-[#c6ad83]" />
        </div>

        <p className="font-['Great_Vibes'] text-5xl text-[#70471f] sm:text-6xl">
          Hurmat va muhabbat bilan
        </p>

        <p className="mt-5 text-lg tracking-[0.2em] text-[#a78351]">
          LUQMON & GULSHODA
        </p>
      </motion.div>
    </section>
  );
}

export default InvitationMessage;
