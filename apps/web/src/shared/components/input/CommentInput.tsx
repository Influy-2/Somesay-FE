// 컴포넌트 Input/CommentInput — Default(빈 알약) · Writing(작성 중 상자 + 전송) + 아래 에러 문구
import { useId, useImperativeHandle, useRef, useState } from 'react';
import type { Ref } from 'react';

import { Send24Icon } from '@/shared/icons';
import useAutoResizeTextArea from '@/shared/hooks/useAutoResizeTextarea';
import { COMMENT_MAX_LENGTH } from '@/shared/schemas';
import cn from '@/utils/cn';

import { ProfileImage } from '../profile/ProfileImage';

interface CommentInputProps {
  /** 에러 뒤 커서를 옮기려고 쓰는 쪽이 textarea 에 접근한다 */
  ref?: Ref<HTMLTextAreaElement | null>;
  value: string;
  onChange: (value: string) => void;
  /** 전송 아이콘·Enter. 검사는 쓰는 쪽이 한다 */
  onSubmit: () => void;
  /** 쓰는 쪽이 검사해 넘긴 문구. 있으면 입력 아래에 보여 준다 */
  error?: string | null;
  /** 사진이 없으면(null) 기본 이미지 */
  profileImageSrc?: string | null;
  maxLength?: number;
  placeholder?: string;
}

export const CommentInput = ({
  ref,
  value,
  onChange,
  onSubmit,
  error = null,
  profileImageSrc,
  maxLength = COMMENT_MAX_LENGTH,
  placeholder = '이 리뷰에 대한 의견을 남겨주세요',
}: CommentInputProps) => {
  const errorId = useId();
  const [isFocused, setIsFocused] = useState(false);

  // 높이 자동 조절에도 같은 textarea 가 필요해 안쪽 ref 를 두고 바깥에 그대로 내준다
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  useImperativeHandle<HTMLTextAreaElement | null, HTMLTextAreaElement | null>(
    ref,
    () => textareaRef.current,
    []
  );
  useAutoResizeTextArea(textareaRef, value);

  // 피그마에 없는 동작: 빈 채로 포커스만 받아도 Writing(전송 버튼 표시)으로 넘긴다. 유지 여부 미정 (docs/design-sync)
  const isWriting = isFocused || value.length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length > maxLength) return;
    onChange(e.target.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="flex w-full flex-col gap-3">
      {/* 프로필은 한 줄일 때 입력 상자(40) 가운데, 여러 줄이면 위에 붙는다 */}
      <div className="flex w-full items-start gap-2">
        <ProfileImage src={profileImageSrc} size={36} className="mt-0.5" />

        <form
          className="flex min-w-0 flex-1 items-end gap-2"
          onSubmit={handleSubmit}
        >
          {/* 포커스만으로는 커지지 않고, 글 줄 수(1~5)만큼만 늘어난다. 글자 수는 마지막 줄 옆에 둔다
              둥글기 24 는 한 줄(40)에서는 알약, 여러 줄에서는 둥근 상자가 된다 */}
          <div className="bg-grey01 flex min-h-10 min-w-0 flex-1 items-end gap-1 rounded-3xl px-4 py-2.25">
            <textarea
              ref={textareaRef}
              // 5줄을 넘으면 스크롤. 줄 높이(lh) 기준이라 글자 크기 토큰이 바뀌어도 5줄이 유지된다
              // 비어 있을 때 placeholder 가 잘리면 한 줄 말줄임 — 줄바꿈되면 빈 입력창이 두 줄 높이가 된다
              // (크롬은 ::placeholder 와 textarea 양쪽에 걸어야 "…"이 그려진다)
              // 높이는 useAutoResizeTextArea 가 지금 높이 → 새 높이로 바꿔 transition 이 걸린다
              className="body2-m scrollbar-hide placeholder:text-grey05 max-h-[5lh] w-full min-w-0 resize-none overflow-y-auto break-all text-black transition-[height] duration-200 ease-out outline-none placeholder:truncate placeholder-shown:truncate motion-reduce:transition-none"
              placeholder={placeholder}
              rows={1}
              value={value}
              onKeyDown={(e) => {
                if (
                  e.key === 'Enter' &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();
                  e.currentTarget.form?.requestSubmit();
                }
              }}
              onChange={handleChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              aria-label="댓글 입력"
              aria-invalid={error !== null}
              aria-describedby={error ? errorId : undefined}
            />
            <span className="body2-m text-grey05 shrink-0">
              <span className={cn(isWriting && 'text-grey07')}>
                {value.length}
              </span>
              /{maxLength}
            </span>
          </div>

          {isWriting && (
            <button
              type="submit"
              aria-label="댓글 전송"
              // 누르는 순간 입력이 blur 되면 키보드가 내려가며 입력창이 움직여 탭이 빗나간다
              onPointerDown={(e) => e.preventDefault()}
              // 한 줄(40) 입력 상자의 가운데에 맞춘다
              className="shrink-0 cursor-pointer pb-2"
            >
              <Send24Icon aria-hidden />
            </button>
          )}
        </form>
      </div>

      {/* 피그마 에러 상태는 입력 상자에 표시 없이, 프로필 왼쪽 끝부터 문구만 보인다 */}
      {error && (
        <p id={errorId} className="caption1-m text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
