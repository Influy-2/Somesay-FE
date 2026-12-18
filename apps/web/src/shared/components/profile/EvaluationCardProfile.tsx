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
  | 'creatorAge'
  | 'creatorSkinTypes'
> &
  Partial<Pick<CreatorRankingResponse, 'creatorYoutubeLink'>>;

// 평가 전에는 누구인지 새지 않도록 크리에이터 정보를 아예 받지 않는다
type EvaluationCardProfileProps =
  | { evaluated: false }
  | (EvaluationCardCreator & { evaluated: true });

export const EvaluationCardProfile = (props: EvaluationCardProfileProps) => {
  if (!props.evaluated) {
    return (
      // 피그마 12/15: 평가 전에는 '익명의 크리에이터'만 보인다 (연령·피부타입 칩 삭제)
      <div className="flex w-full items-center gap-3 opacity-80">
        <span
          className="size-12 shrink-0 rounded-full bg-black"
          aria-hidden="true"
        />
        <span className="body1-sb text-grey05">익명의 크리에이터</span>
      </div>
    );
  }

  // TODO: 10.1.2 평가 후 리디자인 (신뢰도 순위 삭제, 구독자 수만) 때 함께 정리한다
  const {
    creatorName,
    creatorProfileImgUrl,
    creatorSubscriberNum,
    creatorAge,
    creatorSkinTypes,
    creatorYoutubeLink,
  } = props;
  const ageLabel = getAgeLabel(creatorAge);
  const skinTypeLabel = creatorSkinTypes
    .map(({ skinTypeName }) => skinTypeName)
    .join(', ');

  return (
    // 평가 전 분기와 다른 요소라 새로 마운트되므로, 진입 시점(@starting-style)부터 페이드인한다
    <div
      className="flex w-full items-center gap-3 transition-opacity duration-500 ease-[ease] starting:opacity-0"
      aria-label={[`크리에이터: ${creatorName}`, ageLabel, skinTypeLabel]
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

        {/* 칩 */}
        <div className="flex items-center gap-1" aria-hidden="true">
          <Chip label={ageLabel} />
          {creatorSkinTypes.map(({ skinTypeId, skinTypeName }) => (
            <Chip key={skinTypeId} label={skinTypeName} />
          ))}
        </div>
      </div>
    </div>
  );
};
