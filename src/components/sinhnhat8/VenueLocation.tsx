"use client";

import { assetUrl, eventConfig } from "@/lib/config";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink, Image as ImageIcon, Map } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ViewMode = "image" | "map";

// Google Maps embed URL
const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d552.8834470739159!2d105.76790139634893!3d10.047190524549935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0880f08006ffb%3A0x9a745510330faf4e!2zVHLGsOG7nW5nIMSQ4bqhaSBo4buNYyBL4bu5IHRodeG6rXQgLSBDw7RuZyBuZ2jhu4cgQ-G6p24gVGjGoQ!5e1!3m2!1svi!2s!4v1766044159075!5m2!1svi!2s";

// Google Maps directions URL
const MAPS_DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=10.047190524549935,105.76790139634893&destination_place_id=ChIJ-2_wCJCIDjER2K8fMxBnlJo";

export default function VenueLocation() {
  const [viewMode, setViewMode] = useState<ViewMode>("image");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(eventConfig.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = eventConfig.contactEmail;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-sm md:max-w-lg mx-auto space-y-4 md:space-y-6">
      {/* Main venue card */}
      <div className="bg-white rounded-xl md:rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Toggle tabs */}
        <div className="flex bg-gray-50 p-1 md:p-1.5 m-2 md:m-3 rounded-lg md:rounded-xl">
          <button
            onClick={() => setViewMode("image")}
            className={`flex-1 flex items-center justify-center gap-1.5 md:gap-2 py-2 md:py-2.5 px-3 md:px-4 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all duration-300 ${
              viewMode === "image"
                ? "bg-white text-[#3949AB] shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
            Hình ảnh
          </button>
          <button
            onClick={() => setViewMode("map")}
            className={`flex-1 flex items-center justify-center gap-1.5 md:gap-2 py-2 md:py-2.5 px-3 md:px-4 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all duration-300 ${
              viewMode === "map"
                ? "bg-white text-[#3949AB] shadow-md"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Map className="w-3.5 h-3.5 md:w-4 md:h-4" />
            Bản đồ
          </button>
        </div>

        {/* Image/Map container */}
        <div className="relative aspect-[2.39/1] overflow-hidden bg-gray-100">
          <AnimatePresence mode="wait">
            {viewMode === "image" ? (
              <motion.div
                key="image"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={assetUrl("/venue.jpg")}
                  alt="Địa điểm tổ chức sự kiện"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 512px"
                />
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </motion.div>
            ) : (
              <motion.div
                key="map"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <iframe
                  src={MAPS_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bản đồ địa điểm"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Location info */}
        <div className="p-3 md:p-5">
          <div className="flex items-start gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-[#3949AB] to-[#5C6BC0] flex items-center justify-center flex-shrink-0">
              <Map className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-400 text-[10px] md:text-xs uppercase tracking-wider mb-0.5 md:mb-1">Địa điểm</p>
              <p className="text-gray-800 text-sm md:text-base font-medium leading-relaxed">
                {eventConfig.location}
              </p>
            </div>
          </div>

          {/* Directions button */}
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 md:mt-4 w-full flex items-center justify-center gap-2 py-2.5 md:py-3 px-4 bg-gradient-to-r from-[#3949AB] to-[#5C6BC0] text-white rounded-lg md:rounded-xl font-medium text-xs md:text-sm hover:opacity-90 transition-opacity"
          >
            <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" />
            Chỉ đường trên Google Maps
          </a>
        </div>
      </div>

      {/* Contact card */}
      <div className="bg-white rounded-xl md:rounded-2xl shadow-lg overflow-hidden border border-gray-100 p-3 md:p-5">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-[#3949AB]/10 to-[#5C6BC0]/10 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-[#3949AB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-400 text-[10px] md:text-xs uppercase tracking-wider mb-0.5 md:mb-1">Liên hệ</p>
            <p className="text-gray-800 text-sm md:text-base font-medium truncate">
              {eventConfig.contactEmail}
            </p>
          </div>
          <button
            onClick={handleCopyEmail}
            className={`flex items-center gap-1 md:gap-1.5 px-2.5 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg text-xs md:text-sm font-medium transition-all duration-300 ${
              copied
                ? "bg-green-100 text-green-600"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Đã copy</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
