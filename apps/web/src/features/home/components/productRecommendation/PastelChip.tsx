import cn from '@/utils/cn';
// TODO: 홈 작업시 삭제. 더이상 사용되지 않음.
// 임시 — 피그마 공용 Chip에 파스텔 색이 없어졌다. 홈 히어로를 리디자인할 때까지 이전 ChipLarge 모양을 여기서 유지한다.
// 행이 바뀌어도 색 순서가 이어지도록 누적 인덱스로 색을 고른다.
const PASTEL_BG_CLASSES = [
  'bg-primary-200',
  'bg-secondary-100',
  'bg-primary-100',
  'bg-secondary-200',
  'bg-grey02',
];

interface PastelChipProps {
  label: string;
  colorIndex: number;
}

export const PastelChip = ({ label, colorIndex }: PastelChipProps) => {
  return (
    <span
      className={cn(
        'body2-sb text-grey08 inline-flex items-center justify-center rounded-full px-2.5 py-1 whitespace-nowrap',
        PASTEL_BG_CLASSES[colorIndex % PASTEL_BG_CLASSES.length]
      )}
    >
      {label}
    </span>
  );
};
