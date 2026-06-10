import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lang, translations, EXCLUDED_GCP_NOTICE } from "./types";

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const isAr = lang === "ar";
  const t = translations[lang];

  const [fireSimulated, setFireSimulated] = useState(false);
  const [notificationSent, setNotificationSent] = useState(false);
  const [activeCall, setActiveCall] = useState(false);

  const getProgressWidth = (val: string) => {
    const match = val.match(/([\d.]+)/);
    return match ? parseFloat(match[1]) : 0;
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(0);

  // Dynamically set RTL mode of document body when language changes
  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  // Cinematic loop logic with custom fade-in and fade-out transition
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animFrameId: number;

    const checkVideoTime = () => {
      if (video.duration) {
        const current = video.currentTime;
        const duration = video.duration;

        // Fade in over 0.5s at the start (opacity 0 to 1)
        if (current < 0.5) {
          setVideoOpacity(current / 0.5);
        }
        // Fade out over 0.5s before the end (opacity 1 to 0)
        else if (current > duration - 0.5) {
          const remaining = duration - current;
          setVideoOpacity(Math.max(0, remaining / 0.5));
        }
        // Full opacity in between
        else {
          setVideoOpacity(1);
        }
      }
      animFrameId = requestAnimationFrame(checkVideoTime);
    };

    animFrameId = requestAnimationFrame(checkVideoTime);

    const handleEnded = () => {
      setVideoOpacity(0);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(e => console.log("Video play exception:", e));
        }
      }, 100); // Wait 100ms before resetting currentTime and playing
    };

    video.addEventListener("ended", handleEnded);

    // Prevent audio or interrupt failures by triggering initial play safely
    video.play().catch(e => console.log("Video auto play started:", e));

    return () => {
      cancelAnimationFrame(animFrameId);
      if (video) {
        video.removeEventListener("ended", handleEnded);
      }
    };
  }, []);

  return (
    <div className={`min-h-screen bg-white font-sans ${isAr ? "font-arabic" : "font-sans"} text-[#072a2c] relative overflow-x-hidden selection:bg-skyd-mint/30 selection:text-skyd-dark`}>
      {/* BACKGROUND DECORATIVE WATERMARKS (Silent organic ambient green shapes resembling soil/silt flow) */}
      <div className="absolute top-[10%] left-[-10vw] w-[50vw] h-[50vw] rounded-full bg-emerald-500/3 blur-[140px] pointer-events-none" />
      <div className="absolute top-[60%] right-[-10vw] w-[60vw] h-[60vw] rounded-full bg-skyd-green/3 blur-[160px] pointer-events-none" />

      {/* FLOATING LANGUAGE TOGGLE */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          id="lang-toggle-button"
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="px-4 py-2 text-xs font-semibold rounded-full bg-[#000000] text-white hover:bg-[#000000]/80 transition-all shadow-md active:scale-95 cursor-pointer"
        >
          {lang === "en" ? "العربية" : "English"}
        </button>
      </div>

      {/* SECTION 1: HERO CONTAINER */}
      <header 
        id="hero-section" 
        className="relative w-full h-[80vh] min-h-[500px] overflow-hidden bg-white z-10 flex flex-col items-center justify-center"
      >
        {/* Background video layer (z-0) */}
        <div 
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        >
          <video
            ref={videoRef}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
            muted
            playsInline
            autoPlay
            className="w-full h-full object-cover transition-opacity duration-75 scale-[1.14] origin-center"
            style={{ opacity: videoOpacity }}
          />
          {/* Gradient overlay on video */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-transparent to-white" />
        </div>

        {/* Hero content aligned centered with high aesthetic value (z-10) */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
          {/* Headline with custom styles */}
          <motion.h1 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl sm:text-9xl md:text-[11rem] font-black tracking-[0.12em] pl-[0.12em] text-center skyd-gradient-text select-none uppercase"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            SKYD
          </motion.h1>


        </div>
      </header>

      {/* SECTION 2: AGRICULTURAL CHALLENGES */}
      <section id="problem-section" className="py-28 md:py-36 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-b border-gray-100">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20 space-y-4"
        >
          <span className="text-xs font-extrabold font-mono text-skyd-green tracking-[0.25em] pl-[0.25em] uppercase bg-skyd-green/5 px-4 py-2 rounded-full inline-block">
            {lang === "ar" ? "أولاً: التحديات البيئية والمائية" : "FIRST: ENVIRONMENTAL & WATER CHALLENGES"}
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading uppercase tracking-widest text-skyd-dark leading-tight">
            {t.problem.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-sans font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            {t.problem.subtitle}
          </p>
        </motion.div>

        {/* Challenge grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.problem.cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group hover:border-skyd-green/20 hover:shadow-md transition-all duration-300"
            >
              <span className="absolute top-5 right-5 text-xs font-bold font-mono text-[#d4993a] bg-yellow-50 px-3 py-1.5 rounded uppercase tracking-wider">
                {card.stat}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-skyd-green/5 flex items-center justify-center text-skyd-green mb-8 group-hover:bg-skyd-green group-hover:text-white transition-all duration-300">
                <span className="font-mono text-sm font-black">{idx + 1}</span>
              </div>
              <h4 className="text-lg font-extrabold text-skyd-dark font-heading pb-2 uppercase tracking-wide">
                {card.title}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed font-sans font-light">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: THE SOLUTION ECOSYSTEM */}
      <section id="solution-section" className="py-28 md:py-36 bg-slate-50/30 border-b border-skyd-green/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
            {/* Left side text descriptors */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1 space-y-6 text-left"
            >
              <span className="text-xs font-extrabold font-mono text-skyd-green tracking-[0.25em] pl-[0.25em] uppercase bg-skyd-green/5 px-4 py-2 rounded-full inline-block">
                {lang === "ar" ? "ثانياً: الحل التقني المتكامل" : "SECOND: COGNITIVE SYSTEM INTEGRATION"}
              </span>
              <h2 className="text-4xl sm:text-5xl font-black font-heading uppercase tracking-widest text-skyd-dark leading-tight">
                {t.solution.title}
              </h2>
              <p className="text-base text-slate-500 font-sans font-light leading-relaxed">
                {t.solution.subtitle}
              </p>
              <div className="p-5 rounded-2xl border border-skyd-green/10 bg-skyd-green/5 text-sm text-skyd-dark font-medium font-sans leading-relaxed">
                <span>{t.solution.tagline}</span>
              </div>
            </motion.div>

            {/* Right side ecosystem cluster cards */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {t.solution.cards.map((card, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="bg-white p-8 rounded-3xl border border-gray-150 shadow-sm hover:border-skyd-green/20 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex gap-3 items-center mb-4">
                    <div className="w-1.5 h-6 bg-skyd-green rounded-full shadow-sm" />
                    <h4 className="text-lg font-extrabold text-skyd-dark font-heading uppercase tracking-wide">
                      {card.title}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed font-sans font-light">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: AGRICULTURAL VACCINE PROTOCOL (Merged directly into the CommandCenter UI for interactive simulation) */}
      <section id="vaccine-section" className="py-28 md:py-36 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto border-b border-gray-100">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20 space-y-4"
        >
          <span className="text-xs font-extrabold font-mono text-skyd-green tracking-[0.2em] uppercase bg-skyd-green/5 px-4 py-2 rounded-full inline-block">
            {lang === "ar" ? "الابتكار الجوهري" : "THE CELLULAR CROP VACCINE"}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black font-heading uppercase tracking-widest text-skyd-dark leading-tight">
            {t.protocol.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            {lang === "ar" ? "أول نموذج رصد وقائي لتجنب الإجهاد الحراري للمحاصيل قبل حدوثه" : "A revolutionary proactive preventative hydration strategy protecting crop structures automatically before thermal damage commences."}
          </p>
        </motion.div>

        {/* Static illustration board for visual richness */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-emerald-50/10 rounded-3xl border border-skyd-green/15 p-10 flex flex-col lg:flex-row justify-between items-center gap-12"
        >
          <div className="flex-1 space-y-6 text-left">
            <h4 className="text-xl font-extrabold text-skyd-dark font-heading uppercase tracking-wider">
              {t.protocol.edgeTitle}
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
              {t.protocol.edgeDesc}
            </p>
            {/* Standard warning indicators */}
            <div className="flex gap-4 bg-white p-5 rounded-2xl border border-skyd-green/10 text-xs font-sans font-light text-skyd-dark leading-relaxed">
              <span className="text-skyd-green font-bold shrink-0 mt-0.5">💡</span>
              <p>
                {lang === "ar"
                  ? "الري بالغمر العشوائي يرفع الرطوبة بعد الضرر مسبباً عفن الجذور وتبخر كامل المياه. سكايد يرفع الرطوبة احترازياً."
                  : "Flooding fields retrospectively creates root suffocation and instant evaporative waste. SKYD schedules preventive transpiration pre-charges."}
              </p>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.protocol.steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -4, scale: 1.03 }}
                className="bg-white p-6 rounded-2xl border border-skyd-green/10 relative shadow-sm hover:border-skyd-green/20 hover:shadow-md transition-all duration-300"
              >
                <span className="text-xs font-mono text-skyd-green font-extrabold block mb-2 uppercase tracking-wider">
                  {step.time}
                </span>
                <h5 className="font-extrabold text-skyd-dark text-sm font-heading mb-1.5 uppercase tracking-wide">{step.title}</h5>
                <p className="text-[11.5px] text-slate-500 leading-relaxed font-sans font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SECTION 5: CUSTOM HARDWARE BLUEPRINTS */}
      <section id="hardware-section" className="py-28 md:py-36 bg-white border-b border-skyd-green/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 space-y-32">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto space-y-4"
          >
            <span className="text-xs font-extrabold font-mono text-skyd-green tracking-[0.25em] pl-[0.25em] uppercase bg-skyd-green/5 px-4 py-2 rounded-full inline-block">
              {lang === "ar" ? "ثالثاً: عتاد الحقل المتين" : "THIRD: ARMORED HARDWARE DEPLOYMENTS"}
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading uppercase tracking-widest text-skyd-dark leading-tight">
              {t.hardware.title}
            </h2>
          </motion.div>

          {/* Static Beautiful Drone Presentation Specs Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 rounded-3xl border border-skyd-green/15 shadow-sm space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-1 space-y-5 text-left">
                <span className="text-xs bg-red-100 text-red-700 font-mono font-bold px-3 py-1.5 rounded-full uppercase tracking-wider inline-block">
                  {t.hardware.drone.slug}
                </span>
                <h3 className="text-3xl font-extrabold font-heading uppercase tracking-wide text-skyd-dark">
                  {t.hardware.drone.title}
                </h3>
                <p className="text-base text-slate-500 font-sans font-light leading-relaxed">
                  {t.hardware.drone.desc}
                </p>
              </div>
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.hardware.drone.specs.map((spec, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-slate-50/50 p-6 rounded-2xl border border-skyd-green/5 hover:border-skyd-green/20 transition-all duration-300"
                  >
                    <span className="text-xs text-slate-400 font-mono block uppercase tracking-wide mb-1.5">{spec.label}</span>
                    <span className="text-base font-bold text-skyd-dark font-sans tracking-tight">{spec.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>


            {/* List of custom diagnostic parts in clean presentation form */}
            <div className="border-t border-gray-100 pt-8">
              <h4 className="text-xs font-mono font-extrabold text-skyd-green uppercase tracking-widest mb-6">
                {lang === "ar" ? "تفاصيل بناء المنظومة" : "DIAGNOSTIC ARCHITECTURE COMPONENTS"}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {t.hardware.drone.parts.map((part, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="bg-[#10b981]/5 p-5 rounded-2xl border border-[#10b981]/15"
                  >
                    <h5 className="font-extrabold text-skyd-dark text-sm mb-1.5 font-sans uppercase tracking-wide">{part.name}</h5>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">{part.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Static Beautiful Sensor Presentation Specs Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 rounded-3xl border border-skyd-green/15 shadow-sm space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-1 space-y-5 text-left">
                <span className="text-xs bg-emerald-100 text-emerald-800 font-mono font-bold px-3 py-1.5 rounded-full uppercase tracking-wider inline-block">
                  {t.hardware.sensors.slug}
                </span>
                <h3 className="text-3xl font-extrabold font-heading uppercase tracking-wide text-skyd-dark">
                  {t.hardware.sensors.title}
                </h3>
                <p className="text-base text-slate-500 font-sans font-light leading-relaxed">
                  {t.hardware.sensors.desc}
                </p>
                {/* Virtual Sensor Engine details */}
                <div className="mt-5 p-5 rounded-2xl bg-emerald-50/40 border border-[#10b981]/15 text-xs text-slate-600 space-y-2">
                  <h4 className="font-extrabold text-skyd-dark font-sans uppercase tracking-wide">{t.hardware.sensors.vseHeading}</h4>
                  <p className="font-light leading-relaxed leading-relaxed">{t.hardware.sensors.vseDesc}</p>
                </div>
              </div>
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {t.hardware.sensors.specs.map((spec, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-slate-50/50 p-6 rounded-2xl border border-skyd-green/5 hover:border-skyd-green/20 transition-all duration-300"
                  >
                    <span className="text-xs text-slate-400 font-mono block uppercase tracking-wide mb-1.5">{spec.label}</span>
                    <span className="text-base font-bold text-skyd-dark font-sans tracking-tight">{spec.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* List of custom sensor diagnostic parts in clean presentation form */}
            <div className="border-t border-gray-100 pt-8">
              <h4 className="text-xs font-mono font-extrabold text-skyd-green uppercase tracking-widest mb-6">
                {lang === "ar" ? "قنوات اتصال وقراءة الحساس" : "GROUND STATION SATELLITE CHANNELS & PROBES"}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {t.hardware.sensors.parts.map((part, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="bg-[#10b981]/5 p-5 rounded-2xl border border-[#10b981]/15"
                  >
                    <h5 className="font-extrabold text-skyd-dark text-sm mb-1.5 font-sans uppercase tracking-wide">{part.name}</h5>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">{part.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* INTERACTIVE EMERGENCY FIRE ALERT SIMULATOR */}
            <div className={`border-t border-red-100 pt-8 bg-gradient-to-br from-red-50/10 to-transparent p-6 rounded-3xl border border-dashed border-red-200/20 text-left ${isAr ? "text-right" : "text-left"}`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
                    </span>
                    <span className="text-xs font-mono font-extrabold text-red-500 uppercase tracking-widest">
                      {isAr ? "نظام الإنذار المبكر والحرائق المدمج" : "INTEGRATED WILDFIRE COGNITIVE CORE"}
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-[#072a2c] font-heading uppercase tracking-wide">
                    {isAr ? "محاكي كشف حريق حقل طارق والاتصال التلقائي" : "Tariq Field Fire Detection & Auto-Call Simulator"}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
                    {isAr 
                      ? "جهاز الاستشعار مجهز بكاشف دقيق للحرائق. بمجرد حدوث أي اشتعال، يحدد الموقع الدقيق للعقدة ويرسل فوراً إشعاراً أو يجري مكالمة هاتفية فورية للمزارع." 
                      : "The station includes a dedicated optical fire sensor. Upon fire event trigger, the exact physical GPS coordinate of the affected node is dispatched with an immediate automated voice call."}
                  </p>
                </div>

                <div className="shrink-0">
                  {!fireSimulated ? (
                    <button
                      onClick={() => {
                        setFireSimulated(true);
                        setNotificationSent(true);
                        setActiveCall(false);
                        const t1 = setTimeout(() => {
                          setActiveCall(true);
                        }, 1800);
                        return () => clearTimeout(t1);
                      }}
                      className="px-6 py-3 text-xs font-bold rounded-xl bg-red-600 text-white hover:bg-red-700 active:scale-95 transition-all shadow-md shadow-red-600/10 cursor-pointer uppercase tracking-widest"
                    >
                      {isAr ? "🔥 محاكاة كشف حريق في الحقل" : "🔥 Simulate Field Fire Detection"}
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setFireSimulated(false);
                        setNotificationSent(false);
                        setActiveCall(false);
                      }}
                      className="px-6 py-3 text-xs font-bold rounded-xl bg-slate-800 text-white hover:bg-slate-900 active:scale-95 transition-all cursor-pointer uppercase tracking-widest"
                    >
                      {isAr ? "↩️ إعادة تعيين الحساس" : "↩️ Reset Fire Sensor State"}
                    </button>
                  )}
                </div>
              </div>

              {/* SIMULATION MONITOR SCREEN */}
              <AnimatePresence>
                {fireSimulated && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="mt-6 p-6 rounded-2xl bg-red-50/40 border border-red-100 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
                  >
                    {/* Dispatched Notification Card */}
                    <div className="bg-white p-5 rounded-xl border border-red-200/50 space-y-3 shadow-sm relative overflow-hidden text-left">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-red-600 tracking-wider">
                          [ UPLINK STATUS: FIRED ]
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">1s ago</span>
                      </div>
                      <div className="space-y-2 col-span-1">
                        <span className="text-xs font-bold block text-slate-800 font-heading">
                          {isAr ? "⚠️ إنذار حريق فوري مرسل" : "⚠️ Urgent Live Fire Dispatch"}
                        </span>
                        <div className="p-3 bg-red-50/50 rounded-lg text-xs leading-relaxed font-mono space-y-1">
                          <p className="text-[#a81c1c] font-bold">
                            {isAr ? "محتوى الإشعار:" : "Payload Info:"}
                          </p>
                          <p className="text-slate-600 text-[11px]">
                            {isAr 
                              ? "عاجل: تم رصد حريق نشط في القطاع الشرقي لمزرعة طارق!" 
                              : "CRITICAL: Active fire detected in the eastern sector of Tariq farm!"}
                          </p>
                          <p className="text-slate-700 font-bold mt-1 text-[11px]">
                            📍 GPS: 32.5342° N, 44.4215° E (Node-F5)
                          </p>
                          <p className="text-[10px] text-emerald-600 font-semibold">
                            ✓ {isAr ? "تم تسليم الإشعار الفوري للمزارع" : "Push Notification Sent successfully"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Calling Emergency Telephony Card */}
                    <div className="bg-white p-5 rounded-xl border border-red-200/50 space-y-3 shadow-sm relative overflow-hidden flex flex-col justify-between text-left col-span-1">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#10b981]" />
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-emerald-600 tracking-wider">
                            [ TELEPHONY AUTO-DIAL ]
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {activeCall ? (isAr ? "متصل" : "CONNECTED") : (isAr ? "يرن..." : "DIALING...")}
                          </span>
                        </div>
                        <span className="text-xs font-bold block text-slate-850 font-heading">
                          {isAr ? "📞 نظام مكالمات هاتف الفلاح التلقائي" : "📞 Automated Farmer Call Protocol"}
                        </span>

                        <div className="p-3 bg-slate-50 rounded-lg text-xs font-mono space-y-1.5">
                          <p className="text-slate-600 font-bold">
                            {isAr ? "رقم الهاتف المستهدف:" : "Target Recipient:"}
                          </p>
                          <p className="text-slate-800 text-[11px] font-extrabold tracking-wider">
                            +964 782 XXX XX11
                          </p>
                          {activeCall ? (
                            <div className="mt-2 space-y-1">
                              <span className="inline-block px-2 py-0.5 text-[9px] bg-red-100 text-red-700 rounded font-bold uppercase animate-pulse">
                                {isAr ? "مكالمة فعالة وصوت آلي نشط" : "LIVE CALL TRANSCRIPTION"}
                              </span>
                              <p className="text-slate-500 font-serif italic text-[11px] leading-relaxed">
                                {isAr 
                                  ? '"تحذير أمني: خطر الحريق مرتفع في العقدة 5، الموقع 32.5342 شمالاً، 44.4215 شرقاً"' 
                                  : '"Security alert: Active fire is registered at Node-05, located at 32.5342 N, 44.4215 E"'}
                              </p>
                            </div>
                          ) : (
                            <p className="text-slate-400 italic text-[10.5px] animate-pulse">
                              {isAr ? "جاري الاتصال والطلب الهاتفي..." : "Dialing cell number..."}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Animated Calling feedback rings */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className={`w-2.5 h-2.5 rounded-full ${activeCall ? "bg-emerald-500 animate-ping" : "bg-yellow-500 animate-pulse"}`} />
                        <span className="text-[10px] text-slate-500 font-mono">
                          {activeCall 
                            ? (isAr ? "تم إطلاق المكالمة الهاتفية بنجاح" : "Call ongoing - Farmer warned") 
                            : (isAr ? "جاري طلب الخط الهاتفي للمالك..." : "Initiating network uplink cell call...")}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Satellite Integration specs block */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 rounded-3xl border border-skyd-green/15 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-12 items-center"
          >
            <div className="lg:col-span-1 space-y-4 text-left">
              <span className="text-xs bg-emerald-100 text-skyd-green px-3 py-1.5 rounded-full font-mono font-bold uppercase tracking-wider inline-block">{t.hardware.satellite.slug}</span>
              <h3 className="text-3xl font-extrabold font-heading uppercase tracking-wide text-skyd-dark">{t.hardware.satellite.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-sans font-light">
                {t.hardware.satellite.desc}
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.hardware.satellite.specs.map((spec, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl border border-skyd-green/10"
                >
                  <span className="text-xs text-slate-400 font-mono block uppercase mb-1.5">{spec.label}</span>
                  <span className="text-base font-bold text-skyd-dark font-heading font-medium tracking-tight whitespace-pre-wrap">{spec.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 9: SOCIO-ENVIRONMENTAL PROJECTIONS */}
      <section id="impact-section" className="py-28 md:py-36 bg-white border-t border-b border-skyd-green/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center space-y-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            <span className="text-xs font-extrabold font-mono text-skyd-green tracking-[0.25em] pl-[0.25em] uppercase bg-skyd-green/15 px-4 py-2 rounded-full inline-block">
              {lang === "ar" ? "رابعاً: الأثر البيئي والنمو الوطني" : "FOURTH: IMPACT & PROGRESS CRITERIONS"}
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading uppercase tracking-widest text-skyd-dark leading-tight">
              {t.impact.title}
            </h2>
            <p className="text-base sm:text-lg text-slate-500 font-sans font-light max-w-2xl mx-auto leading-relaxed">
              {t.impact.subtitle}
            </p>
          </motion.div>

          {/* Gigantic stats row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {t.impact.stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white p-8 rounded-3xl border border-skyd-green/10 shadow-sm text-center space-y-3 hover:border-skyd-green/20 hover:shadow-md transition-all duration-300 relative overflow-hidden group"
              >
                <span className="text-5xl md:text-6xl font-black font-heading text-skyd-green block oil-glass-text leading-none select-none">
                  {stat.val}
                </span>

                {/* Modern responsive custom animated progress bar gauge */}
                <div className="w-full max-w-[150px] h-1.5 bg-slate-100/80 rounded-full mx-auto relative overflow-hidden my-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${getProgressWidth(stat.val)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: idx * 0.1 + 0.3, ease: "easeOut" }}
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-emerald-400 to-skyd-green rounded-full"
                  />
                </div>

                <h5 className="font-extrabold text-[#0d7377] text-sm font-heading uppercase tracking-wide mt-2">
                  {stat.label}
                </h5>
                <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP & INTEGRATION RECOVERY CONCLUSION */}
      <section id="conclusion-section" className="py-28 md:py-36 bg-white border-t border-skyd-green/5 text-center relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-xs font-extrabold font-mono text-skyd-green tracking-[0.25em] pl-[0.25em] uppercase bg-skyd-green/10 px-4 py-2 rounded-full inline-block">
              {lang === "ar" ? "خامساً: خارطة التوسع والحل الختامي" : "FIFTH: EXPANSION ROADMAP & VISION"}
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight text-skyd-dark leading-tight uppercase tracking-wider max-w-4xl mx-auto">
              {t.future.title}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left pt-6">
            {t.future.roadmap.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-white p-6 rounded-2xl border border-skyd-green/10 shadow-sm hover:border-skyd-green/20 hover:shadow-md transition-all duration-300"
              >
                <span className="text-xs font-mono font-extrabold text-skyd-green mb-2 block uppercase tracking-wider">LINE {idx + 1}</span>
                <h4 className="font-extrabold font-heading text-sm text-skyd-dark mb-1.5 uppercase tracking-wide">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-sans font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="pt-10 space-y-6"
          >
            <h3 className="text-2xl md:text-4xl font-extrabold font-heading text-skyd-green oil-glass-text max-w-3xl mx-auto uppercase tracking-widest leading-normal">
              {t.future.finalQuote}
            </h3>
          </motion.div>
        </div>
      </section>

      {/* SEAMLESS BRANDED FOOTER SECTION */}
      <footer id="skyd-footer" className="bg-white py-20 px-6 text-[#072a2c]">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center space-y-4 font-mono select-none">
          <span className="text-slate-400 text-sm tracking-[0.3em] font-medium uppercase">
            {lang === "ar" ? "باي" : "BY"}
          </span>
          <h2 
            className="text-5xl sm:text-7xl md:text-8xl font-black skyd-gradient-text tracking-[0.08em] uppercase leading-none select-none"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            {lang === "ar" ? "دلتا وولف" : "DELTA WOLF"}
          </h2>
          <span className="text-slate-500 text-sm tracking-[0.4em] font-bold uppercase mt-1 block">
            {lang === "ar" ? "فريق" : "TEAM"}
          </span>
        </div>
      </footer>
    </div>
  );
}
