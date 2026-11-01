import { useEffect, useState } from "react";

const weddingDate = new Date("2026-12-20T16:00:00").getTime();

function Countdown() {
  const calculateTime = () => {
    const difference = weddingDate - new Date().getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const items = [
    { value: time.days, label: "Kun" },
    { value: time.hours, label: "Soat" },
    { value: time.minutes, label: "Daqiqa" },
    { value: time.seconds, label: "Soniya" },
  ];

  return (
    <section
      id="countdown"
      className="relative bg-[#faf3e9] px-5 py-20 sm:px-10"
    >
      <div className="mx-auto max-w-5xl text-center">
        <div className="mb-12 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#b99a68] sm:w-24" />

          <h2 className="font-['Great_Vibes'] text-5xl text-[#70471f] sm:text-6xl">
            To‘yga qolgan vaqt
          </h2>

          <span className="h-px w-12 bg-[#b99a68] sm:w-24" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#e6d2b8] bg-[#fffaf3] px-4 py-8 shadow-sm"
            >
              <p className="font-serif text-4xl text-[#70471f] sm:text-6xl">
                {String(item.value).padStart(2, "0")}
              </p>

              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-[#a78351] sm:text-base">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Countdown;
