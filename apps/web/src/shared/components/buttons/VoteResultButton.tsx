// 컴포넌트 Buttons/VoteResult — ○○님 리뷰에 공감/반대했어요
import { useState } from 'react';

import { Agree18Icon, Disagree18Icon } from '@/shared/icons';
import cn from '@/utils/cn';

import { ProfileImage } from '../profile/ProfileImage';
import { Tooltip } from '../tooltip/Tooltip';

interface VoteResultButtonProps {
  type: 'agree' | 'disagree';
  creatorProfileImgUrl?: string;
  creatorName?: string;
}

export const VoteResultButton = ({
  type,
  creatorProfileImgUrl,
  creatorName,
}: VoteResultButtonProps) => {
  const isAgree = type === 'agree';
  const [showTooltip, setShowTooltip] = useState(false);

  const handleProfileClick = () => {
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 4000);
  };

  return (
    <div className="bg-grey01 flex flex-1 items-center justify-center gap-2 self-stretch rounded-full px-2.5 py-3">
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={handleProfileClick}
          aria-label={
            creatorName ? `${creatorName} 이름 보기` : '크리에이터 이름 보기'
          }
          className={cn(
            'size-5 shrink-0 overflow-hidden rounded-full',
            showTooltip &&
              'outline-grey01 outline outline-[1.2px] outline-offset-1'
          )}
        >
          <ProfileImage
            src={creatorProfileImgUrl}
            size={20}
            seed={creatorName}
          />
        </button>
        {creatorName && (
          <Tooltip
            label={creatorName}
            isVisible={showTooltip}
            arrow="topLeft"
            // 꼬리 끝(왼쪽에서 24px)이 프로필 중앙에 오도록 그만큼 당긴다
            className="top-7 left-1/2 -translate-x-6"
          />
        )}
      </div>
      <span className="body2-m flex items-center gap-1 text-black">
        님 리뷰에 {isAgree ? '공감했어요' : '반대했어요'}
        {isAgree ? (
          <Agree18Icon className="size-5" aria-hidden="true" />
        ) : (
          <Disagree18Icon className="size-5" aria-hidden="true" />
        )}
      </span>
    </div>
  );
};
