// 컴포넌트 Profile/EvaluationCardProfile (evaluated=True · False) — 리뷰 평가 카드의 크리에이터
import { formatSubscriberCount, getAgeLabel } from '@somesay/shared';
import type { CreatorRankingResponse } from '@somesay/shared';
import { YouTubeChannelButton } from '../buttons/YouTubeChannelButton';
import { Chip } from '../chips/Chip';
import { ProfileImage } from './ProfileImage';

// 리뷰 평가 카드(EvaluationReviewCard)도 같은 크리에이터 정보를 받습니다.
export type EvaluationCardCreator = Pick<
  CreatorRankingResponse,
  | 'creatorName'
  | 'creatorProfileImgUrl'
  | 'creatorSubscriberNum'
  | 'creatorRanking'
  | 'creatorAge'
  | 'creatorSkinTypes'
> &
  Partial<Pick<CreatorRankingResponse, 'creatorYoutubeLink'>>;

type EvaluationCardProfileProps = EvaluationCardCreator & {
  evaluated: boolean;
};

const RANK_LIMIT = 30;

export const EvaluationCardProfile = ({
  evaluated,
  creatorName,
  creatorProfileImgUrl,
  creatorSubscriberNum,
  creatorRanking,
  creatorAge,
  creatorSkinTypes,
  creatorYoutubeLink,
}: EvaluationCardProfileProps) => {
  const ageLabel = getAgeLabel(creatorAge);
  const skinTypeLabel = creatorSkinTypes
    .map(({ skinTypeName }) => skinTypeName)
    .join(', ');
  // 순위 밖 크리에이터는 순위가 null 입니다.
  const showRank =
    creatorRanking != null &&
    creatorRanking > 0 &&
    creatorRanking <= RANK_LIMIT;

  const chips = (
    <div className="flex items-center gap-1">
      <Chip label={ageLabel} />
      {creatorSkinTypes.map(({ skinTypeId, skinTypeName }) => (
        <Chip key={skinTypeId} label={skinTypeName} />
      ))}
    </div>
  );

  if (!evaluated) {
    return (
      <div
        className="flex w-full items-center gap-3 opacity-80"
        aria-label={['익명의 크리에이터', ageLabel, skinTypeLabel]
          .filter(Boolean)
          .join(', ')}
      >
        {/* 피그마는 실제 사진 위에 불투명 검정 원을 덮는다. 평가 전에 누구인지 새지 않도록 사진을 아예 받지 않는다 */}
        <span
          className="size-12 shrink-0 rounded-full bg-black"
          aria-hidden="true"
        />
        <div
          className="flex min-w-0 flex-1 flex-col gap-1.5"
          aria-hidden="true"
        >
          <span className="body1-sb text-grey05">익명의 크리에이터</span>
          {chips}
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex w-full items-center gap-3"
      aria-label={[
        `크리에이터: ${creatorName}`,
        showRank && `신뢰도 ${creatorRanking}위`,
        ageLabel,
        skinTypeLabel,
      ]
        .filter(Boolean)
        .join(', ')}
    >
      <ProfileImage
        src={creatorProfileImgUrl}
        size={48}
        seed={creatorName}
        alt={`${creatorName} 프로필`}
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {/* 이름 + 유튜브 채널 */}
        <div className="flex items-center gap-1.5">
          <span
            className="body1-sb min-w-0 truncate text-black"
            aria-hidden="true"
          >
            {creatorName}
          </span>
          <YouTubeChannelButton
            href={creatorYoutubeLink ?? undefined}
            subscriberCount={formatSubscriberCount(creatorSubscriberNum)}
          />
        </div>

        {/* 칩 + 신뢰도 순위 */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {chips}
          {showRank && (
            <span className="caption1-m text-grey08 whitespace-nowrap">
              신뢰도 {creatorRanking}위
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
