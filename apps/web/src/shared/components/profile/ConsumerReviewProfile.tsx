// 컴포넌트 Profile/소비자리뷰 — 코멘트 작성자 사진 + 닉네임 + 피부 타입 | 피부 고민
import { Fragment } from 'react';

import { getConcernLabels, getSkinTypeLabels } from '@somesay/shared';

import { ProfileImage } from './ProfileImage';
interface ConsumerReviewProfileProps {
  nickname: string;
  userProfileImgUrl?: string | null;
  skinTypeIds?: number[];
  skinExpectationIds?: number[];
  userId: number;
}

// 항목 사이를 글자 대신 2px 점으로 잇는다 (피그마)
const DottedLabels = ({ labels }: { labels: string[] }) => (
  <span className="flex items-center gap-0.5">
    {labels.map((label, index) => (
      <Fragment key={label}>
        {index > 0 && (
          <span
            aria-hidden="true"
            className="bg-grey05 size-0.5 rounded-full"
          />
        )}
        <span>{label}</span>
      </Fragment>
    ))}
  </span>
);

export const ConsumerReviewProfile = ({
  nickname,
  userProfileImgUrl,
  skinTypeIds = [],
  skinExpectationIds = [],
  userId,
}: ConsumerReviewProfileProps) => {
  // 이 자리는 사용자 본인의 피부 조건이라 기대효과명("속건조 완화")이 아닌 고민명("속건조")으로 적습니다.
  const skinTypeLabels = getSkinTypeLabels(skinTypeIds);
  const concernLabels = getConcernLabels(skinExpectationIds);
  const hasBoth = skinTypeLabels.length > 0 && concernLabels.length > 0;

  return (
    <div className="flex items-center gap-2.5">
      <ProfileImage
        src={userProfileImgUrl}
        size={32}
        seed={userId}
        className="self-center"
      />

      <div className="flex flex-col gap-0.5">
        <span className="body2-sb text-black">{nickname}</span>
        <p className="caption1.5-m text-grey05 flex items-center gap-1">
          {skinTypeLabels.length > 0 && (
            <DottedLabels labels={skinTypeLabels} />
          )}
          {hasBoth && (
            <span aria-hidden="true" className="bg-grey03 h-2 w-px" />
          )}
          {concernLabels.length > 0 && <DottedLabels labels={concernLabels} />}
        </p>
      </div>
    </div>
  );
};
