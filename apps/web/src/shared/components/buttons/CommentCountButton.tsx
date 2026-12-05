// 컴포넌트 Buttons/CommentCountButton — 누르면 코멘트 바텀시트
import { Comment20Icon } from '@/shared/icons';

interface CommentCountButtonProps {
  count: number;
  onClick: () => void;
}

export const CommentCountButton = ({
  count,
  onClick,
}: CommentCountButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`코멘트 ${count}개 보기`}
      className="border-grey03 body2-m text-grey06 flex h-12 items-center gap-2 rounded-full border-[1.5px] bg-white px-4 py-3"
    >
      <Comment20Icon aria-hidden="true" />
      {count.toLocaleString('ko-KR')}
    </button>
  );
};
