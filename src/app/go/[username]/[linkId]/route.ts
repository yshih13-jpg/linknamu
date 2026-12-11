import { connection } from "next/server";
import { recordClick } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";
import { getLink } from "@/lib/profiles";

type Ctx = RouteContext<"/go/[username]/[linkId]">;

function redirectTo(url: string) {
  return new Response(null, {
    status: 302,
    headers: { Location: url, "Cache-Control": "no-store" },
  });
}

/** 클릭 수를 1 올리고 원래 링크로 이동합니다. */
export async function GET(_req: Request, { params }: Ctx) {
  // 요청마다 실행되어야 하므로 프리렌더링하지 않습니다.
  await connection();

  const { username, linkId } = await params;
  const link = getLink(username, linkId);
  if (!link) return new Response("Not Found", { status: 404 });

  if (isMongoConfigured()) {
    try {
      await recordClick(username, linkId);
    } catch (err) {
      // DB에 문제가 있어도 방문자는 원래 링크로 보내 줍니다.
      console.error("[go] 클릭 기록 실패:", err);
    }
  }

  return redirectTo(link.url);
}

/** HEAD 요청(링크 미리보기 봇 등)은 클릭으로 세지 않고 이동만 시킵니다. */
export async function HEAD(_req: Request, { params }: Ctx) {
  await connection();
  const { username, linkId } = await params;
  const link = getLink(username, linkId);
  if (!link) return new Response(null, { status: 404 });
  return redirectTo(link.url);
}
