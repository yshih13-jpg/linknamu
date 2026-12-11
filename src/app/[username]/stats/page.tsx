import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ClickStats, { ClickStatsSkeleton } from "@/components/ClickStats";
import PageFooter from "@/components/PageFooter";
import { getAllUsernames, getProfile } from "@/lib/profiles";

export function generateStaticParams() {
  return getAllUsernames().map((username) => ({ username }));
}

export async function generateMetadata({ params }: PageProps<"/[username]/stats">): Promise<Metadata> {
  const { username } = await params;
  const profile = getProfile(username);
  if (!profile) return {};
  return { title: `${profile.name} 클릭 통계 | 링크나무`, robots: { index: false } };
}

export default async function StatsPage({ params }: PageProps<"/[username]/stats">) {
  const { username } = await params;
  const profile = getProfile(username);
  if (!profile) notFound();

  return (
    <>
      <h1 className="text-center text-2xl font-bold">클릭 통계</h1>
      <p className="mt-1.5 text-center text-muted">{profile.name}</p>

      {/* 제목은 정적으로, 클릭 수는 요청 시점에 MongoDB에서 읽어 스트리밍합니다. */}
      <Suspense fallback={<ClickStatsSkeleton count={profile.links.length} />}>
        <ClickStats username={username} links={profile.links} />
      </Suspense>

      <PageFooter href={`/${username}`} label="← 프로필로 돌아가기" />
    </>
  );
}
