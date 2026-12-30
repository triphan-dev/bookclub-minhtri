import { MemberLookup } from "@/components/MemberLookup";
import { EVENT_CONFIG, OFFICIAL_LOGOS, assetUrl } from "@/lib/config";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <header className="sticky top-0 z-20 border-b border-[#C99A49]/25 bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#dau-trang"
            className="flex items-center gap-3 text-[#1B4332] transition hover:opacity-85"
          >
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-[#C99A49]/40">
              <Image
                src={assetUrl("/logo-bookclub.png")}
                alt="Logo CLB Sách CTUT"
                width={40}
                height={40}
                unoptimized
                className="h-full w-full object-cover"
              />
            </span>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold tracking-tight sm:text-lg">
                {EVENT_CONFIG.shortName}
              </p>
              <p className="text-[11px] tracking-[0.14em] text-[#1F1A17]/60 uppercase">
                Thiệp Mời Chính Thức
              </p>
            </div>
          </a>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 md:flex">
            <a
              href="#thu-ngo"
              className="text-sm font-medium text-[#1F1A17]/75 transition hover:text-[#1B4332]"
            >
              Thư ngỏ
            </a>
            <a
              href="#lich-trinh"
              className="text-sm font-medium text-[#1F1A17]/75 transition hover:text-[#1B4332]"
            >
              Lịch trình
            </a>
            <a
              href="#tra-cuu"
              className="text-sm font-medium text-[#1F1A17]/75 transition hover:text-[#1B4332]"
            >
              Tra cứu thiệp
            </a>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C99A49]/45 bg-[#F3ECE1] px-3 py-1 font-mono text-xs text-[#1B4332]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1B4332]" />
            /minhtri
          </span>
        </div>
      </header>

      <main id="dau-trang" className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <section className="relative overflow-hidden rounded-[2rem] border border-[#C99A49]/45 bg-[#1B4332] px-6 py-12 text-[#FAF6F0] shadow-[0_30px_70px_-34px_rgba(18,46,34,0.75)] sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#C99A49]/25 bg-[#C99A49]/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-[#E6CFA0]/15 bg-[#122E22]/60"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mb-7 flex items-center justify-center gap-3 sm:gap-5">
              {OFFICIAL_LOGOS.map((logo) => (
                <div
                  key={logo.src}
                  className="relative flex h-12 w-12 shrink-0 items-center justify-center sm:h-16 sm:w-16"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={64}
                    height={64}
                    unoptimized
                    className={
                      logo.rounded
                        ? "h-full w-full rounded-full bg-white/95 object-cover shadow-lg ring-2 ring-[#E6CFA0]/40"
                        : "h-full w-full object-contain drop-shadow-lg"
                    }
                  />
                </div>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#C99A49]/55 bg-[#122E22]/70 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-[#E6CFA0] uppercase">
              {EVENT_CONFIG.badgeText} · {EVENT_CONFIG.shortName}
            </div>

            <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#FAF6F0] sm:text-6xl">
              {EVENT_CONFIG.eventTitle}
            </h1>

            <p className="mt-4 text-base font-medium tracking-[0.04em] text-[#E6CFA0] sm:text-lg">
              {EVENT_CONFIG.eventSubtitle}
            </p>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#FAF6F0]/80 sm:text-base">
              Dành một buổi tối thật chậm để rời xa màn hình, mở lại trang giấy thơm
              mùi mực và gặp gỡ những người bạn cùng chung niềm yêu sách tại CTUT.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#tra-cuu"
                className="w-full rounded-full bg-[#C99A49] px-8 py-3.5 text-sm font-semibold text-[#122E22] shadow-lg transition hover:bg-[#E6CFA0] sm:w-auto"
              >
                Tra cứu thiệp mời
              </a>
              <a
                href="#lich-trinh"
                className="w-full rounded-full border border-[#E6CFA0]/50 px-8 py-3.5 text-sm font-semibold text-[#FAF6F0] transition hover:border-[#E6CFA0] hover:bg-[#122E22]/60 sm:w-auto"
              >
                Xem lịch trình
              </a>
            </div>
          </div>

          <div className="relative mt-12 grid gap-4 md:grid-cols-3">
            {EVENT_CONFIG.infoCards.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E6CFA0]/22 bg-[#122E22]/55 p-5 text-left backdrop-blur-xs"
              >
                <p className="text-xs font-medium tracking-[0.18em] text-[#E6CFA0] uppercase">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-[#FAF6F0]">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#FAF6F0]/72">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="tra-cuu" className="mt-20 scroll-mt-24">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C99A49] uppercase">
              Thiệp Mời Cá Nhân Hóa
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
              Tra Cứu Thiệp Mời Thành Viên
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1F1A17]/70 sm:text-base">
              Nhập MSSV hoặc STT của bạn trong danh sách CLB Sách CTUT để mở thiệp mời
              riêng, sao chép đường link chia sẻ hoặc tải thiệp về dạng ảnh PNG.
            </p>
          </div>
          <MemberLookup />
        </section>

        <section
          id="thu-ngo"
          className="mt-20 scroll-mt-24 grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]"
        >
          <div className="rounded-3xl border border-[#C99A49]/35 bg-[#FFFDF9]/95 p-7 shadow-[0_20px_50px_-30px_rgba(31,26,23,0.28)] sm:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C99A49] uppercase">
              Thư Ngỏ
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
              Gửi những tâm hồn yêu sách thân mến,
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-[#1F1A17]/82 sm:text-base">
              <p>
                Giữa nhịp học tập và đồ án hối hả tại giảng đường CTUT, chúng mình tin
                rằng mỗi người đều cần một khoảng lặng ấm áp để lắng nghe bản thân qua
                từng trang sách hay.
              </p>
              <p>
                Buổi giao lưu lần này không đặt nặng lý thuyết hay áp lực review học
                thuật. Bạn chỉ cần mang theo một tâm thế cởi mở — và nếu có thể, một
                cuốn sách cũ muốn gửi tặng người bạn mới gặp.
              </p>
            </div>
            <p className="mt-6 font-display text-lg font-medium italic text-[#1B4332]">
              — Ban Chủ Nhiệm CLB Sách CTUT
            </p>
          </div>

          <aside className="rounded-3xl border border-[#C99A49]/40 bg-[#F3ECE1] p-7 sm:p-8">
            <svg
              viewBox="0 0 32 32"
              fill="currentColor"
              className="h-8 w-8 text-[#C99A49]"
              aria-hidden="true"
            >
              <path d="M12.5 7C7.8 9.2 5 13.4 5 18.8V25h9v-9H9.5c.3-2.6 1.9-4.9 4.5-6.4L12.5 7Zm14 0c-4.7 2.2-7.5 6.4-7.5 11.8V25h9v-9h-4.5c.3-2.6 1.9-4.9 4.5-6.4L26.5 7Z" />
            </svg>
            <blockquote className="mt-4 font-display text-xl leading-relaxed text-[#1F1A17]">
              {EVENT_CONFIG.slogan}
            </blockquote>
            <p className="mt-4 text-xs tracking-[0.16em] text-[#1B4332] uppercase">
              Không gian Đọc · CTUT Book Club
            </p>
          </aside>
        </section>

        <section id="lich-trinh" className="mt-20 scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C99A49] uppercase">
              Chương Trình Buổi Tối
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1B4332] sm:text-4xl">
              Lịch Trình Giao Lưu
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1F1A17]/70 sm:text-base">
              Hai tiếng rưỡi nhẹ nhàng đi qua bốn trạm dừng kết nối người yêu sách.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_CONFIG.timeline.map((slot, index) => (
              <article
                key={slot.time}
                className="flex flex-col rounded-3xl border border-[#C99A49]/35 bg-[#FFFDF9]/95 p-6 shadow-[0_16px_40px_-28px_rgba(31,26,23,0.28)] transition hover:-translate-y-0.5 hover:border-[#1B4332]/50"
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
                <p className="mt-2.5 text-sm leading-relaxed text-[#1F1A17]/72">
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
