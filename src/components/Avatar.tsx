import Image from "next/image";

type Props = {
  name: string;
  /** public/ 기준 경로. 비어 있으면 이름 첫 글자를 보여줍니다. */
  src?: string;
  /** 사진 대신 보여줄 글자/이모지 (src가 없을 때) */
  fallback?: string;
};

const frame =
  "mx-auto mb-5 size-28 rounded-full shadow-[0_0_0_4px_var(--color-card-border),0_10px_24px_-8px_rgb(14_165_233/0.55)] sm:mb-6 sm:size-32";

export default function Avatar({ name, src, fallback }: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className={`${frame} object-cover`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${frame} grid place-items-center bg-linear-135 from-sky-400 to-sky-500 text-4xl font-bold text-white sm:text-5xl`}
    >
      {fallback ?? ([...name][0] || "?")}
    </div>
  );
}
