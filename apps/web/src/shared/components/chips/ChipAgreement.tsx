// Chips/ChipAgreement — 리뷰 댓글 작성자의 공감/반대를 표시하는 둥근 칩

import { Agree12Icon, Disagree12Icon } from '@/shared/icons';

interface ChipAgreementProps {
  type: 'agree' | 'disagree';
}

export const ChipAgreement = ({ type }: ChipAgreementProps) => {
  const isAgree = type === 'agree';
  const Icon = isAgree ? Agree12Icon : Disagree12Icon;

  return (
    <span className="border-grey02 bg-grey01 text-grey07 caption1-m inline-flex items-center justify-center gap-1 rounded-full border px-2.5 py-1.25 whitespace-nowrap">
      <Icon aria-hidden="true" />
      {isAgree ? '공감해요' : '반대해요'}
    </span>
  );
};
