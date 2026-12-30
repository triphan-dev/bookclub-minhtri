import { SlugInvitationClient } from "@/components/SlugInvitationClient";
import { Suspense } from "react";

function InvitationShellFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#3949AB]/10 via-white to-[#3949AB]/5">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm border border-[#3949AB]/20 shadow-2xl p-10 text-center">
        <div className="mx-auto w-10 h-10 rounded-full border-2 border-[#3949AB]/20 border-t-[#3949AB] animate-spin" />
        <p className="mt-5 text-[#3949AB] text-sm tracking-[0.2em] uppercase font-medium">
          Đang tải thiệp mời...
        </p>
      </div>
    </div>
  );
}

async function SlugResolver({
  params,
}: Pick<PageProps<"/[slug]">, "params">) {
  const { slug } = await params;
  return <SlugInvitationClient slug={decodeURIComponent(slug)} />;
}

export default function SlugInvitationPage({ params }: PageProps<"/[slug]">) {
  return (
    <Suspense fallback={<InvitationShellFallback />}>
      <SlugResolver params={params} />
    </Suspense>
  );
}
