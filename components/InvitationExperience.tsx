"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, Clock, MapPin, Navigation } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const eventDate = new Date("2026-06-28T21:00:00+03:00").getTime();
const mapUrl =
  "https://www.google.com/maps/place/100+Photo+Location/@29.3174793,30.8638429,858m/data=!3m2!1e3!4b1!4m6!3m5!1s0x1459794061ead4e7:0xb01baec8289a4a09!8m2!3d29.3174793!4d30.8638429!16s%2Fg%2F11sm8xkgyk?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D";

const reveal: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)", transform: "translateY(18px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transform: "translateY(0px)",
    transition: { duration: 0.72, ease: [0.23, 1, 0.32, 1] },
  },
};

const heroLines = [
  "بسم الله الرحمن الرحيم",
  "محمود",
  "و",
  "ندي",
  "يتشرفان بدعوتكم لحضور",
  "كتب كتابهما",
  "28 . 06 . 2026",
  "الساعة التاسعة مساءً",
];

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => {
    if (now === null) {
      return [
        { label: "يوم", value: 0 },
        { label: "ساعة", value: 0 },
        { label: "دقيقة", value: 0 },
        { label: "ثانية", value: 0 },
      ];
    }

    const distance = Math.max(eventDate - now, 0);
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    return [
      { label: "يوم", value: days },
      { label: "ساعة", value: hours },
      { label: "دقيقة", value: minutes },
      { label: "ثانية", value: seconds },
    ];
  }, [now]);
}

