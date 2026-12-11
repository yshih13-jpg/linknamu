import Avatar from "@/components/Avatar";

type Props = {
  name: string;
  bio: string;
  avatar?: string;
  avatarFallback?: string;
};

export default function ProfileHeader({ name, bio, avatar, avatarFallback }: Props) {
  return (
    <header className="mb-8 text-center">
      <Avatar name={name} src={avatar} fallback={avatarFallback} />
      <h1 className="text-2xl font-bold tracking-tight sm:text-[26px]">{name}</h1>
      <p className="mt-1.5 leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
