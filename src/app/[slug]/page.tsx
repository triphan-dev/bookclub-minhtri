import { SlugInvitationClient } from "@/components/SlugInvitationClient";
import { Suspense } from "react";

function InvitationShellFallback() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0F261C] via-[#1B4332] to-[#122E22] px-4 text-center text-[#FAF6F0]">
      <div className="w-full max-w-md rounded-[2rem] border border-[#C99A49]/40 bg-[#FFFDF9]/10 p-10 backdrop-blur-md">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#E6CFA0]/30 border-t-[#E6CFA0]" />
        <p className="mt-5 font-display text-xl text-[#FAF6F0]">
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
