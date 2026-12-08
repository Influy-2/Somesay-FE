import cn from '@/utils/cn';
// TODO: 상품 상세 작업시 삭제
// 임시 — 피그마 공용 Chip에 흰색 배경이 없어졌다. 상품상세를 리디자인할 때까지 이전 ChipLarge 모양을 여기서 유지한다.
interface CreatorReviewSummaryChipProps {
  label: string;
  highlighted?: boolean;
}

export const CreatorReviewSummaryChip = ({
  label,
  highlighted = false,
}: CreatorReviewSummaryChipProps) => {
  return (
    <span
      className={cn(
        'body2-sb text-grey08 inline-flex items-center justify-center rounded-full px-2.5 py-1 whitespace-nowrap',
        highlighted ? 'bg-primary-100' : 'bg-white'
      )}
    >
      {label}
    </span>
  );
};
