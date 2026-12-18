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
      <div
        className={cn(
          'flex w-full gap-2',
          isWriting ? 'items-start' : 'items-center'
        )}
      >
        <ProfileImage src={profileImageSrc} size={36} />

        <form
          className="flex min-w-0 flex-1 items-end gap-2"
          onSubmit={handleSubmit}
        >
          <div
            className={cn(
              'bg-grey01 flex min-w-0 flex-1 px-4',
              isWriting
                ? 'flex-col items-end gap-2 rounded-2xl py-3.5'
                : 'h-10 items-center gap-1 rounded-full'
            )}
          >
            <textarea
              ref={textareaRef}
              className="body2-m scrollbar-hide placeholder:text-grey05 h-fit max-h-25 w-full min-w-0 resize-none overflow-y-auto break-all text-black outline-none"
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
              className="shrink-0 cursor-pointer pb-1"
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
