import profilesJson from "@/data/profiles.json";

export type ProfileLink = {
  /** 클릭 집계에 쓰는 고유 ID (URL에 들어가므로 영문/숫자 권장) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/images/me.jpg"). 비워 두면 이름 첫 글자를 표시합니다. */
  avatar: string;
  links: ProfileLink[];
};

const profiles: Record<string, Profile> = profilesJson;

export function getAllUsernames(): string[] {
  return Object.keys(profiles);
}

export function getAllProfiles(): [username: string, profile: Profile][] {
  return Object.entries(profiles);
}

export function getProfile(username: string): Profile | null {
  return Object.hasOwn(profiles, username) ? profiles[username] : null;
}

export function getLink(username: string, linkId: string): ProfileLink | null {
  return getProfile(username)?.links.find((l) => l.id === linkId) ?? null;
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
