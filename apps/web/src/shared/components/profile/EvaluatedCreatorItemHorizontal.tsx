// Profile/내리뷰평가화면/가로형

import { Link } from 'react-router';

import { getAgeLabel, type AgeType } from '@somesay/shared';

import { PATH } from '@/routes/path';
import { ArrowRight16Icon } from '@/shared/icons';
import { ChipBasic } from '../chips/ChipBasic';
interface EvaluatedCreatorItemHorizontalProps {
  creatorId: number;
  creatorProfileImgUrl: string | null;
  name: string;
  age: AgeType | null;
  skinType: string;
  reviewCount: number;
}

export const EvaluatedCreatorItemHorizontal = ({
  creatorId,
  creatorProfileImgUrl,
  name,
  age,
  skinType,
  reviewCount,
}: EvaluatedCreatorItemHorizontalProps) => {
  return (
    <Link
      to={`${PATH.MY_PAGE.BASE}/${PATH.MY_PAGE.REVIEW_EVALUATION.BASE}`}
      state={{ selectedCreatorId: creatorId, activeTab: 'creators' }}
      className="flex items-center gap-3.5 px-4 py-3"
      aria-label={`${name} 크리에이터 리뷰 평가 보기`}
    >
      <div className="bg-grey02 size-15 shrink-0 overflow-hidden rounded-full">
        {creatorProfileImgUrl && (
          <img
            src={creatorProfileImgUrl}
            alt={name}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span className="body1-sb line-clamp-1">{name}</span>
        <div className="flex gap-1">
          <ChipBasic label={getAgeLabel(age)} />
          <ChipBasic label={skinType} />
        </div>
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <span className="body2-m text-grey08">{reviewCount}개</span>
        <ArrowRight16Icon className="text-grey06" />
      </div>
    </Link>
  );
};
