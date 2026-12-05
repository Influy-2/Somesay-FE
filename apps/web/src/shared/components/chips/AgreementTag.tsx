// Chips/AgreementTag — 내 리뷰 평가 카드에서 내 댓글의 공감/반대를 표시하는 각진 태그

import { Agree12Icon, Disagree12Icon } from '@/shared/icons';

interface AgreementTagProps {
  type: 'agree' | 'disagree';
}

export const AgreementTag = ({ type }: AgreementTagProps) => {
  const isAgree = type === 'agree';
  const Icon = isAgree ? Agree12Icon : Disagree12Icon;

  return (
    <span className="border-grey02 bg-grey01 text-grey08 caption1-sb inline-flex items-center justify-center gap-1 rounded border px-2 py-1 whitespace-nowrap">
      <Icon aria-hidden="true" />
      {isAgree ? '공감해요' : '반대해요'}
    </span>
  );
};
