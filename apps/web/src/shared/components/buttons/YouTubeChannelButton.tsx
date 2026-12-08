// 컴포넌트 Buttons/YouTubeChannel — 유튜브 채널로 이동
import { ArrowRight12Icon, YouTube14Icon } from '@/shared/icons';
import cn from '@/utils/cn';

interface YouTubeChannelButtonProps {
  /** 채널 주소. 리뷰·랭킹 응답에는 아직 없어, 없으면 이동 없이 구독자 수만 보인다 */
  href?: string | undefined;
  /** 표시용으로 이미 줄인 값 (예: '30만') */
  subscriberCount: string;
}

const PILL_CLASS =
  'bg-grey01 border-grey02 caption1-sb text-grey06 inline-flex shrink-0 items-center gap-0.5 rounded-full border py-px';

export const YouTubeChannelButton = ({
  href,
  subscriberCount,
}: YouTubeChannelButtonProps) => {
  // 피그마에 없는 상태: 링크가 없으면 화살표를 빼고 누를 수 없게 그린다
  if (!href) {
    return (
      <span
        aria-label={`유튜브 구독자 ${subscriberCount}`}
        className={cn(PILL_CLASS, 'px-1.5')}
      >
        <YouTube14Icon aria-hidden="true" />
        {subscriberCount}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`유튜브 채널 보기, 구독자 ${subscriberCount}`}
      className={cn(PILL_CLASS, 'pr-0.5 pl-1.5')}
    >
      <YouTube14Icon aria-hidden="true" />
      {subscriberCount}
      <ArrowRight12Icon aria-hidden="true" />
    </a>
  );
};
