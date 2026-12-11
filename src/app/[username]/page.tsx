import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LinkCard from "@/components/LinkCard";
import PageFooter from "@/components/PageFooter";
import ProfileHeader from "@/components/ProfileHeader";
import { getAllUsernames, getProfile, hostOf } from "@/lib/profiles";

// profiles.json의 모든 사용자 페이지를 빌드 시 미리 만들어 둡니다.
export function generateStaticParams() {
  return getAllUsernames().map((username) => ({ username }));
}

export async function generateMetadata({ params }: PageProps<"/[username]">): Promise<Metadata> {
  const { username } = await params;
  const profile = getProfile(username);
  if (!profile) return {};
  return {
    title: `${profile.name} | 링크나무`,
    description: profile.bio,
  };
}

export default async function ProfilePage({ params }: PageProps<"/[username]">) {
  const { username } = await params;
  const profile = getProfile(username);
  if (!profile) notFound();

  return (
    <>
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      <ul className="grid gap-3">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard
              external
              href={`/go/${encodeURIComponent(username)}/${encodeURIComponent(link.id)}`}
              title={link.title}
              subtitle={hostOf(link.url)}
            />
          </li>
        ))}
      </ul>
      <PageFooter />
    </>
  );
}
