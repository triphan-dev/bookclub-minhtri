"use client";

import ConfettiEffect from "@/components/ConfettiEffect";
import Footer from "@/components/Footer";
import { BASE_PATH, assetUrl, eventConfig } from "@/lib/config";
import { downloadInvitationPng } from "@/lib/renderInvitationPng";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Download,
  Loader2,
  Share2,
  Volume2,
  VolumeX
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import EventCalendar from "./EventCalendar";
import VenueLocation from "./VenueLocation";
import YearTimeline from "./YearTimeline";

interface InvitationCardProps {
  salutation?: string | null; // Xưng hô (VD: Đồng chí, Thầy ThS, Bạn...)
  guestName: string;
  guestPosition?: string | null;
  studentId?: string | null; // Hidden when null/empty (e.g. VIP guests)
  slug: string;
}

// Deterministic star positions so visuals match original without Math.random() in render
const COSMIC_STARS = Array.from({ length: 40 }, (_, i) => {
  const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const s2 = Math.sin((i + 1) * 78.233) * 43758.5453;
  const s3 = Math.sin((i + 1) * 39.425) * 43758.5453;
  const r1 = s1 - Math.floor(s1);
  const r2 = s2 - Math.floor(s2);
  const r3 = s3 - Math.floor(s3);
  return {
    width: (r1 * 3 + 1).toFixed(2) + "px",
    height: (r1 * 3 + 1).toFixed(2) + "px",
    top: (r2 * 100).toFixed(2) + "%",
    left: (r3 * 100).toFixed(2) + "%",
    opacity: Number((r1 * 0.6 + 0.4).toFixed(2)),
    duration: Number((r2 * 2 + 1.5).toFixed(2)),
    delay: Number((r3 * 2).toFixed(2)),
  };
});

// Scroll animation wrapper
function ScrollReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// Fade audio helper functions
function fadeAudio(audio: HTMLAudioElement, targetVolume: number, duration: number = 1000): Promise<void> {
  return new Promise((resolve) => {
    const startVolume = audio.volume;
    const volumeDiff = targetVolume - startVolume;
    const steps = 20;
    const stepTime = duration / steps;
    let currentStep = 0;

    const fade = setInterval(() => {
      currentStep++;
      const newVolume = startVolume + (volumeDiff * (currentStep / steps));
      audio.volume = Math.max(0, Math.min(1, newVolume));

      if (currentStep >= steps) {
        clearInterval(fade);
        audio.volume = targetVolume;
        resolve();
      }
    }, stepTime);
  });
}

