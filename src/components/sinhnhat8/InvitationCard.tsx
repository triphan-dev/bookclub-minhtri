"use client";

import ConfettiEffect from "@/components/ConfettiEffect";
import Footer from "@/components/Footer";
import {
  BASE_PATH,
  assetUrl,
  eventConfig,
  formatPositionLines,
} from "@/lib/config";
import { downloadInvitationPng } from "@/lib/renderInvitationPng";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  Download,
  Loader2,
  MapPin,
  Share2,
  Volume2,
  VolumeX
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CornerFiligree, GoldDivider, WaxSeal } from "./CardOrnaments";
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

type OpenStage = "closed" | "opening" | "opened";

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
  const hasAutoPlayedRef = useRef(false);
  const maxVolume = 0.4;

  useEffect(() => {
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

  useEffect(() => {
    if (shouldPlay && audioRef.current && !hasAutoPlayedRef.current) {
      hasAutoPlayedRef.current = true;
      const audio = audioRef.current;
      audio.play().then(() => {
        setIsFading(true);
        fadeAudio(audio, maxVolume, 2000).then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          setIsFading(false);
        });
      }).catch(() => {
        hasAutoPlayedRef.current = false;
      });
    }
  }, [shouldPlay]);

  const toggleAudio = async () => {
    if (!audioRef.current || isFading) return;

    const audio = audioRef.current;
    setIsFading(true);

    if (isMuted || !isPlaying) {
      try {
        await audio.play();
        await fadeAudio(audio, maxVolume, 800);
        setIsMuted(false);
        setIsPlaying(true);
      } catch {
        // Play failed (user interaction required)
      }
    } else {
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
      className={`fixed bottom-6 right-6 z-50 w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all border border-[#d4af37]/30 rounded-full cursor-pointer ${isFading ? "opacity-50" : ""}`}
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

interface UtilityBarProps {
  tone: "light" | "dark";
  copiedLink: boolean;
  downloadingPng: boolean;
  onCopyLink: () => void;
  onDownloadPng: () => void;
}

function UtilityBar({
  tone,
  copiedLink,
  downloadingPng,
  onCopyLink,
  onDownloadPng,
}: UtilityBarProps) {
  const pillCls =
    tone === "dark"
      ? "bg-white/10 hover:bg-white/18 text-white/90 border-[#e8c97a]/30"
      : "bg-white/85 hover:bg-white text-[#2f2863] border-[#d4af37]/40 shadow-sm";

  return (
    <nav
      aria-label="Công cụ thiệp mời"
      className="w-full max-w-[560px] mx-auto flex flex-wrap items-center justify-between gap-2"
    >
      <Link
        href="/"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors ${pillCls}`}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Tra cứu khác</span>
      </Link>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onCopyLink}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors cursor-pointer ${pillCls}`}
          title="Sao chép link thiệp mời"
        >
          {copiedLink ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Đã chép link</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Sao chép link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onDownloadPng}
          disabled={downloadingPng}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors cursor-pointer disabled:opacity-60 ${pillCls}`}
          title="Tải thiệp về dạng ảnh PNG"
        >
          {downloadingPng ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Download className="w-3.5 h-3.5" />
          )}
          <span>{downloadingPng ? "Đang tạo..." : "Tải PNG"}</span>
        </button>
      </div>
    </nav>
  );
}

export default function InvitationCard({
  salutation,
  guestName,
  guestPosition,
  studentId,
  slug,
}: InvitationCardProps) {
  const [openStage, setOpenStage] = useState<OpenStage>("closed");
  const [flapBehind, setFlapBehind] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [playAudio, setPlayAudio] = useState(false);
  const [isTimelineActive, setIsTimelineActive] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadingPng, setDownloadingPng] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const positionLines = formatPositionLines(guestPosition);

  const handleOpen = () => {
    if (openStage !== "closed") return;
    setOpenStage("opening");

    // Play envelope open sound effect
    const vfx = new Audio(assetUrl("/audio/envelope-open.mp3"));
    vfx.volume = 0.5;
    vfx.play().catch(() => {});

    // Drop flap z-index behind the sliding card once flipped past vertical
    const tFlap = window.setTimeout(() => setFlapBehind(true), 460);
    // Reveal full standing card hero + confetti + background music
    const tOpen = window.setTimeout(() => {
      setOpenStage("opened");
      setShowConfetti(true);
    }, 1180);
    const tMusic = window.setTimeout(() => setPlayAudio(true), 1750);
    const tStopConfetti = window.setTimeout(() => setShowConfetti(false), 5400);

    timersRef.current = [tFlap, tOpen, tMusic, tStopConfetti];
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
    const t = window.setTimeout(() => setCopiedLink(false), 2200);
    timersRef.current.push(t);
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

  return (
    <div className="min-h-screen bg-white">
      {/* Confetti */}
      <AnimatePresence>{showConfetti && <ConfettiEffect />}</AnimatePresence>

      <AnimatePresence mode="wait">
        {openStage !== "opened" ? (
          /* =================================================================
             3D WAX-SEAL ENVELOPE (CLOSED & OPENING STATES)
             ================================================================= */
          <motion.div
            key="envelope-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.48 }}
            className="min-h-screen flex flex-col items-center justify-between px-4 py-5 sm:py-8 relative overflow-hidden bg-gradient-to-br from-[#eceef7] via-[#f6f4ef] to-[#e4e7f4]"
          >
            {/* Subtle paper noise over backdrop */}
            <div className="absolute inset-0 paper-grain" aria-hidden="true" />

            {/* Soft floating background rings */}
            <motion.div
              animate={{ y: [-12, 12, -12], rotate: [0, 6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[14%] left-[8%] w-24 h-24 border border-[#d4af37]/25 rounded-full pointer-events-none"
            />
            <motion.div
              animate={{ y: [10, -10, 10], scale: [1, 1.08, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[16%] right-[9%] w-32 h-32 bg-[#3949AB]/8 rounded-full blur-2xl pointer-events-none"
            />

            {/* Top slim utility bar (never overlaps envelope) */}
            <div className="relative z-20 w-full">
              <UtilityBar
                tone="light"
                copiedLink={copiedLink}
                downloadingPng={downloadingPng}
                onCopyLink={handleCopyLink}
                onDownloadPng={handleDownloadPng}
              />
            </div>

            {/* Centered 3D Envelope Assembly */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[460px] my-auto pt-10 pb-6">
              <div className="w-full envelope-perspective">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={handleOpen}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpen();
                    }
                  }}
                  aria-label="Chạm vào dấu sáp để mở thiệp"
                  className="relative w-full aspect-[4/3] min-h-[300px] sm:min-h-[345px] cursor-pointer select-none preserve-3d group focus:outline-none"
                >
                  {/* Realistic ground shadow beneath envelope */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-5 left-5 right-5 h-10 rounded-full bg-[#1a183b]/25 blur-xl transition-opacity duration-500"
                  />

                  {/* Layer 1: Envelope back wall & deep royal indigo inner lining */}
                  <div
                    className="absolute inset-0 rounded-xl overflow-hidden shadow-[0_24px_55px_-16px_rgba(26,24,59,0.38)] border border-[#c9b487]/65"
                    style={{
                      background:
                        "linear-gradient(160deg, #322a66 0%, #241d4c 60%, #1b153b 100%)",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.14]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 50% 40%, #e8c97a 0.9px, transparent 1.1px)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                  </div>

                  {/* Layer 2: Sliding inner invitation card peeking out on open */}
                  <motion.div
                    initial={false}
                    animate={
                      openStage === "opening"
                        ? { y: -124, scale: 1.02 }
                        : { y: 0, scale: 0.95 }
                    }
                    transition={{
                      delay: openStage === "opening" ? 0.42 : 0,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-4 top-3 bottom-3 z-[15] rounded-lg overflow-hidden border border-[#d4af37]/80 shadow-2xl flex flex-col items-center justify-center px-4 text-center"
                    style={{
                      background:
                        "linear-gradient(165deg, #3e377d 0%, #2f2863 60%, #221c4b 100%)",
                    }}
                  >
                    <div className="absolute inset-2 rounded border border-dashed border-[#e8c97a]/45 pointer-events-none" />
                    <div className="absolute inset-0 paper-grain-dark" aria-hidden="true" />
                    <div className="relative z-10 flex items-center justify-center gap-2 mb-2.5">
                      <Image src={assetUrl("/logo-doan.png")} alt="Logo Đoàn" width={28} height={28} unoptimized className="w-7 h-7 object-contain" />
                      <Image src={assetUrl("/logo-hoi.png")} alt="Logo Hội" width={28} height={28} unoptimized className="w-7 h-7 rounded-full object-cover bg-white/95" />
                      <Image src={assetUrl("/logo-ctut.png")} alt="CTUT Logo" width={28} height={28} unoptimized className="w-7 h-7 rounded-full object-cover bg-white/95" />
                      <Image src={assetUrl("/logo-bookclub.png")} alt="BookClub Logo" width={28} height={28} unoptimized className="w-7 h-7 rounded-full object-cover bg-white/95" />
                    </div>
                    <p className="relative z-10 text-[9.5px] tracking-[0.26em] uppercase text-[#e8c97a] font-semibold">
                      Thiệp Mời Trân Trọng
                    </p>
                    <p
                      className="relative z-10 mt-1 text-white text-lg sm:text-xl font-medium"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {guestName}
                    </p>
                    <p className="relative z-10 mt-1 text-[10px] text-white/65 tracking-wider">
                      {eventConfig.time} — {eventConfig.date}
                    </p>
                  </motion.div>

                  {/* Layer 3: Left paper fold */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[20] rounded-xl overflow-hidden pointer-events-none"
                    style={{ clipPath: "polygon(0 0, 52% 52%, 0 100%)" }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(125deg, #f9f5ec 0%, #ede4d3 68%, #e2d5be 100%)",
                      }}
                    />
                    <div className="absolute inset-0 paper-grain" />
                  </div>

                  {/* Layer 3: Right paper fold */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[20] rounded-xl overflow-hidden pointer-events-none"
                    style={{ clipPath: "polygon(100% 0, 48% 52%, 100% 100%)" }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(235deg, #f9f5ec 0%, #ede4d3 68%, #dfd1b8 100%)",
                      }}
                    />
                    <div className="absolute inset-0 paper-grain" />
                  </div>

                  {/* Layer 4: Bottom triangular pocket + gold crease lines */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[22] rounded-xl overflow-hidden pointer-events-none"
                    style={{
                      clipPath: "polygon(0 100%, 50% 42%, 100% 100%)",
                      filter: "drop-shadow(0 -2px 5px rgba(45, 36, 18, 0.12))",
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, #fcfaf4 0%, #f5eee0 55%, #eae0cb 100%)",
                      }}
                    />
                    <div className="absolute inset-0 paper-grain" />
                  </div>

                  {/* Gold seam hairlines across front folds */}
                  <svg
                    viewBox="0 0 400 300"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute inset-0 z-[23] w-full h-full pointer-events-none rounded-xl"
                  >
                    <line x1="0" y1="300" x2="200" y2="126" stroke="#d4af37" strokeWidth="1" opacity="0.45" />
                    <line x1="400" y1="300" x2="200" y2="126" stroke="#d4af37" strokeWidth="1" opacity="0.45" />
                  </svg>

                  {/* Recipient Addressee Plate on lower envelope pocket */}
                  <div className="absolute inset-x-4 bottom-4 sm:bottom-5 z-[26] text-center pointer-events-none">
                    <div className="inline-block max-w-[92%] px-4 py-2 rounded-lg bg-[#fffdf9]/82 backdrop-blur-[2px] border border-[#d4af37]/38 shadow-sm">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#8b6d28] font-semibold">
                        Kính gửi
                      </p>
                      {salutation && (
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3949AB] leading-tight mt-0.5">
                          {salutation}
                        </p>
                      )}
                      <p
                        className="text-lg sm:text-[21px] font-semibold text-[#1f1a3d] leading-snug"
                        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                      >
                        {guestName}
                      </p>
                      {positionLines.length > 0 && (
                        <p className="text-[10.5px] sm:text-[11px] text-[#4b4560] line-clamp-2 leading-snug mt-0.5">
                          {positionLines[0]}
                        </p>
                      )}
                      {studentId && (
                        <p className="text-[10px] font-mono text-[#6a6380] mt-0.5 tracking-wider">
                          MSSV: {studentId}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Layer 5: Top Triangular Envelope Flap with Gold Edge Trim (3D rotateX) */}
                  <motion.div
                    initial={false}
                    animate={
                      openStage === "opening"
                        ? { rotateX: -175 }
                        : { rotateX: 0 }
                    }
                    transition={{
                      delay: openStage === "opening" ? 0.16 : 0,
                      duration: 0.62,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{
                      transformOrigin: "top center",
                      zIndex: flapBehind ? 10 : 30,
                      backfaceVisibility: "visible",
                    }}
                    className="absolute inset-x-0 top-0 h-[56%] pointer-events-none"
                  >
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                        filter: "drop-shadow(0 6px 10px rgba(34, 24, 52, 0.18))",
                      }}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, #fffdf9 0%, #f7f1e4 62%, #ebe0ca 100%)",
                        }}
                      />
                      <div className="absolute inset-0 paper-grain" />
                    </div>

                    {/* Gold double-stitch trim along flap triangle */}
                    <svg
                      viewBox="0 0 400 170"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full"
                    >
                      <polyline
                        points="0,2 200,168 400,2"
                        fill="none"
                        stroke="#d4af37"
                        strokeWidth="2.4"
                        opacity="0.78"
                      />
                      <polyline
                        points="14,5 200,156 386,5"
                        fill="none"
                        stroke="#e8c97a"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.75"
                      />
                    </svg>
                  </motion.div>

                  {/* Layer 6: 3D Metallic Wax Seal centered at flap apex */}
                  <motion.div
                    initial={false}
                    animate={
                      openStage === "opening"
                        ? { scale: [1, 1.18, 0.65], opacity: [1, 1, 0], y: -12 }
                        : { scale: [1, 1.03, 1], opacity: 1, y: 0 }
                    }
                    transition={
                      openStage === "opening"
                        ? { duration: 0.3, ease: "easeOut" }
                        : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-[40]"
                  >
                    <div className="wax-seal-btn rounded-full">
                      <WaxSeal size="md" />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Subtle interactive hint below envelope */}
              <motion.p
                animate={
                  openStage === "opening"
                    ? { opacity: 0 }
                    : { opacity: [0.65, 1, 0.65] }
                }
                transition={
                  openStage === "opening"
                    ? { duration: 0.2 }
                    : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
                }
                className="mt-10 text-xs sm:text-sm tracking-[0.16em] uppercase font-medium text-[#3949AB] text-center"
              >
                Chạm vào dấu sáp để mở thiệp
              </motion.p>
            </div>

            <p className="relative z-10 text-[11px] text-[#6d6a85] tracking-wider">
              {eventConfig.fullTitle}
            </p>
          </motion.div>
        ) : (
          /* =================================================================
             OPENED INVITATION — STANDING PHYSICAL CARD HERO + APPENDIX PAGES
             ================================================================= */
          <motion.div
            key="invitation-opened"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen"
          >
            {/* Audio Control */}
            <AudioControl shouldPlay={playAudio} />

            {/* Hero Section — Cosmic indigo-violet backdrop with standing physical card */}
            <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-6 pb-12 relative overflow-hidden bg-[#2d265e]">
              {/* Deep cosmic indigo gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#3f4488] via-[#2e2761] to-[#1e1844]" />

              {/* Decorative pattern overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23e8c97a' stroke-width='0.8'%3E%3Ccircle cx='30' cy='30' r='20' stroke-opacity='.25'/%3E%3Ccircle cx='30' cy='30' r='10' stroke-opacity='.18'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              {/* Ambient floating rings & stars */}
              <motion.div
                animate={{ y: [-20, 20, -20], x: [-6, 6, -6] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-[6%] w-40 h-40 border border-[#e8c97a]/15 rounded-full pointer-events-none"
              />
              <motion.div
                animate={{ y: [18, -18, 18], rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-36 right-[8%] w-28 h-28 border border-white/12 rounded-full pointer-events-none"
              />
              <motion.div
                animate={{ y: [-14, 14, -14], scale: [1, 1.08, 1] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-28 left-[12%] w-28 h-28 bg-[#d4af37]/10 rounded-full blur-2xl pointer-events-none"
              />
              <motion.div
                animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute top-24 left-[22%] pointer-events-none"
              >
                <svg className="w-5 h-5 text-[#e8c97a]/25 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </motion.div>
              <motion.div
                animate={{ rotate: [360, 0], scale: [1, 1.3, 1] }}
                transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-32 right-[18%] pointer-events-none"
              >
                <svg className="w-7 h-7 text-white/18 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </motion.div>

              {/* Slim Utility Bar — cleanly separated ABOVE the standing card */}
              <div className="relative z-20 w-full mb-5">
                <UtilityBar
                  tone="dark"
                  copiedLink={copiedLink}
                  downloadingPng={downloadingPng}
                  onCopyLink={handleCopyLink}
                  onDownloadPng={handleDownloadPng}
                />
              </div>

              {/* Physical Standing Invitation Card */}
              <motion.article
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-[560px] rounded-[26px] p-[6px] shadow-[0_36px_80px_-20px_rgba(8,6,28,0.82),0_12px_30px_-8px_rgba(0,0,0,0.45)]"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(232,201,122,0.75) 0%, rgba(168,128,42,0.4) 50%, rgba(232,201,122,0.72) 100%)",
                }}
              >
                <div
                  className="relative rounded-[21px] overflow-hidden px-5 py-9 sm:px-10 sm:py-11 text-center"
                  style={{
                    background:
                      "linear-gradient(168deg, #3e377d 0%, #312a66 52%, #241e50 100%)",
                  }}
                >
                  {/* Tactile archival paper grain */}
                  <div className="absolute inset-0 paper-grain-dark" aria-hidden="true" />

                  {/* Inner radial champagne glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-[280px] rounded-full blur-3xl opacity-35"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(232,201,122,0.35) 0%, transparent 72%)",
                    }}
                  />

                  {/* Inner double dashed antique-gold border */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[11px] rounded-[14px] border border-[#e8c97a]/45"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[16px] rounded-[11px] border border-dashed border-[#d4af37]/30"
                  />

                  {/* 4 Crisp Filigree Corner Ornaments */}
                  <CornerFiligree position="tl" />
                  <CornerFiligree position="tr" />
                  <CornerFiligree position="bl" />
                  <CornerFiligree position="br" />

                  {/* Card Inner Content */}
                  <div className="relative z-10">
                    {/* 4 Official Logos */}
                    <div className="flex justify-center items-center gap-2.5 sm:gap-5 mb-5">
                      <div className="relative w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center">
                        <Image
                          src={assetUrl("/logo-doan.png")}
                          alt="Logo Đoàn"
                          width={56}
                          height={56}
                          unoptimized
                          className="object-contain drop-shadow-lg"
                        />
                      </div>
                      <div className="relative w-11 h-11 sm:w-14 sm:h-14">
                        <Image
                          src={assetUrl("/logo-hoi.png")}
                          alt="Logo Hội"
                          width={56}
                          height={56}
                          unoptimized
                          className="rounded-full shadow-lg ring-1 ring-[#e8c97a]/55 bg-white/95 w-full h-full object-cover"
                        />
                      </div>
                      <div className="relative w-11 h-11 sm:w-14 sm:h-14">
                        <Image
                          src={assetUrl("/logo-ctut.png")}
                          alt="CTUT Logo"
                          width={56}
                          height={56}
                          unoptimized
                          className="rounded-full shadow-lg ring-1 ring-[#e8c97a]/55 bg-white/95 w-full h-full object-cover"
                        />
                      </div>
                      <div className="relative w-11 h-11 sm:w-14 sm:h-14">
                        <Image
                          src={assetUrl("/logo-bookclub.png")}
                          alt="BookClub Logo"
                          width={56}
                          height={56}
                          unoptimized
                          className="rounded-full shadow-lg ring-1 ring-[#e8c97a]/55 bg-white/95 w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <p className="text-[#f3dc9a] text-[10px] sm:text-[11px] tracking-[0.26em] uppercase font-semibold">
                      {eventConfig.fullTitle}
                    </p>

                    {/* Gilded badge pill */}
                    <div className="mt-3 inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#d4af37]/55 bg-[#1e1844]/60">
                      <span className="w-1 h-1 rounded-full bg-[#e8c97a]" />
                      <span className="text-[#e8c97a] text-[10px] sm:text-[11px] tracking-[0.24em] uppercase font-semibold">
                        Thiệp Mời
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#e8c97a]" />
                    </div>

                    {/* Title image with soft cloud glow */}
                    <div className="relative flex justify-center items-center my-2">
                      <motion.div
                        animate={{ opacity: [0.32, 0.52, 0.32], scale: [1, 1.04, 1] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -inset-6 bg-gradient-to-r from-pink-400/20 via-purple-400/28 to-indigo-400/24 blur-2xl rounded-full"
                      />
                      <Image
                        src={assetUrl("/events/sinhnhat8/text.png")}
                        alt={eventConfig.title}
                        width={360}
                        height={90}
                        className="relative max-w-[300px] sm:max-w-[340px] w-full h-auto drop-shadow-lg"
                        priority
                        unoptimized
                      />
                    </div>

                    <GoldDivider className="my-5" />

                    {/* Recipient Formal Block */}
                    <p className="text-white/72 text-[11px] tracking-[0.26em] uppercase font-medium">
                      Trân trọng kính mời
                    </p>

                    {salutation && (
                      <p className="mt-2 text-[#e8c97a] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em]">
                        {salutation}
                      </p>
                    )}

                    {/* Delicate ornamental hairline above/below recipient name */}
                    <div className="mx-auto mt-2.5 mb-2 max-w-[260px] h-px bg-gradient-to-r from-transparent via-[#e8c97a]/55 to-transparent" />
                    <h1
                      className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight gold-shimmer-text px-2"
                      style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                    >
                      {guestName}
                    </h1>
                    <div className="mx-auto mt-2 mb-3 max-w-[260px] h-px bg-gradient-to-r from-transparent via-[#e8c97a]/55 to-transparent" />

                    {positionLines.length > 0 && (
                      <div className="space-y-1 max-w-md mx-auto">
                        {positionLines.map((line, idx) => (
                          <p
                            key={`${line}-${idx}`}
                            className={
                              idx === 0
                                ? "text-white/90 text-xs sm:text-sm font-medium leading-snug"
                                : "text-[#e8c97a]/78 text-[11.5px] sm:text-xs leading-snug"
                            }
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    )}

                    {studentId && (
                      <p className="mt-3 inline-block px-3.5 py-1 rounded-full border border-[#e8c97a]/35 bg-[#1b153c]/70 text-[#e8c97a] text-xs font-mono tracking-widest">
                        MSSV: {studentId}
                      </p>
                    )}

                    {/* Compact Gilded Event Summary Strip */}
                    <div className="mt-6 rounded-2xl border border-[#d4af37]/38 bg-[#1e1844]/58 px-4 py-3.5 text-left space-y-2">
                      <div className="flex items-center gap-2.5 text-xs sm:text-[13px] text-white/90">
                        <Calendar className="w-4 h-4 text-[#e8c97a] shrink-0" />
                        <span className="font-medium">
                          {eventConfig.time} — {eventConfig.date}
                        </span>
                      </div>
                      <div className="h-px bg-[#e8c97a]/18" />
                      <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/85">
                        <MapPin className="w-4 h-4 text-[#e8c97a] shrink-0 mt-0.5" />
                        <span className="leading-snug">{eventConfig.location}</span>
                      </div>
                    </div>

                    {/* Small embossed wax seal signature at card foot */}
                    <div className="mt-6 flex flex-col items-center justify-center gap-1">
                      <WaxSeal size="sm" className="drop-shadow-lg" />
                      <p className="text-[10px] font-mono text-white/45 tracking-wider">
                        bookclub.io.vn{BASE_PATH}/{slug}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>

              {/* Scroll indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-7 flex flex-col items-center gap-1 text-white/50 text-[11px] tracking-wider"
              >
                <span>Cuộn xuống xem lịch trình &amp; hành trình 8 năm</span>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                >
                  <ChevronDown className="w-6 h-6 text-[#e8c97a]/70" />
                </motion.div>
              </motion.div>
            </section>

            {/* Event Details Section (Appendix) */}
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
                  <ScrollReveal delay={0.1}>
                    <div className="flex-shrink-0">
                      <EventCalendar />
                    </div>
                  </ScrollReveal>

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
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23fff' stroke-width='1'%3E%3Ccircle cx='30' cy='30' r='20' stroke-opacity='.3'/%3E%3Ccircle cx='30' cy='30' r='10' stroke-opacity='.2'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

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
                          className="group relative w-full max-w-md aspect-square mx-auto rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center border border-white/20 overflow-hidden bg-[#0a0a2a] cursor-pointer"
                        >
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

                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-[2s] ease-in-out z-10" />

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
                            className="px-6 py-2 rounded-full border border-white/30 text-white/80 text-sm hover:text-white transition-colors bg-white/10 backdrop-blur-sm flex items-center gap-2 cursor-pointer"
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

            {/* Year Timeline */}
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
