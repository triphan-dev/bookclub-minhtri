"use client";

import {
  getInvitationByMember,
  type InvitationData,
} from "@/lib/invitationApi";
import { useState, type FormEvent } from "react";
import { InvitationCardView } from "./InvitationCardView";

export function MemberLookup() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [invitation, setInvitation] = useState<InvitationData | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setError("Vui lòng nhập MSSV hoặc STT của bạn trong danh sách CLB.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await getInvitationByMember(trimmed);
      setInvitation(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể tra cứu thiệp mời lúc này. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  }

  if (invitation) {
    return (
      <InvitationCardView
        invitation={invitation}
        mode="inline"
        onReset={() => {
          setInvitation(null);
          setError("");
        }}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-2xl rounded-3xl border border-[#C99A49]/35 bg-[#FFFDF9]/95 p-6 shadow-[0_20px_55px_-28px_rgba(31,26,23,0.3)] sm:p-8"
    >
      <label
        htmlFor="memberQuery"
        className="mb-2 block text-sm font-semibold text-[#1B4332]"
      >
        Nhập MSSV hoặc STT thành viên CLB
      </label>
      <p className="mb-4 text-xs leading-relaxed text-[#1F1A17]/65 sm:text-sm">
        Hỗ trợ đầy đủ MSSV 7 số, MSSV 8 số Khóa 26 (VD:{" "}
        <span className="font-mono text-[#1B4332]">CNDT2511036</span>,{" "}
        <span className="font-mono text-[#1B4332]">KETO26110001</span>) hoặc số
        thứ tự STT trong danh sách CLB (VD:{" "}
        <span className="font-mono text-[#1B4332]">1</span>,{" "}
        <span className="font-mono text-[#1B4332]">25</span>).
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="memberQuery"
          name="memberQuery"
          type="text"
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (error) setError("");
          }}
          placeholder="VD: CNDT2511036 hoặc STT: 1"
          className="w-full flex-1 rounded-xl border border-[#1F1A17]/15 bg-[#FAF6F0] px-4 py-3.5 text-sm font-medium text-[#1F1A17] outline-none transition placeholder:font-normal placeholder:text-[#1F1A17]/40 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
        />
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-xl bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-md transition hover:bg-[#122E22] disabled:cursor-not-allowed disabled:opacity-60 sm:shrink-0"
        >
          {loading ? "Đang tra cứu..." : "Tra cứu thiệp"}
        </button>
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-[#9E2A2B]/25 bg-[#9E2A2B]/8 px-4 py-2.5 text-sm text-[#7F1D1D]"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-5 border-t border-dashed border-[#C99A49]/35 pt-4 text-xs text-[#1F1A17]/60">
        Thầy/Cô, đại biểu và khách mời đặc biệt vui lòng mở đường link thiệp mời
        riêng do Ban Tổ Chức gửi trực tiếp.
      </div>
    </form>
  );
}
