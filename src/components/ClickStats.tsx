import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";
import type { ProfileLink } from "@/lib/profiles";

type Props = {
  username: string;
  links: ProfileLink[];
};

/**
 * 링크별 클릭 수 (MongoDB). 요청마다 최신 값을 읽어야 하므로
 * connection()으로 요청 시점에 렌더링하고, 페이지에서는 <Suspense>로 감쌉니다.
 */
export default async function ClickStats({ username, links }: Props) {
  await connection();

  if (!isMongoConfigured()) {
    return (
      <Notice>
        MongoDB가 아직 연결되지 않았습니다. <code>.env.local</code>에 <code>MONGODB_URI</code>를 설정해 주세요.
      </Notice>
    );
  }

  let counts: Record<string, number>;
  try {
    counts = await getClickCounts(username);
  } catch (err) {
    console.error("[stats] 클릭 수를 불러오지 못했습니다:", err);
    return <Notice>클릭 수를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</Notice>;
  }

  const total = links.reduce((sum, l) => sum + (counts[l.id] ?? 0), 0);
  const max = Math.max(1, ...links.map((l) => counts[l.id] ?? 0));

  return (
    <>
      <p className="mt-1.5 text-center text-muted">전체 {total.toLocaleString()}회</p>
      <ul className="mt-7 grid gap-[18px]">
        {links.map((l) => {
          const n = counts[l.id] ?? 0;
          return (
            <li key={l.id}>
              <div className="mb-1.5 flex justify-between text-[15px]">
                <span>{l.title}</span>
                <b className="tabular-nums">{n.toLocaleString()}회</b>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-bar-track">
                <span
                  className="block h-full min-w-0.5 rounded-full bg-accent"
                  style={{ width: `${(n / max) * 100}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-7 rounded-2xl border border-card-border bg-card px-5 py-4 text-center text-sm leading-relaxed text-muted [&_code]:font-mono [&_code]:text-accent">
      {children}
    </p>
  );
}

export function ClickStatsSkeleton({ count }: { count: number }) {
  return (
    <div aria-busy="true" aria-label="클릭 수 불러오는 중">
      <p className="mt-1.5 text-center text-muted">불러오는 중…</p>
      <ul className="mt-7 grid gap-[18px]">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <div className="mb-1.5 h-5 w-1/3 animate-pulse rounded bg-bar-track motion-reduce:animate-none" />
            <div className="h-2.5 rounded-full bg-bar-track" />
          </li>
        ))}
      </ul>
    </div>
  );
}
