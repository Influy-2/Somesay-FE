// Profile/ProfileImage
import { useState } from 'react';

import {
  ProfileNoImage1,
  ProfileNoImage2,
  ProfileNoImage3,
} from '@/shared/icons';
import cn from '@/utils/cn';

export type ProfileImageSize =
  | 20
  | 24
  | 28
  | 32
  | 36
  | 40
  | 44
  | 48
  | 54
  | 56
  | 60;

const SIZE_CLASS: Record<ProfileImageSize, string> = {
  20: 'size-5',
  24: 'size-6',
  28: 'size-7',
  32: 'size-8',
  36: 'size-9',
  40: 'size-10',
  44: 'size-11',
  48: 'size-12',
  54: 'size-13.5',
  56: 'size-14',
  60: 'size-15',
};

const PLACEHOLDERS = [ProfileNoImage1, ProfileNoImage2, ProfileNoImage3];

// 같은 사람은 어느 화면에서든 같은 placeholder가 보이도록 seed로 고정합니다.
const getPlaceholderIndex = (seed?: number | string) => {
  if (seed === undefined) return 0;
  if (typeof seed === 'number') return Math.abs(seed) % PLACEHOLDERS.length;
  let sum = 0;
  for (const char of seed) sum += char.charCodeAt(0);
  return sum % PLACEHOLDERS.length;
};

interface ProfileImageProps {
  src?: string | null | undefined;
  size: ProfileImageSize;
  /** placeholder 선택 기준 (userId·creatorId·닉네임) */
  seed?: number | string | undefined;
  alt?: string;
  className?: string | undefined;
}

export const ProfileImage = ({
  src,
  size,
  seed,
  alt = '',
  className,
}: ProfileImageProps) => {
  // 실패한 src를 기억해 두면 src가 바뀔 때 effect 없이 다시 시도됩니다.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = !!src && src !== failedSrc;
  const Placeholder =
    PLACEHOLDERS[getPlaceholderIndex(seed)] ?? ProfileNoImage1;

  return (
    <span
      className={cn(
        'relative inline-block shrink-0 overflow-hidden rounded-full',
        SIZE_CLASS[size],
        className
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <Placeholder className="size-full" aria-hidden="true" />
      )}
    </span>
  );
};
