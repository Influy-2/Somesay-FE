// 컴포넌트 Profile/Default (type=TrustScore) — 리뷰 카드의 크리에이터 기본 프로필
import {
  formatSubscriberCount,
  getAgeLabel,
  type BasicCreatorProfileType,
  type CreatorRankingResponse,
} from '@somesay/shared';
import { YouTubeChannelButton } from '../buttons/YouTubeChannelButton';
import { Chip } from '../chips/Chip';
import { ProfileImage } from './ProfileImage';
import { formatTrustScore } from './trustScore.utils';

// 응답마다 신뢰도·순위·채널 링크가 실리기도 하고 빠지기도 해서 선택값으로 받는다.
// 응답 객체를 그대로 펼쳐 넘길 수 있게 필드 이름은 서버 이름 그대로 둔다
export interface DefaultProfileProps extends BasicCreatorProfileType {
  // 리뷰 응답은 신뢰도·순위를 null로 보내기도 해 랭킹 응답보다 넓게 받는다
  creatorTrustScore?:
    | CreatorRankingResponse['creatorTrustScore']
    | null
    | undefined;
  creatorRanking?: CreatorRankingResponse['creatorRanking'] | null | undefined;
  creatorYoutubeLink?: CreatorRankingResponse['creatorYoutubeLink'] | undefined;
  highlightedLabels?: readonly string[] | undefined;
}

const TRUST_RANK_LIMIT = 10;

export const DefaultProfile = ({
  creatorId,
  creatorName,
  creatorProfileImgUrl,
  creatorSubscriberNum,
  creatorAge,
  creatorSkinTypes = [],
  creatorTrustScore,
  creatorRanking,
  creatorYoutubeLink,
  highlightedLabels = [],
}: DefaultProfileProps) => {
  const skinTypeLabel = creatorSkinTypes
    .map(({ skinTypeName }) => skinTypeName)
    .join(', ');
  const ageLabel = getAgeLabel(creatorAge);
  const subscriberLabel = formatSubscriberCount(creatorSubscriberNum);
  const highlightedLabelSet = new Set(highlightedLabels);
  const trustScoreText =
    creatorTrustScore == null ? null : formatTrustScore(creatorTrustScore);
  const showTrustRank =
    creatorRanking != null &&
    creatorRanking > 0 &&
    creatorRanking <= TRUST_RANK_LIMIT;
  const hasTrust = trustScoreText !== null || showTrustRank;

  return (
    <div
      className="flex w-full items-center gap-2.5"
      aria-label={[
        `크리에이터: ${creatorName}`,
        `유튜브 구독자 ${subscriberLabel}`,
        trustScoreText && `신뢰도 ${trustScoreText}`,
        showTrustRank && `신뢰도 ${creatorRanking}위`,
        ageLabel,
        skinTypeLabel,
      ]
        .filter(Boolean)
        .join(', ')}
    >
      <ProfileImage src={creatorProfileImgUrl} size={44} seed={creatorId} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* 이름 + 유튜브 채널 */}
        {/* 채널 링크는 Tab으로 가므로 낭독기에서도 읽히게 이름에만 aria-hidden을 건다 */}
        <div className="flex items-center gap-2">
          <span
            className="body1-sb min-w-0 truncate text-black"
            aria-hidden="true"
          >
            {creatorName}
          </span>
          <YouTubeChannelButton
            href={creatorYoutubeLink ?? undefined}
            subscriberCount={subscriberLabel}
          />
        </div>

        {/* 신뢰도 · 순위 + 나이·피부 타입 칩 */}
        <div
          className="flex w-full items-center justify-between gap-0.5"
          aria-hidden="true"
        >
          {hasTrust ? (
            <p className="caption1-m text-grey08 flex shrink-0 items-center gap-1">
              <span>
                신뢰도{' '}
                {trustScoreText && (
                  <strong className="caption1-b">{trustScoreText}</strong>
                )}
              </span>
              {showTrustRank && (
                <>
                  {trustScoreText && (
                    <span className="bg-grey05 size-0.5 rounded-full" />
                  )}
                  <span>{creatorRanking}위</span>
                </>
              )}
            </p>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1">
            <Chip
              label={ageLabel}
              highlighted={highlightedLabelSet.has(ageLabel)}
            />
            {creatorSkinTypes.map(({ skinTypeId, skinTypeName }) => (
              <Chip
                key={skinTypeId}
                label={skinTypeName}
                highlighted={highlightedLabelSet.has(skinTypeName)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
