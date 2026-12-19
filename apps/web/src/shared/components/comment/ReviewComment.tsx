// 컴포넌트 Comment/ReviewComment — 코멘트 한 개 (프로필 + 공감/반대 칩 + 내용 + 내 코멘트 더보기)
// 위아래 여백·구분선은 목록마다 달라 쓰는 쪽이 정한다

import { More24Icon } from '@/shared/icons';

import { ChipAgreement } from '../chips/ChipAgreement';
import { ConsumerReviewProfile } from '../profile/ConsumerReviewProfile';
export interface ReviewCommentProps {
  nickname: string;
  isAgree: boolean;
  content: string;
  profileImg?: string;
  skinTypeIds?: number[];
  skinExpectationIds?: number[];
  userId: number;
  /** 내 코멘트면 닉네임 대신 '내댓글'로 적는다 (피그마) */
  isMine?: boolean;
  /** 있으면 오른쪽에 더보기(수정·삭제) 버튼을 그린다 */
  onMoreClick?: () => void;
}

export const ReviewComment = ({
  nickname,
  isAgree,
  content,
  profileImg,
  skinTypeIds,
  skinExpectationIds,
  userId,
  isMine = false,
  onMoreClick,
}: ReviewCommentProps) => {
  return (
    <article className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <ConsumerReviewProfile
          nickname={isMine ? '내댓글' : nickname}
          userId={userId}
          {...(profileImg ? { userProfileImgUrl: profileImg } : {})}
          {...(skinTypeIds ? { skinTypeIds } : {})}
          {...(skinExpectationIds ? { skinExpectationIds } : {})}
        />
        {onMoreClick && (
          <button
            type="button"
            onClick={onMoreClick}
            aria-label="내 코멘트 더보기"
            aria-haspopup="dialog"
            className="shrink-0 cursor-pointer"
          >
            <More24Icon aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="flex flex-col items-start gap-2 pl-9">
        <ChipAgreement type={isAgree ? 'agree' : 'disagree'} />
        <p className="body2-m break-all text-black">{content}</p>
      </div>
    </article>
  );
};
