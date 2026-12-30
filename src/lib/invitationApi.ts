import { API_URL } from "./config";

export interface InvitationData {
  slug: string;
  salutation: string | null;
  fullName: string;
  studentId: string | null;
  position: string | null;
}

interface AppsScriptResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

async function callAppsScript<T>(fn: string, args: unknown[]): Promise<T> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ fn, args }),
    redirect: "follow",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Máy chủ tạm thời không phản hồi (HTTP ${response.status}).`);
  }

  let json: AppsScriptResponse<T>;
  try {
    json = (await response.json()) as AppsScriptResponse<T>;
  } catch {
    throw new Error("Phản hồi từ hệ thống thiệp mời không hợp lệ.");
  }

  if (!json.ok || !json.data) {
    throw new Error(json.error || "Không tìm thấy thông tin thiệp mời.");
  }

  return json.data;
}

export async function getInvitationByMember(
  query: string
): Promise<InvitationData> {
  const trimmed = query.trim();
  if (!trimmed) {
    throw new Error("Vui lòng nhập MSSV hoặc STT của bạn.");
  }
  return callAppsScript<InvitationData>("pubGetInvitationByMember", [trimmed]);
}

export async function getInvitationBySlug(
  slug: string
): Promise<InvitationData> {
  const trimmed = slug.trim();
  if (!trimmed) {
    throw new Error("Mã thiệp mời không hợp lệ.");
  }
  return callAppsScript<InvitationData>("pubGetInvitationBySlug", [trimmed]);
}
