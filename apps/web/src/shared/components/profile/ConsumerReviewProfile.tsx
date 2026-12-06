// Profile/소비자리뷰
// TODO: 피그마에 없음. 삭제 예정.
import { getConcernLabels, getSkinTypeLabels } from '@somesay/shared';

import { ProfileImage } from './ProfileImage';
interface ConsumerReviewProfileProps {
  nickname: string;
  userProfileImgUrl?: string | null;
  skinTypeIds?: number[];
  skinExpectationIds?: number[];
  userId: number;
}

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

  return (
    <div className="flex items-center gap-2.5">
      {/* 프로필 이미지 */}
      <ProfileImage
        src={userProfileImgUrl}
        size={32}
        seed={userId}
        className="self-center"
      />

      {/* 텍스트 */}
      <div className="flex flex-col gap-1">
        <span className="body2-sb text-black">{nickname}</span>
        <div className="flex items-center gap-1">
          {/* 피부타입 */}
          <span className="caption1-m text-primary-300">
            {skinTypeLabels.join(' · ')}
          </span>
          {/* 구분선 */}
          {skinTypeLabels.length && concernLabels.length ? (
            <div className="bg-grey03 mx-1 h-2 w-px" />
          ) : null}
          {/* 기대효과 */}
          <span className="caption1-m text-grey06">
            {concernLabels.join(' · ')}
          </span>
        </div>
      </div>
    </div>
  );
};
