import { useRef, useState } from 'react';

import { CommentInput, CTAButton } from '@/shared/components';
import { useFetchUserInfo } from '@/shared/hooks';
import { COMMENT_MIN_LENGTH } from '@/shared/schemas';
import cn from '@/utils/cn';
import { useKeyboardInset } from '../hooks/useKeyboardInset';

interface ReviewCommentBarProps {
  value: string;
  /** 전송했을 때 검사에 걸린 문구 */
  error: string | null;
  /** 이 카드의 코멘트를 올리는 중 */
  isPosting: boolean;
  onChange: (value: string) => void;
  /** 전송 아이콘·Enter — 게시만 하고 카드에 머문다. 검사에 걸리면 커서를 옮길 위치를 돌려준다 */
  onSubmit: () => number | null;
  /** 하단 버튼 — 게시한 뒤 다음 카드로 간다. 검사에 걸리면 커서를 옮길 위치를 돌려준다 */
  onSubmitAndNext: () => number | null;
  /** 코멘트 없이 다음 카드로 */
  onNext: () => void;
}

// 10.2.1 평가를 마친 카드 아래에 붙는 코멘트 입력 바. 키보드가 올라오면 키보드 바로 위에 붙는다
// 기본: 빈 입력창 + 다음 (높이 63, 화면이 미리 비워 둔 자리) / 작성 중: 입력창 + 에러 + 게시하고 다음 (위로 커지며 카드를 덮는다)
export const ReviewCommentBar = ({
  value,
  error,
  isPosting,
  onChange,
  onSubmit,
  onSubmitAndNext,
  onNext,
}: ReviewCommentBarProps) => {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const keyboardInset = useKeyboardInset();
  const { data: userInfo } = useFetchUserInfo();

  // 하단 버튼 모양도 바뀌어야 해서, CommentInput 의 Writing 전환과 같은 기준(포커스 또는 글)을 바에서도 쓴다
  const [isFocused, setIsFocused] = useState(false);
  const isWriting = isFocused || value.length > 0;

  // 전송 후 에러가 나면 에러가 난 첫 단어(범위)의 끝으로 커서를 옮긴다
  const moveCaret = (caretIndex: number | null) => {
    const textarea = inputRef.current;
    if (caretIndex === null || !textarea) return;
    textarea.focus();
    textarea.setSelectionRange(caretIndex, caretIndex);
  };

  return (
    <section
      data-feature="F-0145"
      aria-label="코멘트 작성"
      // 키보드 높이는 기기·순간마다 달라 런타임 값으로 둔다
      style={{ bottom: keyboardInset }}
      onFocus={(e) => {
        // 입력창만 작성 중으로 본다. 크롬은 누른 버튼에도 포커스를 줘서, "다음"을 누르는 순간
        // 바가 작성 중 모양으로 바뀌면 손을 뗄 때 그 자리에 다른 버튼이 와 클릭이 사라진다
        if (e.target === inputRef.current) setIsFocused(true);
      }}
      onBlur={(e) => {
        // 바 안에서 포커스가 옮겨 갈 때(입력 → 전송)는 작성 중을 유지한다
        if (!e.currentTarget.contains(e.relatedTarget)) setIsFocused(false);
      }}
      className={cn(
        'fixed left-1/2 z-10 flex w-full max-w-[40rem] -translate-x-1/2 bg-white px-4',
        isWriting
          ? 'border-grey02 flex-col gap-3 border-y py-3'
          : 'items-center gap-2 pt-2.75 pb-3'
      )}
    >
      {/* 두 모양에서 같은 자리를 지켜야 입력창이 다시 그려지지 않아 포커스가 유지된다 */}
      <div className="min-w-0 flex-1">
        <CommentInput
          ref={inputRef}
          value={value}
          onChange={onChange}
          onSubmit={() => moveCaret(onSubmit())}
          error={error}
          profileImageSrc={userInfo?.userProfileImgUrl ?? null}
        />
      </div>

      {isWriting ? (
        <CTAButton
          label="코멘트 게시하고 다음리뷰 평가하기"
          onClick={() => moveCaret(onSubmitAndNext())}
          disabled={value.length < COMMENT_MIN_LENGTH || error !== null}
          isLoading={isPosting}
        />
      ) : (
        <CTAButton label="다음" size="medium" onClick={onNext} />
      )}
    </section>
  );
};
