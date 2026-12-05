// 컴포넌트 Buttons/YouTubeChannel — 유튜브 채널로 이동
import { ArrowRight12Icon, YouTube14Icon } from '@/shared/icons';

interface YouTubeChannelButtonProps {
  href: string;
  /** 표시용으로 이미 줄인 값 (예: '30만') */
  subscriberCount: string;
}

export const YouTubeChannelButton = ({
  href,
  subscriberCount,
}: YouTubeChannelButtonProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`유튜브 채널 보기, 구독자 ${subscriberCount}`}
      className="bg-grey01 border-grey02 caption1-sb text-grey06 inline-flex items-center gap-0.5 rounded-full border py-px pr-0.5 pl-1.5"
    >
      <YouTube14Icon aria-hidden="true" />
      {subscriberCount}
      <ArrowRight12Icon aria-hidden="true" />
    </a>
  );
};
