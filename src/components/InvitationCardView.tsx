"use client";

import {
  BASE_PATH,
  EVENT_CONFIG,
  OFFICIAL_LOGOS,
  formatPositionLines,
} from "@/lib/config";
import type { InvitationData } from "@/lib/invitationApi";
import { downloadInvitationPng } from "@/lib/renderInvitationPng";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface InvitationCardViewProps {
  invitation: InvitationData;
  mode: "inline" | "envelope";
  onReset?: () => void;
}

function LogoRow({ size }: { size: "sm" | "md" }) {
  const dim = size === "sm" ? 44 : 56;
  const cls =
    size === "sm"
      ? "h-10 w-10 sm:h-11 sm:w-11"
      : "h-12 w-12 sm:h-14 sm:w-14";

  return (
    <div className="flex items-center justify-center gap-2.5 sm:gap-4">
      {OFFICIAL_LOGOS.map((logo) => (
        <div
          key={logo.src}
          className={`relative flex shrink-0 items-center justify-center ${cls}`}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={dim}
            height={dim}
            unoptimized
            className={
              logo.rounded
                ? "h-full w-full rounded-full bg-white/95 object-cover shadow-md ring-1 ring-[#E6CFA0]/55"
                : "h-full w-full object-contain drop-shadow-md"
            }
          />
        </div>
      ))}
    </div>
  );
}

