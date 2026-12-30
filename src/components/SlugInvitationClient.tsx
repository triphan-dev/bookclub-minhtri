"use client";

import { EVENT_CONFIG } from "@/lib/config";
import {
  getInvitationBySlug,
  type InvitationData,
} from "@/lib/invitationApi";
import Link from "next/link";
import { useEffect, useState } from "react";
import { InvitationCardView } from "./InvitationCardView";

interface SlugInvitationClientProps {
  slug: string;
}

export function SlugInvitationClient({ slug }: SlugInvitationClientProps) {
  const [invitation, setInvitation] = useState<InvitationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getInvitationBySlug(slug)
      .then((data) => {
        if (!active) return;
        setInvitation(data);
        setError(null);
        const prefix = data.salutation ? `${data.salutation} ` : "";
        document.title = `Thiệp mời - ${prefix}${data.fullName} | ${EVENT_CONFIG.shortName}`;
      })
      .catch((err) => {
        if (!active) return;
        setInvitation(null);
        setError(
          err instanceof Error
            ? err.message
            : "Không tìm thấy thông tin thiệp mời."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0F261C] via-[#1B4332] to-[#122E22] px-4 text-center text-[#FAF6F0]">
        <div className="w-full max-w-md rounded-[2rem] border border-[#C99A49]/40 bg-[#FFFDF9]/10 p-10 backdrop-blur-md">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#E6CFA0]/30 border-t-[#E6CFA0]" />
          <p className="mt-5 font-display text-xl text-[#FAF6F0]">
            Đang mở thiệp mời...
          </p>
          <p className="mt-1.5 text-xs text-[#E6CFA0]/80">
            Vui lòng chờ trong giây lát
          </p>
        </div>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F0] px-4 py-12 text-center">
        <div className="w-full max-w-md rounded-[2rem] border border-[#C99A49]/40 bg-[#FFFDF9] p-8 shadow-[0_24px_55px_-28px_rgba(31,26,23,0.3)] sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C99A49] uppercase">
            Không Tìm Thấy Thiệp
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold text-[#1B4332]">
            Mã thiệp không hợp lệ
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#1F1A17]/75">
            {error ||
              "Đường link thiệp mời bạn truy cập không tồn tại hoặc đã được cập nhật."}
          </p>
          <p className="mt-2 font-mono text-xs text-[#1F1A17]/50">
            Slug: {slug}
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF6F0] shadow-md transition hover:bg-[#122E22]"
          >
            Quay về trang tra cứu thiệp
          </Link>
        </div>
      </div>
    );
  }

  return <InvitationCardView invitation={invitation} mode="envelope" />;
}
