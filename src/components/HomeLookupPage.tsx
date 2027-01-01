"use client";

import Footer from "@/components/Footer";
import { CornerFiligree, GoldDivider, WaxSeal } from "@/components/sinhnhat8/CardOrnaments";
import { assetUrl, eventConfig } from "@/lib/config";
import { getInvitationByMember } from "@/lib/invitationApi";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, ChevronUp, Loader2, Mail, MapPin, Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomeLookupPage() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [showLocation, setShowLocation] = useState(false);
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setSearchError("Vui lòng nhập MSSV hoặc STT của bạn");
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      const data = await getInvitationByMember(trimmed);
      router.push(`/${encodeURIComponent(data.slug)}`);
    } catch (err) {
      setSearchError(
        err instanceof Error
          ? err.message
          : "Không tìm thấy thiệp mời với MSSV hoặc STT này"
      );
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#091a34] text-gray-900">
      <section className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 relative overflow-hidden">
        {/* Deep royal blue backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#133873] via-[#0d2549] to-[#091a34]" />

        {/* Subtle ornamental pattern */}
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
          className="hidden sm:block absolute top-16 left-[8%] w-36 h-36 border border-[#e8c97a]/15 rounded-full pointer-events-none"
        />
        <motion.div
          animate={{ y: [18, -18, 18], rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-[10%] w-28 h-28 border border-white/12 rounded-full pointer-events-none"
        />
        <motion.div
          animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute top-24 right-[20%] pointer-events-none"
        >
          <svg className="w-5 h-5 text-[#e8c97a]/30 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </motion.div>

        {/* Closed Envelope / Invitation Front Card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-[490px] rounded-[24px] p-[5px] shadow-[0_34px_75px_-18px_rgba(8,6,28,0.8),0_10px_28px_-8px_rgba(0,0,0,0.45)]"
          style={{
            background:
              "linear-gradient(145deg, rgba(232,201,122,0.82) 0%, rgba(168,128,42,0.45) 50%, rgba(232,201,122,0.82) 100%)",
          }}
        >
          <div
            className="relative rounded-[20px] overflow-hidden px-6 pt-8 pb-8 sm:px-9 sm:pt-9 sm:pb-9 text-center"
            style={{
              background:
                "linear-gradient(170deg, #fffdf9 0%, #f7f1e4 58%, #ede3ce 100%)",
            }}
          >
            {/* Archival fine paper grain */}
            <div className="absolute inset-0 paper-grain" aria-hidden="true" />

            {/* Top decorative envelope flap crease & gold stitching */}
            <svg
              viewBox="0 0 490 92"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-x-0 top-0 w-full h-[76px] sm:h-[88px] pointer-events-none"
            >
              <polygon points="0,0 490,0 245,84" fill="#f3ebd9" opacity="0.72" />
              <polyline points="0,0 245,84 490,0" fill="none" stroke="#d4af37" strokeWidth="1.6" opacity="0.7" />
              <polyline points="16,0 245,76 474,0" fill="none" stroke="#e8c97a" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.75" />
            </svg>

            {/* Inner gold border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[10px] rounded-[13px] border border-[#d4af37]/38"
            />
            <CornerFiligree position="tl" className="!text-[#c99a35]/80 !w-9 !h-9 sm:!w-11 sm:!h-11" />
            <CornerFiligree position="tr" className="!text-[#c99a35]/80 !w-9 !h-9 sm:!w-11 sm:!h-11" />
            <CornerFiligree position="bl" className="!text-[#c99a35]/80 !w-9 !h-9 sm:!w-11 sm:!h-11" />
            <CornerFiligree position="br" className="!text-[#c99a35]/80 !w-9 !h-9 sm:!w-11 sm:!h-11" />

            <div className="relative z-10">
              {/* 4 Official Logos */}
              <div className="flex justify-center items-center gap-2.5 sm:gap-4 mb-4">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
                  <Image
                    src={assetUrl("/logo-doan.png")}
                    alt="Logo Đoàn"
                    width={48}
                    height={48}
                    unoptimized
                    className="object-contain drop-shadow"
                  />
                </div>
                <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                  <Image
                    src={assetUrl("/logo-hoi.png")}
                    alt="Logo Hội"
                    width={48}
                    height={48}
                    unoptimized
                    className="rounded-full shadow ring-1 ring-[#d4af37]/45 bg-white w-full h-full object-cover"
                  />
                </div>
                <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                  <Image
                    src={assetUrl("/logo-ctut.png")}
                    alt="CTUT Logo"
                    width={48}
                    height={48}
                    unoptimized
                    className="rounded-full shadow ring-1 ring-[#d4af37]/45 bg-white w-full h-full object-cover"
                  />
                </div>
                <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                  <Image
                    src={assetUrl("/logo-bookclub.png")}
                    alt="BookClub Logo"
                    width={48}
                    height={48}
                    unoptimized
                    className="rounded-full shadow ring-1 ring-[#d4af37]/45 bg-white w-full h-full object-cover"
                  />
                </div>
              </div>

              <p className="text-[10px] sm:text-[10.5px] tracking-[0.22em] uppercase text-[#3b5578] font-semibold">
                {eventConfig.fullTitle}
              </p>

              <div className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full border border-[#d4af37]/50 bg-[#efe6d2]/85">
                <span className="text-[#8a651b] text-[10px] tracking-[0.22em] uppercase font-bold">
                  Thiệp Mời Điện Tử
                </span>
              </div>

              {/* Royal Blue Event Emblem Strip */}
              <div
                className="mt-4 rounded-2xl px-4 py-4 border border-[#d4af37]/45 shadow-inner relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(155deg, #1b4ca1 0%, #143b7d 58%, #102f63 100%)",
                }}
              >
                <div className="absolute inset-0 paper-grain-dark" aria-hidden="true" />
                <div className="relative z-10 flex flex-col items-center">
                  <Image
                    src={assetUrl("/events/sinhnhat8/text.png")}
                    alt={eventConfig.title}
                    width={300}
                    height={75}
                    unoptimized
                    priority
                    className="max-w-[240px] sm:max-w-[270px] w-full h-auto drop-shadow"
                  />
                  <p
                    className="mt-1 text-[#e8c97a] italic text-xs sm:text-sm"
                    style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  >
                    &ldquo;{eventConfig.slogan}&rdquo;
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-white/85">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#e8c97a]" />
                      {eventConfig.time} — {eventConfig.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowLocation(!showLocation)}
                      className="inline-flex items-center gap-1 text-[#e8c97a] hover:text-white transition-colors cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Địa điểm</span>
                      {showLocation ? (
                        <ChevronUp className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  </div>

                  <AnimatePresence>
                    {showLocation && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden text-[11px] text-white/80 mt-2 px-3 py-1.5 rounded bg-white/10 border-l-2 border-[#e8c97a]"
                      >
                        {eventConfig.location}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <GoldDivider className="my-5 opacity-75" />

              {/* Addressee Label Lookup Form */}
              <div className="text-left">
                <p
                  className="text-center text-base sm:text-lg font-medium italic text-[#102f63]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  Kính gửi thành viên CLB...
                </p>
                <p className="text-center text-[11.5px] text-[#566f90] mt-0.5 mb-3.5">
                  Nhập MSSV hoặc STT để nhận phong bì thiệp mời cá nhân hóa
                </p>

                <form onSubmit={handleSearch} className="space-y-3">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c7848]" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setSearchError(null);
                      }}
                      placeholder="Nhập MSSV hoặc STT của bạn..."
                      aria-label="Nhập MSSV hoặc STT của bạn"
                      className="w-full pl-10 pr-4 py-3 bg-[#fffdf9] border-0 border-b-2 border-[#c9a959] focus:border-[#2563eb] text-[#091a34] placeholder-[#8297b2] outline-none transition-colors rounded-t-lg shadow-xs text-sm font-medium"
                    />
                  </div>

                  {searchError && (
                    <p
                      role="alert"
                      className="text-center text-xs text-[#9b2226] bg-[#fdeceb] border border-[#f5c2bf] rounded-lg px-3 py-2"
                    >
                      {searchError}
                    </p>
                  )}

                  {/* Wax-seal Stamp Submit Button */}
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="w-full mt-1 py-2.5 px-5 rounded-full flex items-center justify-center gap-3 text-white font-semibold text-xs sm:text-sm tracking-[0.1em] uppercase shadow-[0_10px_22px_-8px_rgba(79,13,25,0.65)] transition-all hover:-translate-y-0.5 disabled:opacity-65 cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(135deg, #912437 0%, #6d1526 55%, #4a0c18 100%)",
                      border: "1px solid rgba(232,201,122,0.58)",
                    }}
                  >
                    {isSearching ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#f5de9a]" />
                        <span>Đang tìm thiệp mời...</span>
                      </>
                    ) : (
                      <>
                        <span className="-my-1.5 -ml-1 inline-flex shrink-0">
                          <WaxSeal size="sm" className="!w-8 !h-8" />
                        </span>
                        <span>Nhận thiệp mời của tôi</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="mt-5 pt-3 border-t border-dashed border-[#d4af37]/38 flex items-center justify-center gap-1.5 text-[11px] text-[#7a7188]">
                <Mail className="w-3.5 h-3.5 text-[#a4812f]" />
                <span>{eventConfig.contactEmail}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