function Section({
  children,
  className = "",
  tone = "main",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "main" | "secondary";
}) {
  return (
    <motion.section
      className={`floral-corner relative w-full overflow-hidden ${
        tone === "secondary" ? "bg-section" : "bg-parchment"
      } ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      variants={reveal}
    >
      <div className="mx-auto w-full max-w-[480px] px-5 py-12">{children}</div>
    </motion.section>
  );
}

function DetailItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CalendarDays;
  label: string;
  value: string;
}) {
  const isLtrValue = /^[\dA-Za-z]/.test(value);

  return (
    <div className="flex items-center gap-4 rounded-[0.5rem] border border-soft-border bg-parchment-light p-4 shadow-soft">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mauve/10 text-plum">
        <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
      </span>
      <div>
        <p className="text-sm text-mauve">{label}</p>
        <p className="mt-1 font-semibold text-ink" dir={isLtrValue ? "ltr" : "rtl"}>
          {value}
        </p>
      </div>
    </div>
  );
}

export default function InvitationExperience() {
  const [started, setStarted] = useState(false);
  const [opened, setOpened] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef, { amount: 0.32 });
  const reduceMotion = useReducedMotion();
  const countdown = useCountdown();

  useEffect(() => {
    if (!started || reduceMotion) return;

    const video = videoRef.current;
    if (!video) return;
    if (!video.src) {
      video.src = "/hero-video.webm";
      video.load();
    }

    if (heroInView) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [heroInView, reduceMotion, started]);

  function openInvitation() {
    if (started) return;
    setStarted(true);

    window.setTimeout(() => {
      setOpened(true);
    }, reduceMotion ? 250 : 1750);
  }

  return (
    <main className="min-h-screen bg-parchment text-ink">
      <section
        ref={heroRef}
        className="relative isolate grid min-h-[100svh] overflow-hidden"
        aria-label="دعوة كتب كتاب محمود وندي"
      >
        <div className="absolute inset-0 -z-20 bg-plum">
          {reduceMotion || !started ? (
            <img
              src="/hero-poster.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <video
              ref={videoRef}
              className="h-full w-full object-cover object-center"
              src="/hero-video.webm"
              muted
              loop
              playsInline
              preload="metadata"
              poster="/hero-poster.jpg"
              aria-hidden="true"
            />
          )}
        </div>

        <motion.div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#3F3038]/18 via-[#74445F]/18 to-[#FCFAF7]/36"
          initial={{ opacity: 0 }}
          animate={{ opacity: started ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 1.4, ease: [0.23, 1, 0.32, 1] }}
        />

        <AnimatePresence>
          {!opened && (
            <motion.div
              className="opening-scene absolute inset-0 z-20 grid place-items-center px-5"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(8px)" }}
              transition={{ duration: reduceMotion ? 0.1 : 0.55, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="grid w-full place-items-center">
                <motion.div
                  className="envelope-stage relative"
                  animate={{ transform: "translateY(0px) scale(1)" }}
                  transition={{ duration: 1.15, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="luxury-envelope" aria-hidden="true">
                    <div className="envelope-back-panel" />
                    <motion.div
                      className="envelope-card-peek"
                      initial={false}
                      animate={
                        started
                          ? {
                              opacity: [1, 1, 0.96],
                              transform: reduceMotion
                                ? "translateY(-16px) scale(1.01)"
                                : "translateY(-116px) scale(1.1)",
                            }
                          : { opacity: 1, transform: "translateY(0px) scale(1)" }
                      }
                      transition={{ duration: reduceMotion ? 0.2 : 1.45, delay: reduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
                    />
                    <div className="envelope-side-flap left" />
                    <div className="envelope-side-flap right" />
                    <div className="envelope-front-pocket" />
                    <div className="envelope-bottom-flap" />
                    <div className="envelope-flap" data-open={started} />
                  </div>
                  <motion.button
                    type="button"
                    onClick={openInvitation}
                    className="wax-seal absolute left-1/2 top-[48%] z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer outline-none ring-offset-4 ring-offset-parchment focus-visible:ring-2 focus-visible:ring-plum"
                    aria-label="افتح الدعوة"
                    whileTap={{ scale: 0.95 }}
                    animate={
                      started
                        ? { opacity: 0, filter: "blur(5px)", transform: "translate(-50%, -50%) scale(0.95)" }
                        : {
                            opacity: 1,
                            filter: "blur(0px)",
                            transform: [
                              "translate(-50%, -50%) scale(1)",
                              "translate(-50%, -50%) scale(1.018)",
                              "translate(-50%, -50%) scale(1)",
                            ],
                            boxShadow: [
                              "0 12px 28px rgba(93, 51, 75, 0.16)",
                              "0 15px 34px rgba(93, 51, 75, 0.2)",
                              "0 12px 28px rgba(93, 51, 75, 0.16)",
                            ],
                          }
                    }
                    transition={
                      started
                        ? { duration: 0.46, ease: [0.23, 1, 0.32, 1] }
                        : { duration: 3.1, ease: [0.23, 1, 0.32, 1], repeat: Infinity }
                    }
                  />
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="mx-auto flex min-h-[100svh] w-full max-w-[480px] flex-col items-center justify-center px-6 py-10 text-center text-parchment-light"
          initial="hidden"
          animate={opened ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.13, delayChildren: 0.12 },
            },
          }}
        >
          {heroLines.map((line, index) => (
            <motion.p
              key={line + index}
              className={[
                "text-cream-shadow",
                index === 0 ? "mb-8 font-body text-lg" : "",
                index === 1 || index === 3 ? "font-heading text-6xl leading-[1.02]" : "",
                index === 2 ? "font-heading text-3xl leading-none text-parchment-light/86" : "",
                index === 4 ? "mt-8 text-lg" : "",
                index === 5 ? "font-heading text-4xl" : "",
                index === 6 ? "mt-8 font-body text-xl font-semibold tracking-[0.18em]" : "",
                index === 7 ? "mt-3 text-lg" : "",
              ].join(" ")}
              variants={reveal}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>
      </section>

      <div className="bg-parchment">
        <Section>
          <div className="rounded-[0.65rem] border border-soft-border bg-parchment-light px-5 py-9 text-center shadow-soft">
            <p className="font-heading text-2xl text-plum">بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ</p>
            <p className="mx-auto mt-6 max-w-[32ch] font-heading text-[1.75rem] leading-[1.9] text-plum">
              ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾
            </p>
            <div className="mx-auto my-8 h-px w-24 bg-soft-border" />
            <p className="mx-auto max-w-[31ch] text-lg leading-9">
              بكل الحب والسرور<br />
              نتشرف بدعوتكم لمشاركتنا أجمل لحظاتنا<br />
              وحضور كتب كتاب
            </p>
            <p className="mt-7 font-heading text-5xl leading-tight text-plum">
              محمود<br />
              <span className="text-3xl text-mauve">و</span><br />
              ندي
            </p>
            <p className="mx-auto mt-7 max-w-[30ch] text-lg leading-9">
              وذلك يوم الأحد<br />
              28 يونيو 2026<br />
              في تمام الساعة التاسعة مساءً<br />
              بقاعة<br />
              <span className="font-semibold text-plum" dir="ltr">
                100 Photo Location
              </span>
            </p>
            <p className="mt-7 font-heading text-3xl text-plum">
              حضوركم يسعدنا<br />
              ويزيد فرحتنا بهجة
            </p>
          </div>
        </Section>

        <Section className="pt-2" tone="secondary">
          <h2 className="font-heading text-4xl text-plum">تفاصيل كتب الكتاب</h2>
          <div className="mt-7 grid gap-4">
            <DetailItem icon={CalendarDays} label="اليوم والتاريخ" value="الأحد 28 يونيو 2026" />
            <DetailItem icon={Clock} label="الموعد" value="الساعة التاسعة مساءً" />
            <DetailItem icon={MapPin} label="المكان" value="100 Photo Location" />
          </div>
        </Section>

        <Section className="pt-4">
          <div className="text-center">
            <p className="text-sm font-semibold tracking-[0.22em] text-mauve">باقي على الموعد</p>
            <h2 className="mt-3 font-heading text-4xl text-plum">عد تنازلي للفرحة</h2>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3">
            {countdown.map((item) => (
              <div
                key={item.label}
                className="rounded-[0.6rem] border border-soft-border bg-parchment-light px-3 py-5 text-center shadow-soft"
              >
                <p className="font-heading text-4xl text-plum">{String(item.value).padStart(2, "0")}</p>
                <p className="mt-1 text-sm font-medium text-mauve">{item.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="pt-4" tone="secondary">
          <div className="text-center">
            <h2 className="font-heading text-4xl text-plum">المكان والخريطة</h2>
            <p className="mx-auto mt-3 max-w-[30ch] leading-7 text-ink/78">
              يسعدنا حضوركم في 100 Photo Location، ويمكنكم فتح الاتجاهات مباشرة من الزر أسفل الخريطة.
            </p>
          </div>
          <div className="mt-7 overflow-hidden rounded-[0.8rem] border border-soft-border bg-parchment-light shadow-soft">
            <iframe
              title="خريطة 100 Photo Location"
              src="https://maps.google.com/maps?q=100%20Photo%20Location%4029.3174793,30.8638429&z=16&output=embed"
              className="h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-6 flex min-h-12 w-full max-w-[310px] cursor-pointer items-center justify-center gap-2 rounded-full bg-plum px-5 py-3 text-center font-semibold text-parchment-light shadow-soft outline-none transition duration-200 hover:bg-mauve focus-visible:ring-2 focus-visible:ring-plum focus-visible:ring-offset-4 focus-visible:ring-offset-parchment active:scale-[0.98]"
          >
            <Navigation aria-hidden="true" size={19} strokeWidth={1.8} />
            افتح الموقع على الخريطة
          </a>
        </Section>

        <Section className="pb-14 pt-4">
          <div className="rounded-[0.65rem] border border-soft-border bg-parchment-light px-6 py-9 text-center shadow-soft">
            <p className="font-heading text-4xl leading-relaxed text-plum">
              اللهم بارك لهما<br />
              وبارك عليهما<br />
              واجمع بينهما في خير
            </p>
          </div>
        </Section>
      </div>

      <footer className="bg-mauve px-5 py-8 text-center text-parchment-light">
        <p className="font-heading text-3xl">محمود وندي</p>
        <p className="mt-2 text-sm text-parchment-light/78">28 يونيو 2026</p>
      </footer>
    </main>
  );
}
