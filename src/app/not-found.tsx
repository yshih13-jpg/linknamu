import PageFooter from "@/components/PageFooter";

export default function NotFound() {
  return (
    <>
      <h1 className="text-center text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <p className="mt-1.5 text-center text-muted">주소가 맞는지 다시 확인해 주세요.</p>
      <PageFooter label="🌳 링크나무 홈" />
    </>
  );
}