// Audio control component - auto-start after opening with fade effects
function AudioControl({ shouldPlay }: { shouldPlay: boolean }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasAutoPlayedRef = useRef(false); // Track if auto-play has already happened
  const maxVolume = 0.4;

  useEffect(() => {
    // Create audio element
    const audio = new Audio(assetUrl("/events/sinhnhat8/audio/bg-music.mp3"));
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Auto-play with fade in when shouldPlay becomes true (only once)
  useEffect(() => {
    if (shouldPlay && audioRef.current && !hasAutoPlayedRef.current) {
      hasAutoPlayedRef.current = true; // Mark as auto-played, won't trigger again
      const audio = audioRef.current;
      audio.play().then(() => {
        setIsFading(true);
        fadeAudio(audio, maxVolume, 2000).then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          setIsFading(false);
        });
      }).catch(() => {
        hasAutoPlayedRef.current = false; // Reset if play failed
      });
    }
  }, [shouldPlay]);

  const toggleAudio = async () => {
    if (!audioRef.current || isFading) return;

    const audio = audioRef.current;
    setIsFading(true);

    if (isMuted || !isPlaying) {
      // Turn ON: Fade in
      try {
        await audio.play();
        await fadeAudio(audio, maxVolume, 800);
        setIsMuted(false);
        setIsPlaying(true);
      } catch {
        // Play failed (user interaction required)
      }
    } else {
      // Turn OFF: Fade out then pause
      await fadeAudio(audio, 0, 800);
      audio.pause();
      setIsMuted(true);
      setIsPlaying(false);
    }

    setIsFading(false);
  };

  return (
    <button
      onClick={toggleAudio}
      disabled={isFading}
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all border border-gray-100 rounded-full ${isFading ? "opacity-50" : ""}`}
      aria-label={isMuted ? "Bật nhạc" : "Tắt nhạc"}
    >
      {isMuted ? (
        <VolumeX className="w-5 h-5 text-gray-400" />
      ) : (
        <Volume2 className="w-5 h-5 text-[#3949AB]" />
      )}
    </button>
  );
}

export default function InvitationCard({
  salutation,
  guestName,
  guestPosition,
  studentId,
  slug,
}: InvitationCardProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [playAudio, setPlayAudio] = useState(false);
  const [isTimelineActive, setIsTimelineActive] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadingPng, setDownloadingPng] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    setShowConfetti(true);

    // Play envelope open VFX
    const vfx = new Audio(assetUrl("/audio/envelope-open.mp3"));
    vfx.volume = 0.5;
    vfx.play().catch(() => {});

    // Start background music after a short delay
    setTimeout(() => setPlayAudio(true), 1500);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${BASE_PATH}/${encodeURIComponent(slug)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleDownloadPng = async () => {
    if (downloadingPng) return;
    setDownloadingPng(true);
    try {
      await downloadInvitationPng({
        slug,
        salutation: salutation || null,
        fullName: guestName,
        studentId: studentId || null,
        position: guestPosition || null,
      });
    } finally {
      setDownloadingPng(false);
    }
  };

  const floatingBarTheme = isOpened
    ? "bg-black/25 hover:bg-black/35 text-white/90 border-white/20"
    : "bg-white/80 hover:bg-white text-[#3949AB] border-[#3949AB]/20 shadow-sm";

  return (
    <div className="min-h-screen bg-white">
      {/* Confetti */}
      <AnimatePresence>{showConfetti && <ConfettiEffect />}</AnimatePresence>

      {/* Discreet floating utility pills (keeps original layout & animations untouched) */}
      <div className="fixed top-3 inset-x-0 z-40 px-3 sm:px-5 flex items-center justify-between pointer-events-none">
        <Link
          href="/"
          className={`pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors ${floatingBarTheme}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Tra cứu thiệp</span>
        </Link>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors cursor-pointer ${floatingBarTheme}`}
            title="Sao chép link thiệp mời"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Đã chép link</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sao chép link thiệp</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloadingPng}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors cursor-pointer disabled:opacity-60 ${floatingBarTheme}`}
            title="Tải thiệp về dạng ảnh PNG"
          >
            {downloadingPng ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {downloadingPng ? "Đang tạo..." : "Tải thiệp PNG"}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          // Envelope (closed state) - Redesigned (exact sinhnhat8)
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
          >
            {/* Rich gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#3949AB]/10 via-white to-[#3949AB]/5" />

            {/* Decorative pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%233949AB' stroke-width='1'%3E%3Ccircle cx='30' cy='30' r='20' stroke-opacity='.5'/%3E%3Ccircle cx='30' cy='30' r='10' stroke-opacity='.3'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />

            {/* Floating decorative elements */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[15%] left-[10%] w-16 h-16 border border-[#3949AB]/10 rounded-full"
            />
            <motion.div
              animate={{ y: [10, -10, 10], scale: [1, 1.1, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[25%] right-[8%] w-24 h-24 bg-[#3949AB]/5 rounded-full blur-xl"
            />
            <motion.div
              animate={{ x: [-10, 10, -10] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] left-[15%] w-20 h-20 border border-[#3949AB]/10 rounded-full"
            />
            <motion.div
              animate={{ y: [5, -15, 5], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[30%] right-[12%] w-12 h-12 bg-[#3949AB]/10 rounded-full"
            />

            {/* Small sparkle dots */}
            <motion.div
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-[35%] left-[25%] w-2 h-2 bg-[#3949AB]/30 rounded-full"
            />
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute top-[45%] right-[20%] w-2 h-2 bg-[#3949AB]/30 rounded-full"
            />
            <motion.div
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              className="absolute bottom-[40%] left-[30%] w-1.5 h-1.5 bg-[#3949AB]/40 rounded-full"
            />

            <div
              className="relative cursor-pointer group max-w-md w-full z-10"
              onClick={handleOpen}
            >
              {/* Main envelope card */}
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(57, 73, 171, 0.25)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white/90 backdrop-blur-sm border border-[#3949AB]/20 shadow-2xl p-10 md:p-12 text-center relative overflow-hidden"
              >
                {/* Corner decorations - enhanced */}
                <div className="absolute top-4 left-4 w-8 h-8">
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#3949AB]/40 to-transparent" />
                  <div className="absolute top-0 left-0 w-0.5 h-full bg-gradient-to-b from-[#3949AB]/40 to-transparent" />
                </div>
                <div className="absolute top-4 right-4 w-8 h-8">
                  <div className="absolute top-0 right-0 w-full h-0.5 bg-gradient-to-l from-[#3949AB]/40 to-transparent" />
                  <div className="absolute top-0 right-0 w-0.5 h-full bg-gradient-to-b from-[#3949AB]/40 to-transparent" />
                </div>
                <div className="absolute bottom-4 left-4 w-8 h-8">
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#3949AB]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-0.5 h-full bg-gradient-to-t from-[#3949AB]/40 to-transparent" />
                </div>
                <div className="absolute bottom-4 right-4 w-8 h-8">
                  <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-[#3949AB]/40 to-transparent" />
                  <div className="absolute bottom-0 right-0 w-0.5 h-full bg-gradient-to-t from-[#3949AB]/40 to-transparent" />
                </div>

                {/* Logos */}
                <div className="flex justify-center items-center gap-3 md:gap-6 mb-8">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative flex items-center justify-center w-[55px] h-[55px] md:w-[70px] md:h-[70px]"
                  >
                    <Image
                      src={assetUrl("/logo-doan.png")}
                      alt="Logo Đoàn"
                      width={70}
                      height={70}
                      unoptimized
                      className="object-contain drop-shadow-lg"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative w-[55px] h-[55px] md:w-[70px] md:h-[70px]"
                  >
                    <Image
                      src={assetUrl("/logo-hoi.png")}
                      alt="Logo Hội"
                      width={70}
                      height={70}
                      unoptimized
                      className="rounded-full shadow-lg w-full h-full object-cover"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative w-[55px] h-[55px] md:w-[70px] md:h-[70px]"
                  >
                    <Image
                      src={assetUrl("/logo-ctut.png")}
                      alt="CTUT Logo"
                      width={70}
                      height={70}
                      unoptimized
                      className="rounded-full shadow-lg w-full h-full object-cover"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative w-[55px] h-[55px] md:w-[70px] md:h-[70px]"
                  >
                    <Image
                      src={assetUrl("/logo-bookclub.png")}
                      alt="BookClub Logo"
                      width={70}
                      height={70}
                      unoptimized
                      className="rounded-full shadow-lg w-full h-full object-cover"
                    />
                  </motion.div>
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#3949AB]/5 rounded-full mb-4">
                  <svg className="w-3 h-3 text-[#3949AB] fill-current" viewBox="0 0 24 24">
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                  </svg>
                  <p className="text-[#3949AB] text-xs tracking-[0.2em] uppercase font-medium">
                    Thiệp Mời
                  </p>
                  <svg className="w-3 h-3 text-[#3949AB] fill-current" viewBox="0 0 24 24">
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                  </svg>
                </div>

                <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#3949AB]/30 to-transparent mx-auto mb-6" />

                <p className="text-gray-400 text-sm mb-3">Kính gửi</p>
                {salutation && (
                  <p className="text-[#3949AB] text-sm font-medium uppercase tracking-wider mb-1">
                    {salutation}
                  </p>
                )}
                <h3 className="text-2xl md:text-3xl text-gray-800 font-light mb-2" style={{ fontFamily: "serif" }}>
                  {guestName}
                </h3>
                {guestPosition && (
                  <p className="text-gray-500 text-sm mb-2">
                    {guestPosition}
                  </p>
                )}
                {studentId && (
                  <p className="text-gray-400 text-xs font-mono mb-6">
                    MSSV: {studentId}
                  </p>
                )}
                {!guestPosition && !studentId && <div className="mb-6" />}
                {guestPosition && !studentId && <div className="mb-6" />}

                {/* Open button with enhanced style */}
                <motion.div
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                  className="relative inline-block"
                >
                  <div className="absolute inset-0 bg-[#3949AB] blur-xl opacity-30 rounded-full" />
                  <div className="relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#3949AB] to-[#5C6BC0] text-white text-sm tracking-wider uppercase rounded-full shadow-lg">
                    Nhấn để mở thiệp
                  </div>
                </motion.div>

                {/* Seal stamp decoration */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 opacity-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-[#3949AB] fill-current">
                    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
                    <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" fill="none" />
                    <text x="50" y="55" textAnchor="middle" fontSize="12" fontWeight="bold">CLB</text>
                  </svg>
                </div>
              </motion.div>

              {/* Shadow effect */}
              <div className="absolute -bottom-4 left-4 right-4 h-8 bg-gradient-to-b from-black/5 to-transparent blur-xl" />
            </div>
          </motion.div>
        ) : (
          // Landing page style invitation (exact sinhnhat8)
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            {/* Audio Control */}
            <AudioControl shouldPlay={playAudio} />

            {/* Hero Section - Dark Theme */}
            <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden bg-[#3a3370]">
              {/* Rich background - dark gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#4a5099] via-[#3a3370] to-[#2d2557]" />

              {/* Decorative pattern overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23fff' stroke-width='1'%3E%3Ccircle cx='30' cy='30' r='20' stroke-opacity='.2'/%3E%3Ccircle cx='30' cy='30' r='10' stroke-opacity='.15'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [-25, 25, -25], x: [-8, 8, -8] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-16 left-[8%] w-40 h-40 border-2 border-white/10 rounded-full"
              />
              <motion.div
                animate={{ y: [20, -20, 20], rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-32 right-[10%] w-28 h-28 border border-white/15 rounded-full"
              />
              <motion.div
                animate={{ y: [-15, 15, -15], scale: [1, 1.1, 1] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-32 left-[15%] w-24 h-24 bg-[#3949AB]/20 rounded-full blur-md"
              />
              <motion.div
                animate={{ y: [15, -15, 15] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-48 right-[8%] w-32 h-32 bg-[#5C6BC0]/15 rounded-full blur-md"
              />

              {/* Animated 4-pointed stars */}
              <motion.div
                animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-24 left-[25%]"
              >
                <svg className="w-6 h-6 text-white/20 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </motion.div>
              <motion.div
                animate={{ rotate: [360, 0], scale: [1, 1.3, 1] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-36 right-[22%]"
              >
                <svg className="w-8 h-8 text-white/15 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </motion.div>
              <motion.div
                animate={{ rotate: [0, -360] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-[5%]"
              >
                <svg className="w-4 h-4 text-white/25 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </motion.div>

              {/* Corner decorations */}
              <div className="absolute top-6 left-6 w-14 h-14 border-l-2 border-t-2 border-white/20" />
              <div className="absolute top-6 right-6 w-14 h-14 border-r-2 border-t-2 border-white/20" />
              <div className="absolute bottom-6 left-6 w-14 h-14 border-l-2 border-b-2 border-white/20" />
              <div className="absolute bottom-6 right-6 w-14 h-14 border-r-2 border-b-2 border-white/20" />

              {/* Radial glow behind content */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-[#3949AB]/20 via-transparent to-transparent rounded-full blur-3xl" />

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center max-w-2xl relative z-10"
              >
                {/* Logos with glow */}
                <div className="flex justify-center items-center gap-3 md:gap-8 mb-10">
                  <div className="relative w-[60px] h-[60px] md:w-[90px] md:h-[90px] flex items-center justify-center">
                    <div className="absolute -inset-3 bg-[#3949AB]/30 rounded-full blur-xl" />
                    <Image
                      src={assetUrl("/logo-doan.png")}
                      alt="Logo Đoàn"
                      width={90}
                      height={90}
                      unoptimized
                      className="relative object-contain drop-shadow-2xl"
                    />
                  </div>
                  <div className="relative w-[60px] h-[60px] md:w-[90px] md:h-[90px]">
                    <div className="absolute -inset-3 bg-[#3949AB]/30 rounded-full blur-xl" />
                    <Image
                      src={assetUrl("/logo-hoi.png")}
                      alt="Logo Hội"
                      width={90}
                      height={90}
                      unoptimized
                      className="relative rounded-full shadow-2xl ring-2 ring-white/20 w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative w-[60px] h-[60px] md:w-[90px] md:h-[90px]">
                    <div className="absolute -inset-3 bg-[#3949AB]/30 rounded-full blur-xl" />
                    <Image
                      src={assetUrl("/logo-ctut.png")}
                      alt="CTUT Logo"
                      width={90}
                      height={90}
                      unoptimized
                      className="relative rounded-full shadow-2xl ring-2 ring-white/20 w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative w-[60px] h-[60px] md:w-[90px] md:h-[90px]">
                    <div className="absolute -inset-3 bg-[#3949AB]/30 rounded-full blur-xl" />
                    <Image
                      src={assetUrl("/logo-bookclub.png")}
                      alt="BookClub Logo"
                      width={90}
                      height={90}
                      unoptimized
                      className="relative rounded-full shadow-2xl ring-2 ring-white/20 w-full h-full object-cover"
                    />
                  </div>
                </div>

                <p className="text-white text-xs tracking-[0.3em] uppercase font-medium">
                  {eventConfig.fullTitle}
                </p>

                {/* Title image with colorful cloud effect */}
                <div className="relative flex justify-center items-center">
                  {/* Colorful cloud glow behind */}
                  <motion.div
                    animate={{
                      opacity: [0.4, 0.6, 0.4],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-8 bg-gradient-to-r from-pink-500/30 via-purple-500/40 to-blue-500/30 blur-3xl rounded-full"
                  />
                  <motion.div
                    animate={{
                      opacity: [0.3, 0.5, 0.3],
                      x: [-5, 5, -5]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-6 bg-gradient-to-l from-cyan-400/20 via-violet-500/30 to-fuchsia-400/20 blur-2xl rounded-full"
                  />
                  {/* Skeleton placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[300px] h-[60px] bg-white/10 rounded animate-pulse" />
                  </div>
                  <Image
                    src={assetUrl("/events/sinhnhat8/text.png")}
                    alt={eventConfig.title}
                    width={400}
                    height={100}
                    className="relative max-w-full h-auto my-2 transition-opacity duration-500"
                    priority
                    unoptimized
                    onLoad={(e) => {
                      const img = e.currentTarget;
                      img.style.opacity = "1";
                      const skeleton = img.previousElementSibling as HTMLElement;
                      if (skeleton) skeleton.style.display = "none";
                    }}
                    style={{ opacity: 0 }}
                  />
                </div>

                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/40" />
                  <svg className="w-5 h-5 text-[#8C9EFF] fill-current" viewBox="0 0 24 24">
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                  </svg>
                  <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/40" />
                </div>

                <p className="text-white/70 text-xs tracking-[0.2em] uppercase mb-3">
                  Trân trọng kính mời
                </p>

                {salutation && (
                  <p className="text-[#8C9EFF] text-sm font-medium uppercase tracking-wider mb-1">
                    {salutation}
                  </p>
                )}
                <h2 className="text-3xl md:text-4xl text-white font-light mb-2" style={{ fontFamily: "serif" }}>
                  {guestName}
                </h2>
                {guestPosition && (
                  <p className="text-white/70 text-sm md:text-base mb-1">
                    {guestPosition}
                  </p>
                )}
                {studentId && (
                  <p className="text-white/50 text-xs font-mono">
                    MSSV: {studentId}
                  </p>
                )}
              </motion.div>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="text-white/40"
                >
                  <ChevronDown className="w-8 h-8" />
                </motion.div>
              </motion.div>
            </section>

            {/* Event Details Section */}
            <section className="py-12 md:py-20 px-4 md:px-6 bg-white">
              <div className="max-w-3xl mx-auto">
                <ScrollReveal>
                  <div className="text-center mb-8 md:mb-12">
                    <p className="text-[#3949AB] text-xs tracking-[0.3em] uppercase mb-4 font-medium">
                      Chi tiết sự kiện
                    </p>
                    <div className="w-16 h-0.5 bg-[#3949AB]/30 mx-auto" />
                  </div>
                </ScrollReveal>

                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 md:gap-10">
                  {/* Calendar component */}
                  <ScrollReveal delay={0.1}>
                    <div className="flex-shrink-0">
                      <EventCalendar />
                    </div>
                  </ScrollReveal>

                  {/* Venue Location component */}
                  <ScrollReveal delay={0.2}>
                    <div className="w-full lg:w-auto lg:flex-1">
                      <VenueLocation />
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </section>

            {/* Quote Section */}
            <section className="py-20 px-6 bg-[#3949AB]/5">
              <ScrollReveal>
                <div className="max-w-2xl mx-auto text-center">
                  <p className="text-3xl md:text-4xl text-[#3949AB]/80 italic font-light" style={{ fontFamily: "serif" }}>
                    &ldquo;{eventConfig.slogan}&rdquo;
                  </p>
                </div>
              </ScrollReveal>
            </section>

            {/* 8 Years Timeline Section */}
            <section className="py-24 px-6 relative overflow-hidden bg-gradient-to-b from-[#3949AB] via-[#3949AB]/90 to-[#5C6BC0]">
              {/* Decorative elements */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23fff' stroke-width='1'%3E%3Ccircle cx='30' cy='30' r='20' stroke-opacity='.3'/%3E%3Ccircle cx='30' cy='30' r='10' stroke-opacity='.2'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              {/* Floating circles */}
              <motion.div
                animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-[8%] w-24 h-24 border-2 border-white/20 rounded-full"
              />
              <motion.div
                animate={{ y: [15, -15, 15] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-16 right-[10%] w-16 h-16 bg-white/10 rounded-full blur-sm"
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-16 left-[15%] w-12 h-12 bg-white/10 rounded-full"
              />
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-[5%] w-20 h-20 border border-white/15 rounded-full"
              />

              <div className="max-w-5xl mx-auto relative z-10">
                <ScrollReveal>
                  <div className="text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                      <svg className="w-4 h-4 text-white/80 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                      </svg>
                      <p className="text-white/90 text-xs tracking-[0.3em] uppercase font-medium">
                        Hành trình 8 năm
                      </p>
                      <svg className="w-4 h-4 text-white/80 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                      </svg>
                    </div>
                    <h3 className="text-white font-light mb-4 whitespace-nowrap" style={{ fontFamily: "serif", fontSize: "clamp(1.5rem, 5vw, 3rem)" }}>
                      Kể từ ngày thành lập
                    </h3>
                    <p className="text-white/70 text-lg max-w-md mx-auto mb-8">
                      2018 - 2026
                    </p>

                    {/* Explore Timeline Button with smooth transition */}
                    <AnimatePresence mode="wait">
                      {!isTimelineActive ? (
                        <motion.button
                          key="explore-btn"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
                          transition={{ duration: 0.5, type: "spring" }}
                          onClick={() => setIsTimelineActive(true)}
                          whileHover={{ scale: 1.02, boxShadow: "0 0 60px -15px rgba(100, 149, 237, 0.6)" }}
                          whileTap={{ scale: 0.98 }}
                          className="group relative w-full max-w-md aspect-square mx-auto rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center border border-white/20 overflow-hidden bg-[#0a0a2a]"
                        >
                          {/* Deep Space Background with Image */}
                          <div className="absolute inset-0">
                            <Image
                              src={assetUrl("/events/sinhnhat8/cosmos-bg.jpg")}
                              alt="Cosmos"
                              fill
                              unoptimized
                              className="object-cover opacity-70 group-hover:scale-110 transition-transform duration-[1.5s]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-[#3949AB]/50 to-transparent mix-blend-overlay" />
                          </div>

                          {/* Deterministic Stars Effect */}
                          {COSMIC_STARS.map((star, i) => (
                            <motion.div
                              key={i}
                              className="absolute rounded-full bg-white shadow-[0_0_8px_white]"
                              style={{
                                width: star.width,
                                height: star.height,
                                top: star.top,
                                left: star.left,
                                opacity: star.opacity
                              }}
                              animate={{
                                opacity: [0.2, 1, 0.2],
                                scale: [1, 1.5, 1],
                              }}
                              transition={{
                                duration: star.duration,
                                repeat: Infinity,
                                delay: star.delay
                              }}
                            />
                          ))}

                          {/* Shine Effect */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-[2s] ease-in-out z-10" />

                          {/* Main Content */}
                          <div className="relative z-10 flex flex-col items-center gap-4 text-center p-6">
                            <span className="text-sm md:text-base font-bold tracking-[0.4em] uppercase text-blue-100/80 whitespace-nowrap">
                              Bấm để xem
                            </span>
                            <div className="w-16 h-[1px] bg-white/40" />
                            <span className="text-3xl md:text-4xl font-bold font-serif italic text-white drop-shadow-xl leading-snug">
                              Khám phá <br /> hành trình
                            </span>

                            <motion.div
                              className="mt-4 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20"
                              animate={{ y: [0, 6, 0] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              <ChevronDown className="w-8 h-8 text-white" />
                            </motion.div>
                          </div>

                          {/* Corner Accents - Scaled up */}
                          <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-xl" />
                          <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-xl" />
                          <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-xl" />
                          <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-xl" />
                        </motion.button>
                      ) : (
                        <div className="flex flex-col items-center gap-4">
                          <motion.p
                            key="hint-text"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-white/50 text-sm"
                          >
                            Đang hiển thị hành trình...
                          </motion.p>

                          <motion.button
                            key="collapse-btn"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsTimelineActive(false)}
                            className="px-6 py-2 rounded-full border border-white/30 text-white/80 text-sm hover:text-white transition-colors bg-white/10 backdrop-blur-sm flex items-center gap-2"
                          >
                            <span>Thu gọn</span>
                            <ChevronDown className="w-4 h-4 rotate-180" />
                          </motion.button>
                        </div>
                      )}
                    </AnimatePresence>

                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto mt-6" />
                  </div>
                </ScrollReveal>
              </div>
            </section>

            {/* Year Timeline - Each year with unique layout */}
            <AnimatePresence>
              {isTimelineActive && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <YearTimeline />
                </motion.div>
              )}
            </AnimatePresence>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
