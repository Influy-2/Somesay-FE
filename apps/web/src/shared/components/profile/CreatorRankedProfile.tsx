// 컴포넌트 Profile/CreatorRanked — 순위 숫자 + 기본 프로필
import { DefaultProfile, type DefaultProfileProps } from './DefaultProfile';

export type CreatorRankedProfileProps = DefaultProfileProps;

const RANK_LIMIT = 30;

export const CreatorRankedProfile = ({
  creatorRanking,
  ...profile
}: CreatorRankedProfileProps) => {
  // 순위 밖 크리에이터는 순위가 null 입니다.
  // `null <= 30` 은 JS 에서 true 라 "null위"가 보이지 않도록 값부터 확인합니다.
  const showRanking =
    creatorRanking != null &&
    creatorRanking > 0 &&
    creatorRanking <= RANK_LIMIT;

  return (
    <div className="flex w-full items-center gap-2">
      {showRanking && (
        <span
          className="headline3 w-7 shrink-0 text-center"
          aria-label={`순위 ${creatorRanking}위`}
        >
          {creatorRanking}
        </span>
      )}
      {/* 순위를 왼쪽 숫자로 보이므로 프로필 안의 "N위" 문구는 넘기지 않는다 */}
      <DefaultProfile {...profile} />
    </div>
  );
};
