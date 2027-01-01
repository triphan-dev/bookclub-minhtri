"use client";

import InvitationCard from "@/components/sinhnhat8/InvitationCard";
import { eventConfig } from "@/lib/config";
import {
  getInvitationBySlug,
  type InvitationData,
} from "@/lib/invitationApi";
import Link from "next/link";
import { useEffect, useState } from "react";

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
        document.title = `Thiệp mời - ${prefix}${data.fullName} | ${eventConfig.fullTitle}`;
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
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#2563eb]/10 via-white to-[#1b4ca1]/5">
        <div className="w-full max-w-md bg-white/90 backdrop-blur-sm border border-[#1b4ca1]/20 shadow-2xl p-10 text-center">
          <div className="mx-auto w-10 h-10 rounded-full border-2 border-[#2563eb]/20 border-t-[#2563eb] animate-spin" />
          <p className="mt-5 text-[#102f63] text-sm tracking-[0.2em] uppercase font-medium">
            Đang tải thiệp mời...
          </p>
        </div>
      </div>
    );
  }

  if (error || !invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-[#133873] via-[#0d2549] to-[#091a34] text-white">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-[#d4af37]/30 rounded-2xl shadow-2xl p-8 text-center">
          <p className="text-[#60a5fa] text-xs tracking-[0.25em] uppercase font-medium">
            Không tìm thấy thiệp
          </p>
          <h1 className="mt-3 text-2xl font-light" style={{ fontFamily: "serif" }}>
            Mã thiệp không hợp lệ
          </h1>
          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            {error || "Đường link thiệp mời bạn truy cập không tồn tại hoặc đã được cập nhật."}
          </p>
          <p className="mt-2 font-mono text-xs text-white/45">
            Slug: {slug}
          </p>
          <Link
            href="/"
            className="mt-7 inline-flex items-center justify-center px-7 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm rounded-full shadow-lg border border-[#d4af37]/35 transition-colors"
          >
            Quay về trang tra cứu thiệp
          </Link>
        </div>
      </div>
    );
  }

  return (
    <InvitationCard
      salutation={invitation.salutation}
      guestName={invitation.fullName}
      guestPosition={invitation.position}
      studentId={invitation.studentId}
      slug={invitation.slug}
    />
  );
}
