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
      {/* 피그마에서 아이콘만 글자(grey08)보다 연한 grey07이다. */}
      <Icon aria-hidden="true" className="text-grey07" />
      {isAgree ? '공감해요' : '반대해요'}
    </span>
  );
};
