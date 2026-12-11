import { useId, useState, type MouseEvent, type Ref } from "react";
import { copyText } from "../../lib";

type CopyStatus = "idle" | "copied" | "failed";

const STATUS_MESSAGE: Record<CopyStatus, string> = {
  idle: "",
  copied: "링크를 복사했어요. 휴대폰으로 보내 열어 보세요.",
  failed: "복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요.",
};

type Props = {
  ref: Ref<HTMLDialogElement>;
  onClose: () => void;
};

/**
 * 넓은 화면에서 시작 버튼을 눌렀을 때 뜨는 안내.
 * 기본 <dialog> 의 showModal 로 열어서 바깥은 비활성(포커스 트랩)되고 Esc 로 닫힌다.
 */
export const MobileOnlyDialog = ({ ref, onClose }: Props) => {
  const titleId = useId();
  const descriptionId = useId();
  const [status, setStatus] = useState<CopyStatus>("idle");

  const handleCopy = async () => {
    const isCopied = await copyText(window.location.href);
    setStatus(isCopied ? "copied" : "failed");
  };

  const handleClose = () => {
    setStatus("idle");
    onClose();
  };

  // 안쪽 상자 밖(배경)을 누르면 닫는다
  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  };

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={handleClose}
      onClick={handleBackdropClick}
      className="start-dialog m-auto w-[min(92vw,26rem)] rounded-2xl bg-white p-0 text-foreground shadow-2xl"
    >
      <div className="p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand-tint text-brand-deep"
        >
          <PhoneIcon />
        </div>
        <h2 id={titleId} className="font-hsjandari text-2xl leading-snug">
          easybook은 모바일에서만 지원돼요
        </h2>
        <p id={descriptionId} className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
          휴대폰으로 이 페이지를 열면 바로 읽기를 시작할 수 있어요. 링크를 복사해서 휴대폰으로
          보내 보세요. 소개 페이지는 지금 화면에서도 계속 둘러볼 수 있어요.
        </p>

        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-brand-deep">
          {STATUS_MESSAGE[status]}
        </p>

        {/* 열리면 DOM 의 첫 버튼(링크 복사)에 포커스가 간다. 화면에서는 오른쪽에 둔다 */}
        <form method="dialog" className="mt-4 flex flex-col gap-2 sm:flex-row-reverse sm:justify-start">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-[var(--radius)] bg-brand-deep px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-darker"
          >
            링크 복사
          </button>
          <button
            type="submit"
            className="rounded-[var(--radius)] px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted"
          >
            닫기
          </button>
        </form>
      </div>
    </dialog>
  );
};

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <path d="M10.5 18.5h3" strokeLinecap="round" />
  </svg>
);
