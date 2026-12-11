/** 연출용으로 직접 쓴 문장이 나오는 곳에 붙이는 표시. 실제 AI 결과로 오해하지 않게 한다 */
export const ExampleBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full border border-border bg-white/80 px-2.5 py-1 text-[11px] text-muted-foreground backdrop-blur ${className}`}
    title="쉬운 문장은 소개를 위해 직접 쓴 예시예요. 실제 AI 변환 결과가 아니에요."
  >
    예시 화면
  </span>
);
