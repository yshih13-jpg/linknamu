import Link from "next/link";

type Props = {
  href: string;
  title: string;
  subtitle: string;
  /** true면 새 탭에서 여는 외부 링크(<a>), false면 앱 내부 이동(<Link>) */
  external?: boolean;
};

const cardClass =
  "group grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-2xl border border-card-border bg-card px-5 py-4 " +
  "shadow-[0_1px_2px_rgb(15_23_42/0.04),0_8px_20px_-10px_rgb(14_165_233/0.25)] backdrop-blur-md " +
  "transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_2px_4px_rgb(15_23_42/0.04),0_14px_28px_-12px_rgb(14_165_233/0.45)] " +
  "active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent motion-reduce:transition-none";

function Content({ title, subtitle, external }: Omit<Props, "href">) {
  return (
    <>
      <span className="min-w-0">
        <span className="block truncate text-base font-semibold">{title}</span>
        <span className="block truncate text-[13px] text-muted">{subtitle}</span>
      </span>
      <span aria-hidden="true" className="text-lg text-accent">
        {external ? "↗" : "→"}
      </span>
    </>
  );
}

export default function LinkCard({ href, title, subtitle, external = false }: Props) {
  if (external) {
    // 클릭 집계 라우트(/go/...)로 보낸 뒤 원래 주소로 리다이렉트됩니다.
    // 프리페치되면 클릭 수가 잘못 올라가므로 next/link 대신 일반 <a>를 씁니다.
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cardClass}>
        <Content title={title} subtitle={subtitle} external />
      </a>
    );
  }
  return (
    <Link href={href} className={cardClass}>
      <Content title={title} subtitle={subtitle} />
    </Link>
  );
}
