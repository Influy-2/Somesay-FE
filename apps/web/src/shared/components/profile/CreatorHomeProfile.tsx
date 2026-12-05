// 컴포넌트 Profile/CreatorHome — 크리에이터 홈 상단 프로필
import { useState } from 'react';
import { YouTubeChannelButton } from '../buttons/YouTubeChannelButton';
import { Chip } from '../chips/Chip';
import { ProfileImage } from './ProfileImage';
import {
  formatSubscriberCount,
  getAgeLabel,
  type CreatorDetailResponse,
} from '@somesay/shared';
import { BlackHeartButton } from '../buttons/BlackHeartButton';

type CreatorHomeProfileProps = Pick<
  CreatorDetailResponse,
  | 'creatorName'
  | 'creatorProfileImgUrl'
  | 'creatorSubscriberNum'
  | 'creatorAge'
  | 'creatorSkinTypes'
  | 'creatorYoutubeLink'
> & {
  // 찜 수·찜 여부는 UI 값입니다. (크리에이터 상세 응답에 해당 필드 없음)
  likeCount: number;
  isLiked?: boolean;
  onLikeClick?: () => void;
};

export const CreatorHomeProfile = ({
  creatorName,
  creatorProfileImgUrl,
  creatorSubscriberNum,
  creatorAge,
  creatorSkinTypes,
  likeCount: initialLikeCount,
  isLiked: initialLiked = false,
  onLikeClick,
  creatorYoutubeLink,
}: CreatorHomeProfileProps) => {
  const skinTypeLabels = creatorSkinTypes.map(
    ({ skinTypeName }) => skinTypeName
  );
  const skinTypeLabel = skinTypeLabels.join(', ');
  const ageLabel = getAgeLabel(creatorAge);
  const subscriberLabel = formatSubscriberCount(creatorSubscriberNum);
  const [liked, setLiked] = useState(initialLiked);
  const [currentLikeCount, setCurrentLikeCount] = useState(initialLikeCount);

  const handleToggle = () => {
    setLiked((prev) => !prev);
    setCurrentLikeCount((prev) => (liked ? prev - 1 : prev + 1)); // 숫자는 하트 상태에 따라 +1 하거나 -1
    onLikeClick?.();
  };

  return (
    <div
      className="flex w-full items-center gap-2"
      aria-label={`크리에이터: ${creatorName}, 유튜브 구독자 ${subscriberLabel}, ${ageLabel}, ${skinTypeLabel}`}
    >
      {/* 프로필 사진 */}
      <ProfileImage
        src={creatorProfileImgUrl}
        size={60}
        seed={creatorName}
        alt={`${creatorName} 프로필 사진`}
      />

      {/* 텍스트 정보 */}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
        {/* 이름 + 유튜브 채널 */}
        <div className="flex items-center gap-2">
          <span className="subhead-sb min-w-0 truncate" aria-hidden="true">
            {creatorName}
          </span>
          <YouTubeChannelButton
            href={creatorYoutubeLink ?? undefined}
            subscriberCount={subscriberLabel}
          />
        </div>

        {/* 피부/나이 칩 */}
        <div className="flex items-center gap-1" aria-hidden="true">
          <Chip label={ageLabel} />
          {skinTypeLabels.map((label) => (
            <Chip key={label} label={label} />
          ))}
        </div>
      </div>

      {/* 좋아요 버튼 */}
      <BlackHeartButton
        isLiked={liked}
        onLikeToggle={handleToggle}
        likeCount={currentLikeCount}
      />
    </div>
  );
};
