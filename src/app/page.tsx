import LinkCard from "@/components/LinkCard";
import PageFooter from "@/components/PageFooter";
import ProfileHeader from "@/components/ProfileHeader";

// TODO: 보여주기용 더미 값입니다. 진짜 내용으로 바꿔 주세요.
const profile = {
  name: "인한이의 일탈",
  bio: "울산 밤의 황제",
  // public/ 기준 경로. 내 사진을 public/images/에 넣고 경로만 바꾸면 됩니다.
  avatar: "/images/avatar-placeholder.png",
};

const links = [
  { title: "GitHub", subtitle: "github.com/username", href: "https://github.com/" },
  { title: "LinkedIn", subtitle: "linkedin.com/in/username", href: "https://www.linkedin.com/" },
  { title: "Blog", subtitle: "blog.example.com", href: "https://example.com/" },
];

// 메인 페이지: wireframe.png의 "프로필 페이지" 레이아웃
// (위: 원형 프로필 사진 · 이름 · 한 줄 소개 / 아래: 링크 카드 세로 나열)
export default function Home() {
  return (
    <>
      <ProfileHeader name={profile.name} bio={profile.bio} avatar={profile.avatar} />
      <ul className="grid gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard external href={link.href} title={link.title} subtitle={link.subtitle} />
          </li>
        ))}
      </ul>
      <PageFooter />
    </>
  );
}
