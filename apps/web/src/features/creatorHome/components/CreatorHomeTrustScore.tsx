import cn from '@/utils/cn';
import { useState } from 'react';
import { Link } from 'react-router';
import { Help16Icon } from '@/shared/icons';
import { ArrowMain24Icon } from '@/shared/icons';
import { formatTrustScore } from '@/shared/components';
import type { CreatorDetailResponse } from '@somesay/shared';

type CreatorHomeTrustScoreProps = Pick<
  CreatorDetailResponse,
  | 'creatorTrustScore'
  | 'creatorRanking'
  | 'creatorReviewCount'
  | 'creatorHighApprovalReviewCount'
  | 'myAgreedReviewCount'
  | 'myDisagreedReviewCount'
> & {
  isLoggedIn?: boolean;
};

export const CreatorHomeTrustScore = ({
  creatorTrustScore,
  creatorRanking,
  creatorReviewCount,
  creatorHighApprovalReviewCount,
  myAgreedReviewCount,
  myDisagreedReviewCount,
  isLoggedIn = false,
}: CreatorHomeTrustScoreProps) => {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  // 순위 밖 크리에이터는 순위가 null 로 올 수 있습니다. `null <= 30` 은 true 라 값부터 확인합니다.
  const showTrustRank =
    creatorRanking != null && creatorRanking > 0 && creatorRanking <= 30;

  const progressPercent =
    creatorReviewCount === 0
      ? 0
      : Math.min(
          (creatorHighApprovalReviewCount / creatorReviewCount) * 100,
          100
        );

  return (
    <div className="grid grid-cols-2 grid-rows-[109px_91px_91px] gap-1">
      {/* 1행: 신뢰도 + 공감률 - col-span-2 */}
      <div className="bg-grey02 col-span-2 row-span-1 flex items-center justify-between px-5 py-5">
        <div data-feature="F-0108" className="flex flex-col gap-2">
          <div className="flex items-center gap-1">
            <span className="body2-m">신뢰도</span>
            {showTrustRank && (
              <span className="body2-sb">{creatorRanking}위</span>
            )}
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => setIsTooltipVisible((prev) => !prev)}
                aria-label="도움말"
                onBlur={() => setIsTooltipVisible(false)}
              >
                <Help16Icon className="text-grey05" />
              </button>
              {isTooltipVisible && (
                <div className="body2-m absolute top-6 -left-12 z-10 w-max bg-black px-2.5 py-2.25 text-white after:absolute after:bottom-full after:left-8 after:border-[6px] after:border-transparent after:border-b-[#222222] after:content-['']">
                  신뢰도 점수는 크리에이터의 리뷰에 대한
                  <br />
                  섬세 이용자들의 공감, 반대 등을 종합해서 만든 지표예요.
                </div>
              )}
            </div>
          </div>
          <div className="flex items-end gap-0.5">
            <span className="sr-only">
              {formatTrustScore(creatorTrustScore) ?? '정보 없음'}
            </span>
            {/* 숫자와 '점'의 크기가 달라 화면은 나눠 그리고, 읽기는 aria-label 로 합칩니다. */}
            <span
              className="font-pretendard text-[2rem] leading-[124%] font-normal text-[#17171B]"
              aria-hidden="true"
            >
              {/* 타입상 불필요해 보여도 운영 null 방어라 지우지 않습니다. (trustScore.utils 와 같은 반올림) */}
              {creatorTrustScore == null ? '-' : creatorTrustScore.toFixed(0)}
            </span>
            {creatorTrustScore != null && (
              <span className="body2-m text-grey08" aria-hidden="true">
                점
              </span>
            )}
          </div>
        </div>

        <div
          data-feature="F-0109"
          className="mb-1 flex w-56.75 flex-col gap-1 self-end"
        >
          {/* 텍스트 - 오른쪽 정렬 */}
          <div className="flex h-4.25 items-center justify-end gap-1">
            <span className="caption1-m">공감률 90% 이상 리뷰</span>
            <div className="caption1-m">
              <span className="text-black">
                {creatorHighApprovalReviewCount}
              </span>
              <span className="text-grey05">/{creatorReviewCount}개</span>
            </div>
          </div>

          {/* 바 그래프 */}
          <div className="bg-grey03 h-1.5 w-full overflow-hidden">
            <div
              className={cn('h-full bg-black transition-all')}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2행&3행 왼쪽: 전체 리뷰 - row-span-2 */}
      <div
        data-feature="F-0111"
        className="bg-grey02 col-span-1 row-span-2 flex flex-col items-start justify-end px-5 py-5"
      >
        <span className="body2-m">전체 리뷰</span>
        <span className="font-pretendard text-[2rem] leading-[124%] font-normal text-[#17171B]">
          {creatorReviewCount}
        </span>
      </div>

      {/* 2행&3행 오른쪽: 로그인 여부에 따라 분기 */}
      {isLoggedIn ? (
        <>
          {/* 2행 오른쪽: 내가 공감한 리뷰 */}
          <div
            data-feature="F-0111"
            className="bg-grey02 col-span-1 row-span-1 flex items-center justify-between px-5 py-4"
          >
            <div className="flex w-full flex-col gap-1">
              <span className="body2-m">내가 공감한 리뷰</span>
              <div className="flex items-center justify-between">
                <span className="headline2 font-normal!">
                  {myAgreedReviewCount}
                </span>
                <Link to="/">
                  <ArrowMain24Icon />
                </Link>
              </div>
            </div>
          </div>

          {/* 3행 오른쪽: 내가 반대한 리뷰 */}
          <div
            data-feature="F-0111"
            className="bg-grey02 col-span-1 row-span-1 flex items-center justify-between px-5 py-4"
          >
            <div className="flex w-full flex-col gap-1">
              <span className="body2-m">내가 반대한 리뷰</span>
              <div className="flex items-center justify-between">
                <span className="headline2 font-normal!">
                  {myDisagreedReviewCount}
                </span>
                <Link to="/">
                  <ArrowMain24Icon />
                </Link>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* 비로그인: 2행&3행 오른쪽 합쳐서 블라인드 */
        <div
          data-feature="F-0111"
          className="bg-grey02 relative col-span-1 row-span-2 flex flex-col justify-between px-5 py-5"
        >
          <Link to="/" className="self-end">
            <ArrowMain24Icon />
          </Link>
          <span className="body2-m text-grey05">
            로그인하면 내 활동이
            <br />
            신뢰도에 반영돼요
          </span>
        </div>
      )}
    </div>
  );
};
