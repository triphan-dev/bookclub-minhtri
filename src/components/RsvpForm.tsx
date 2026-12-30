"use client";

import { useState, type FormEvent } from "react";

const ACTIVITIES = [
  {
    id: "trao-doi-sach",
    label: "Trao đổi sách",
    description: "Mang theo 1 cuốn sách cũ để đổi lấy 1 câu chuyện mới.",
  },
  {
    id: "review-sach",
    label: "Review sách",
    description: "Chia sẻ 3 phút cảm nhận về tựa sách bạn tâm đắc nhất.",
  },
  {
    id: "ca-phe-sach",
    label: "Giao lưu cà phê sách",
    description: "Trò chuyện tự do cùng các thành viên CLB Sách CTUT.",
  },
] as const;

type ActivityId = (typeof ACTIVITIES)[number]["id"];

interface PassData {
  fullName: string;
  studentInfo: string;
  contact: string;
  activity: ActivityId;
  activityLabel: string;
  bookTitle: string;
  passCode: string;
}

function generatePassCode(name: string, contact: string): string {
  const seed = `${name.trim().toLowerCase()}|${contact.trim().toLowerCase()}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const token = (hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(-6);
  return `CTUT-BC-${token}`;
}

export function RsvpForm() {
  const [fullName, setFullName] = useState("");
  const [studentInfo, setStudentInfo] = useState("");
  const [contact, setContact] = useState("");
  const [activity, setActivity] = useState<ActivityId>("trao-doi-sach");
  const [bookTitle, setBookTitle] = useState("");
  const [error, setError] = useState("");
  const [pass, setPass] = useState<PassData | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError("Vui lòng nhập họ và tên đầy đủ của bạn.");
      return;
    }

    const emailOrPhoneRegex = /(^[^\s@]+@[^\s@]+\.[^\s@]+$)|(^[0-9+\-\s()]{9,15}$)/;
    if (!emailOrPhoneRegex.test(trimmedContact)) {
      setError("Vui lòng nhập email hoặc số điện thoại hợp lệ.");
      return;
    }

    setError("");
    const selectedActivity = ACTIVITIES.find((item) => item.id === activity) ?? ACTIVITIES[0];
    setPass({
      fullName: trimmedName,
      studentInfo: studentInfo.trim(),
      contact: trimmedContact,
      activity: selectedActivity.id,
      activityLabel: selectedActivity.label,
      bookTitle: bookTitle.trim(),
      passCode: generatePassCode(trimmedName, trimmedContact),
    });
  }

  function handleReset() {
    setPass(null);
    setError("");
  }

  if (pass) {
    return (
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#C99A49]/50 bg-[#1B4332] text-[#FAF6F0] shadow-[0_24px_60px_-24px_rgba(18,46,34,0.65)]">
        <div className="border-b border-dashed border-[#C99A49]/50 px-6 py-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C99A49]/50 bg-[#122E22]/70 px-3 py-1 text-xs font-medium tracking-[0.18em] text-[#E6CFA0] uppercase">
              Thẻ Mời Điện Tử
            </span>
            <span className="font-mono text-sm tracking-widest text-[#E6CFA0]">
              {pass.passCode}
            </span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#FAF6F0]">
            Hẹn gặp bạn, {pass.fullName}!
          </h3>
          <p className="mt-1 text-sm text-[#FAF6F0]/80">
            CLB Sách CTUT đã ghi nhận đăng ký của bạn (bản xem trước cục bộ).
          </p>
        </div>

        <div className="grid gap-4 px-6 py-6 sm:grid-cols-2 sm:px-8">
          <div className="rounded-2xl border border-[#FAF6F0]/15 bg-[#122E22]/55 p-4">
            <p className="text-xs tracking-[0.16em] text-[#E6CFA0] uppercase">
              Hoạt động đã chọn
            </p>
            <p className="mt-1.5 text-base font-semibold">{pass.activityLabel}</p>
          </div>
          <div className="rounded-2xl border border-[#FAF6F0]/15 bg-[#122E22]/55 p-4">
            <p className="text-xs tracking-[0.16em] text-[#E6CFA0] uppercase">
              Liên hệ
            </p>
            <p className="mt-1.5 truncate text-base font-semibold">{pass.contact}</p>
          </div>
          <div className="rounded-2xl border border-[#FAF6F0]/15 bg-[#122E22]/55 p-4">
            <p className="text-xs tracking-[0.16em] text-[#E6CFA0] uppercase">
              Thời gian &amp; Địa điểm
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FAF6F0]/90">
              Thứ Bảy, 18:00 – 20:30 · Không gian Đọc, CTUT
            </p>
          </div>
          <div className="rounded-2xl border border-[#FAF6F0]/15 bg-[#122E22]/55 p-4">
            <p className="text-xs tracking-[0.16em] text-[#E6CFA0] uppercase">
              MSSV / Khoa &amp; Sách chia sẻ
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FAF6F0]/90">
              {pass.studentInfo || "Khách mời tự do"}
              {pass.bookTitle ? ` · "${pass.bookTitle}"` : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF6F0]/15 bg-[#122E22]/45 px-6 py-4 sm:px-8">
          <p className="text-xs text-[#FAF6F0]/75">
            Đưa mã thẻ này tại bàn đón khách để nhận bookmark kỷ niệm.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-full border border-[#C99A49] px-5 py-2 text-sm font-medium text-[#E6CFA0] transition hover:bg-[#C99A49] hover:text-[#122E22]"
          >
            Chỉnh sửa / Đăng ký khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-2xl rounded-3xl border border-[#C99A49]/35 bg-[#FFFDF9]/95 p-6 shadow-[0_20px_55px_-28px_rgba(31,26,23,0.3)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium text-[#1F1A17]"
          >
            Họ và tên <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Ví dụ: Nguyễn Minh Trí"
            className="w-full rounded-xl border border-[#1F1A17]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#1F1A17] outline-none transition placeholder:text-[#1F1A17]/40 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
          />
        </div>

        <div>
          <label
            htmlFor="studentInfo"
            className="mb-1.5 block text-sm font-medium text-[#1F1A17]"
          >
            MSSV / Khoa <span className="text-xs font-normal text-[#1F1A17]/55">(tuỳ chọn)</span>
          </label>
          <input
            id="studentInfo"
            name="studentInfo"
            type="text"
            value={studentInfo}
            onChange={(event) => setStudentInfo(event.target.value)}
            placeholder="Ví dụ: CNTT · K10"
            className="w-full rounded-xl border border-[#1F1A17]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#1F1A17] outline-none transition placeholder:text-[#1F1A17]/40 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact"
            className="mb-1.5 block text-sm font-medium text-[#1F1A17]"
          >
            Email hoặc SĐT <span className="text-[#9E2A2B]">*</span>
          </label>
          <input
            id="contact"
            name="contact"
            type="text"
            required
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder="ban@ctuet.edu.vn hoặc 09xx..."
            className="w-full rounded-xl border border-[#1F1A17]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#1F1A17] outline-none transition placeholder:text-[#1F1A17]/40 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2.5 text-sm font-medium text-[#1F1A17]">
          Hoạt động bạn muốn tham gia
        </legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {ACTIVITIES.map((item) => {
            const active = activity === item.id;
            return (
              <label
                key={item.id}
                className={`flex cursor-pointer flex-col rounded-2xl border p-3.5 transition ${
                  active
                    ? "border-[#1B4332] bg-[#1B4332] text-[#FAF6F0] shadow-sm"
                    : "border-[#1F1A17]/15 bg-[#FAF6F0] text-[#1F1A17] hover:border-[#C99A49]"
                }`}
              >
                <input
                  type="radio"
                  name="activity"
                  value={item.id}
                  checked={active}
                  onChange={() => setActivity(item.id)}
                  className="sr-only"
                />
                <span className="text-sm font-semibold">{item.label}</span>
                <span
                  className={`mt-1 text-xs leading-relaxed ${
                    active ? "text-[#FAF6F0]/80" : "text-[#1F1A17]/65"
                  }`}
                >
                  {item.description}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <label
          htmlFor="bookTitle"
          className="mb-1.5 block text-sm font-medium text-[#1F1A17]"
        >
          Tựa sách muốn chia sẻ <span className="text-xs font-normal text-[#1F1A17]/55">(tuỳ chọn)</span>
        </label>
        <input
          id="bookTitle"
          name="bookTitle"
          type="text"
          value={bookTitle}
          onChange={(event) => setBookTitle(event.target.value)}
          placeholder="Ví dụ: Tuổi trẻ đáng giá bao nhiêu, Nhà giả kim..."
          className="w-full rounded-xl border border-[#1F1A17]/15 bg-[#FAF6F0] px-4 py-3 text-sm text-[#1F1A17] outline-none transition placeholder:text-[#1F1A17]/40 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/20"
        />
      </div>

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-[#9E2A2B]/25 bg-[#9E2A2B]/8 px-4 py-2.5 text-sm text-[#7F1D1D]"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-[#1F1A17]/60">
          Nhận ngay Thẻ Mời Điện Tử sau khi xác nhận.
        </p>
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-[#1B4332] px-7 py-3 text-sm font-semibold text-[#FAF6F0] shadow-md transition hover:bg-[#122E22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
        >
          Xác nhận tham dự
        </button>
      </div>
    </form>
  );
}
