import Link from "next/link";

export default function PageFooter({ href = "/", label = "🌳 링크나무" }: { href?: string; label?: string }) {
  return (
    <footer className="mt-10 text-center text-sm">
      <Link href={href} className="text-muted transition-colors hover:text-accent">
        {label}
      </Link>
    </footer>
  );
}
