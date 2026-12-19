// 컴포넌트 Profile/EvaluationCardProfile (evaluated=True · False) — 리뷰 평가 카드의 크리에이터
import { getAgeLabel } from '@somesay/shared';
import type { CreatorRankingResponse, AgeType } from '@somesay/shared';
import { Chip } from '../chips/Chip';
import { ProfileImage } from './ProfileImage';

// 리뷰 평가 카드(EvaluationReviewCard)도 같은 크리에이터 정보를 받습니다.
export type EvaluationCardCreator = Pick<
  CreatorRankingResponse,
  'creatorName' | 'creatorProfileImgUrl' | 'creatorAge' | 'creatorSkinTypes'
> & {
  isMyAge?: (age?: AgeType | null) => boolean;
  isMySkinTypeId?: (id: number) => boolean;
};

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

  const {
    creatorName,
    creatorProfileImgUrl,
    creatorAge,
    creatorSkinTypes,
    isMyAge = () => false,
    isMySkinTypeId = () => false,
  } = props;
  const ageLabel = getAgeLabel(creatorAge);
  const skinTypeLabel = creatorSkinTypes
    .map(({ skinTypeName }) => skinTypeName)
    .join(', ');

  return (
    // 평가 전 분기와 다른 요소라 새로 마운트되므로, 진입 시점(@starting-style)을 평가 전 모양에 맞춰 두고 거기서부터 전환한다
    // 공감·반대 버튼이 먼저 움직이도록 120ms 늦게 시작한다
    <div
      className="flex w-full items-center gap-3 transition-opacity delay-120 duration-500 ease-[ease] motion-reduce:transition-none starting:opacity-80"
      aria-label={[`크리에이터: ${creatorName}`, ageLabel, skinTypeLabel]
        .filter(Boolean)
        .join(', ')}
    >
      {/* 흐리고 크게 보이던 사진이 또렷해지며 제자리로 줄어든다. 흐린 가장자리가 원 밖으로 번지지 않게 바깥에서 자른다 */}
      <span className="size-12 shrink-0 overflow-hidden rounded-full">
        <ProfileImage
          src={creatorProfileImgUrl}
          size={48}
          seed={creatorName}
          alt={`${creatorName} 프로필`}
          className="transition-[filter,scale] delay-120 duration-500 ease-[ease] motion-reduce:transition-none starting:blur-[2px]"
        />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {/* 익명 이름 자리에서 살짝 올라오며 나타나고, 글자색은 평가 전 회색에서 검정으로 바뀐다 */}
        <span
          className="body1-sb starting:text-grey05 truncate text-black transition-[opacity,translate,color] delay-120 duration-320 ease-[ease] motion-reduce:transition-none starting:translate-y-0.5 starting:opacity-0"
          aria-hidden="true"
        >
          {creatorName}
        </span>

        {/* 칩 */}
        <div
          className="flex items-center gap-1 transition-[opacity,translate] delay-120 duration-320 ease-[ease] motion-reduce:transition-none starting:translate-y-0.5 starting:opacity-0"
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
  );
};
