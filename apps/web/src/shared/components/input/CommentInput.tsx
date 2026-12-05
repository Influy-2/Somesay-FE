// 컴포넌트 Input/CommentInput — Default(빈 알약) · Writing(작성 중 상자 + 전송), 오류는 Input/TextField Error 모양
import { useMemo, useRef, useState } from 'react';

import { Send24Icon } from '@/shared/icons';
import useAutoResizeTextArea from '@/shared/hooks/useAutoResizeTextarea';
import cn from '@/utils/cn';

import { ProfileImage } from '../profile/ProfileImage';
import { createCommentSchema } from './CommentInput.schema';

interface CommentInputProps {
  profileImageSrc?: string;
  minLength?: number;
  maxLength?: number;
  onSubmit?: (value: string) => void;
  placeholder?: string;
}

export const CommentInput = ({
  profileImageSrc,
  minLength = 20,
  maxLength = 200,
  onSubmit,
  placeholder = '이 리뷰에 대한 의견을 남겨주세요',
}: CommentInputProps) => {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  useAutoResizeTextArea(textareaRef, value);

  const schema = useMemo(() => createCommentSchema(minLength), [minLength]);

  // 피그마에 없는 동작: 빈 채로 포커스만 받아도 Writing(전송 버튼 표시)으로 넘긴다. 유지 여부 미정 (docs/design-sync)
  const isWriting = isFocused || value.length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length > maxLength) return;
    setError(null);
    setValue(e.target.value);
  };

  const handleSubmit = (e?: React.SubmitEvent<HTMLFormElement>) => {
    e?.preventDefault();
    const result = schema.safeParse(value);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? null);
      return;
    }
    setError(null);
    onSubmit?.(value);
    setValue('');
  };

  return (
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
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {/* 오류 테두리는 ring으로 그려 작성 중 상자의 높이가 흔들리지 않게 한다 */}
          <div
            className={cn(
              'bg-grey01 flex px-4',
              isWriting
                ? 'flex-col items-end gap-2 rounded-2xl py-3.5'
                : 'h-10 items-center gap-1 rounded-full',
              error && 'ring-error ring-1 ring-inset'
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
            />
            <span className="body2-m text-grey05 shrink-0">
              <span
                className={cn(
                  isWriting && 'text-grey07',
                  error && 'text-error'
                )}
              >
                {value.length}
              </span>
              /{maxLength}
            </span>
          </div>
          {error && (
            <p className="caption1-m text-error px-1" role="alert">
              {error}
            </p>
          )}
        </div>

        {isWriting && (
          <button
            type="submit"
            aria-label="댓글 전송"
            className="shrink-0 cursor-pointer pb-1"
          >
            <Send24Icon aria-hidden />
          </button>
        )}
      </form>
    </div>
  );
};