function CornerOrnaments({ tone }: { tone: "gold" | "forest" }) {
  const color =
    tone === "gold" ? "border-[#E6CFA0]/55" : "border-[#C99A49]/55";
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-4 top-4 h-7 w-7 rounded-tl-lg border-l-2 border-t-2 ${color}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-4 top-4 h-7 w-7 rounded-tr-lg border-r-2 border-t-2 ${color}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-4 left-4 h-7 w-7 rounded-bl-lg border-b-2 border-l-2 ${color}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-4 right-4 h-7 w-7 rounded-br-lg border-b-2 border-r-2 ${color}`}
      />
    </>
  );
}

export function InvitationCardView({
  invitation,
  mode,
  onReset,
}: InvitationCardViewProps) {
  const [isOpened, setIsOpened] = useState(mode === "inline");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const positionLines = formatPositionLines(invitation.position);
  const sharePath = `${BASE_PATH}/${encodeURIComponent(invitation.slug)}`;

  async function handleCopyLink() {
    const fullUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${sharePath}`
        : `https://bookclub.io.vn${sharePath}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setActionMsg(null);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setActionMsg(`Không thể sao chép tự động. Link: ${fullUrl}`);
    }
  }

  async function handleDownloadPng() {
    setDownloading(true);
    setActionMsg(null);
    try {
      await downloadInvitationPng(invitation);
    } catch (err) {
      setActionMsg(
        err instanceof Error ? err.message : "Không thể xuất ảnh PNG."
      );
    } finally {
      setDownloading(false);
    }
  }

  if (mode === "envelope" && !isOpened) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F261C] via-[#1B4332] to-[#122E22] px-4 py-12 text-[#FAF6F0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#C99A49]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#E6CFA0]/12 blur-3xl"
        />

        <div className="absolute inset-x-0 top-5 z-20 mx-auto flex max-w-md justify-start px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6CFA0]/30 bg-[#122E22]/65 px-3.5 py-1.5 text-xs font-medium text-[#FAF6F0]/85 backdrop-blur-sm transition hover:border-[#E6CFA0] hover:text-[#FAF6F0]"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Trang tra cứu thiệp</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpened(true)}
          className="group relative z-10 w-full max-w-md cursor-pointer overflow-hidden rounded-[2rem] border border-[#C99A49]/45 bg-[#FFFDF9]/96 p-7 text-center text-[#1F1A17] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-300 hover:-translate-y-1 sm:p-10"
        >
          <CornerOrnaments tone="forest" />

          <LogoRow size="sm" />

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C99A49]/45 bg-[#F3ECE1] px-4 py-1 text-[11px] font-semibold tracking-[0.22em] text-[#1B4332] uppercase">
            <span>{EVENT_CONFIG.badgeText}</span>
          </div>

          <div className="mx-auto my-5 h-px w-16 bg-gradient-to-r from-transparent via-[#C99A49]/60 to-transparent" />

          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1F1A17]/50 uppercase">
            Trân trọng kính gửi
          </p>

          <div className="mt-2">
            {invitation.salutation ? (
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9B6E24] uppercase sm:text-sm">
                {invitation.salutation}
              </p>
            ) : null}
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1B4332] sm:text-3xl">
              {invitation.fullName}
            </h1>
          </div>

          {positionLines.length > 0 ? (
            <div className="mx-auto mt-3 max-w-xs space-y-1">
              {positionLines.map((line, idx) => (
                <p
                  key={`${line}-${idx}`}
                  className={`text-xs leading-snug sm:text-[13px] ${
                    idx === 0
                      ? "font-semibold text-[#1F1A17]/88"
                      : "text-[#1F1A17]/65"
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>
          ) : null}

          {invitation.studentId ? (
            <p className="mt-3 font-mono text-xs font-medium tracking-wider text-[#1B4332]/85">
              MSSV: {invitation.studentId}
            </p>
          ) : null}

          <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1B4332] to-[#265A44] px-8 py-3 text-xs font-semibold tracking-[0.16em] text-[#FAF6F0] uppercase shadow-lg transition group-hover:from-[#122E22] group-hover:to-[#1B4332]">
            <span>Nhấn để mở thiệp</span>
          </div>

          <p className="mt-5 font-mono text-[11px] text-[#1F1A17]/50">
            {EVENT_CONFIG.dateText} · {EVENT_CONFIG.venueName}
          </p>
        </button>
      </div>
    );
  }

  const cardBody = (
    <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#C99A49]/55 bg-gradient-to-br from-[#122E22] via-[#1B4332] to-[#153628] px-6 py-10 text-center text-[#FAF6F0] shadow-[0_32px_70px_-30px_rgba(12,32,24,0.78)] sm:px-12 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C99A49]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#E6CFA0]/10 blur-3xl"
      />
      <CornerOrnaments tone="gold" />

      <div className="relative z-10">
        <LogoRow size="md" />

        <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-[#E6CFA0] uppercase sm:text-xs">
          {EVENT_CONFIG.clubName}
        </p>
        <p className="mt-1 text-xs text-[#FAF6F0]/72">
          {EVENT_CONFIG.school}
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C99A49]/55 bg-[#10281E]/75 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#E6CFA0] uppercase">
          <span>Thiệp Mời Điện Tử</span>
        </div>

        <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-[#FAF6F0] sm:text-4xl">
          {EVENT_CONFIG.eventTitle}
        </h2>
        <p className="mt-1.5 text-sm text-[#E6CFA0]/90">
          {EVENT_CONFIG.eventSubtitle}
        </p>

        <div className="mx-auto my-6 flex items-center justify-center gap-3">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#E6CFA0]/45" />
          <span className="h-2 w-2 rotate-45 bg-[#C99A49]" />
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#E6CFA0]/45" />
        </div>

        <div className="mx-auto max-w-xl rounded-3xl border border-[#E6CFA0]/25 bg-[#10281E]/55 px-5 py-6 backdrop-blur-xs sm:px-8 sm:py-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FAF6F0]/70 uppercase">
            Trân trọng kính mời
          </p>

          {invitation.salutation ? (
            <p className="mt-2.5 text-xs font-semibold tracking-[0.16em] text-[#E6CFA0] uppercase sm:text-sm">
              {invitation.salutation}
            </p>
          ) : null}

          <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
            {invitation.fullName}
          </h3>

          {positionLines.length > 0 ? (
            <div className="mt-3 space-y-1">
              {positionLines.map((line, idx) => (
                <p
                  key={`${line}-${idx}`}
                  className={`text-xs leading-relaxed sm:text-sm ${
                    idx === 0
                      ? "font-medium text-[#FAF6F0]/92"
                      : "text-[#E6CFA0]/80"
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>
          ) : null}

          {invitation.studentId ? (
            <p className="mt-3 inline-block rounded-full border border-[#E6CFA0]/35 bg-[#1B4332]/70 px-4 py-1 font-mono text-xs font-semibold tracking-widest text-[#E6CFA0]">
              MSSV: {invitation.studentId}
            </p>
          ) : null}
        </div>

        <div className="mt-6 grid gap-3 text-left sm:grid-cols-3">
          {EVENT_CONFIG.infoCards.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E6CFA0]/20 bg-[#10281E]/48 p-4"
            >
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#E6CFA0] uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-base font-semibold text-[#FAF6F0]">
                {item.value}
              </p>
              <p className="mt-0.5 text-[11px] text-[#FAF6F0]/70">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C99A49] px-6 py-2.5 text-sm font-semibold text-[#122E22] shadow-md transition hover:bg-[#E6CFA0]"
          >
            {copied ? "Đã sao chép link thiệp" : "Sao chép link thiệp"}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloading}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E6CFA0]/60 bg-[#10281E]/45 px-6 py-2.5 text-sm font-semibold text-[#FAF6F0] transition hover:border-[#E6CFA0] hover:bg-[#10281E]/75 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {downloading ? "Đang tạo ảnh PNG..." : "Tải thiệp PNG"}
          </button>

          {mode === "inline" ? (
            <Link
              href={`/${invitation.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/35 px-5 py-2.5 text-sm font-medium text-[#FAF6F0]/90 transition hover:border-[#E6CFA0] hover:text-[#E6CFA0]"
            >
              Mở trang thiệp riêng
            </Link>
          ) : null}

          {mode === "inline" && onReset ? (
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer rounded-full px-4 py-2.5 text-sm font-medium text-[#E6CFA0]/85 underline-offset-4 transition hover:text-[#FAF6F0] hover:underline"
            >
              Tra cứu khác
            </button>
          ) : null}
        </div>

        {actionMsg ? (
          <p className="mt-4 rounded-xl border border-[#E6CFA0]/30 bg-[#10281E]/70 px-4 py-2 text-xs text-[#E6CFA0]">
            {actionMsg}
          </p>
        ) : null}

        <p className="mt-6 font-mono text-[11px] text-[#FAF6F0]/55">
          bookclub.io.vn{sharePath}
        </p>
      </div>
    </div>
  );

  if (mode === "inline") {
    return cardBody;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF6F0]">
      <header className="sticky top-0 z-20 border-b border-[#C99A49]/25 bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#C99A49]/40 bg-[#F3ECE1] px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] transition hover:border-[#1B4332]"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Trang tra cứu</span>
          </Link>
          <span className="truncate font-mono text-xs text-[#1B4332]/80">
            /minhtri/{invitation.slug}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
        {cardBody}

        <section className="mx-auto mt-14 max-w-4xl rounded-3xl border border-[#C99A49]/35 bg-[#FFFDF9]/95 p-7 text-center shadow-[0_20px_50px_-30px_rgba(31,26,23,0.28)] sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C99A49] uppercase">
            Lời Ngỏ
          </p>
          <blockquote className="mx-auto mt-4 max-w-2xl font-display text-xl italic leading-relaxed text-[#1B4332] sm:text-2xl">
            “{EVENT_CONFIG.slogan}”
          </blockquote>
          <p className="mt-4 text-sm text-[#1F1A17]/75">
            Sự hiện diện của {invitation.salutation ? `${invitation.salutation} ` : ""}
            <span className="font-semibold text-[#1B4332]">{invitation.fullName}</span>{" "}
            là niềm vinh hạnh lớn đối với {EVENT_CONFIG.clubName}.
          </p>
        </section>

        <section className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C99A49] uppercase">
              Chương Trình Buổi Tối
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1B4332]">
              Lịch Trình Giao Lưu
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_CONFIG.timeline.map((slot, index) => (
              <article
                key={slot.time}
                className="flex flex-col rounded-3xl border border-[#C99A49]/35 bg-[#FFFDF9]/95 p-6 shadow-[0_16px_40px_-28px_rgba(31,26,23,0.25)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#1B4332] px-3 py-1 font-mono text-xs font-semibold text-[#E6CFA0]">
                    {slot.time}
                  </span>
                  <span className="font-mono text-xs text-[#C99A49]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#1F1A17]">
                  {slot.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F1A17]/72">
                  {slot.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#C99A49]/30 bg-[#F3ECE1]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-7 text-center text-xs text-[#1F1A17]/70 sm:flex-row sm:px-8 sm:text-left">
          <p className="font-medium text-[#1B4332]">
            {EVENT_CONFIG.shortName} · {EVENT_CONFIG.school}
          </p>
          <p className="font-mono text-[11px] text-[#1F1A17]/60">
            Next.js Multi-Zones · basePath: /minhtri
          </p>
        </div>
      </footer>
    </div>
  );
}
