// 컴포넌트 Profile/CreatorRanking (Up · Down · NoChange) — 크리에이터 랭킹 한 행
import { Link } from 'react-router';

import {
  formatSubscriberCount,
  getAgeLabel,
  type AgeType,
  type CreatorRankingUpDownType,
} from '@somesay/shared';

import { PATH } from '@/routes/path';
import { Arrow12Icon, RankNoChange12Icon } from '@/shared/icons';
import cn from '@/utils/cn';
import { YouTubeChannelButton } from '../buttons/YouTubeChannelButton';
import { Chip } from '../chips/Chip';
import { ProfileImage } from './ProfileImage';
import { getTrustScoreLabel, getTrustScoreText } from './trustScore.utils';

type CreatorRankingProfileProps = CreatorRankingUpDownType & {
  // 피그마에 없는 상태: 홈은 내 나이·피부 타입과 같은 칩을 강조한다. 기본은 강조 없음
  isMyAge?: (age?: AgeType | null) => boolean;
  isMySkinTypeId?: (id: number) => boolean;
};

const RANK_CHANGE_LABEL = {
  up: (change: number) => `${change}단계 상승`,
  down: (change: number) => `${change}단계 하락`,
  same: () => '순위 변동 없음',
} as const;

export const CreatorRankingProfile = ({
  creatorId,
  creatorRanking,
  rankChange,
  rankChangeDiff,
  creatorProfileImgUrl,
  creatorName,
  creatorSubscriberNum,
  creatorYoutubeLink,
  creatorAge,
  creatorSkinTypes,
  creatorTrustScore,
  isMyAge = () => false,
  isMySkinTypeId = () => false,
}: CreatorRankingProfileProps) => {
  const subscriberLabel = formatSubscriberCount(creatorSubscriberNum);
  const ageLabel = getAgeLabel(creatorAge);
  const skinTypeLabel =
    creatorSkinTypes.map(({ skinTypeName }) => skinTypeName).join(', ') ||
    '피부 타입 정보 없음';

  return (
    // 행 전체를 <a>로 감싸면 안의 유튜브 링크와 <a>가 겹쳐 덮개 링크로 잇는다
    <div className="relative flex w-full items-center justify-between gap-3">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {/* 순위 + 변동 */}
        <div
          className="flex w-6 shrink-0 flex-col items-center gap-0.5"
          aria-hidden="true"
        >
          <span className="subhead-sb text-black">{creatorRanking}</span>
          <span
            className={cn(
              'caption1-m flex items-center gap-0.5',
              rankChangeDiff === 'up' ? 'text-primary-400' : 'text-grey08'
            )}
          >
            {rankChangeDiff === 'same' ? (
              <RankNoChange12Icon className="size-3" />
            ) : (
              <>
                <Arrow12Icon
                  className={cn(
                    'size-3',
                    rankChangeDiff === 'up' && 'rotate-180'
                  )}
                />
                {rankChange}
              </>
            )}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-4">
          <span aria-hidden="true" className="shrink-0">
            <ProfileImage
              src={creatorProfileImgUrl}
              size={54}
              seed={creatorId}
            />
          </span>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="body1-sb min-w-0 truncate text-black"
                aria-hidden="true"
              >
                {creatorName}
              </span>
              {/* 링크가 있을 때만 덮개 링크 위로 올려 따로 누를 수 있게 한다 */}
              <span
                className={cn('shrink-0', creatorYoutubeLink && 'relative z-1')}
              >
                <YouTubeChannelButton
                  href={creatorYoutubeLink ?? undefined}
                  subscriberCount={subscriberLabel}
                />
              </span>
            </div>

            <div
              className="flex min-w-0 items-center gap-1 overflow-hidden"
              aria-hidden="true"
            >
              <Chip label={ageLabel} highlighted={isMyAge(creatorAge)} />
              {creatorSkinTypes.map(({ skinTypeId, skinTypeName }) => (
                <Chip
                  key={skinTypeId}
                  label={skinTypeName}
                  highlighted={isMySkinTypeId(skinTypeId)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <span
        className="body1-sb text-grey08 shrink-0 whitespace-nowrap"
        aria-hidden="true"
      >
        {getTrustScoreText(creatorTrustScore)}
      </span>

      <Link
        to={`${PATH.CREATOR.BASE}/${creatorId}`}
        className="absolute inset-0"
        aria-label={`${creatorRanking}위 ${creatorName} 크리에이터 홈으로 이동, 구독자 ${subscriberLabel}, ${ageLabel}, ${skinTypeLabel}, ${getTrustScoreLabel(creatorTrustScore)}, ${RANK_CHANGE_LABEL[rankChangeDiff](rankChange)}`}
      />
    </div>
  );
};
