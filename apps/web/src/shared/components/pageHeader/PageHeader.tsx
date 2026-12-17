import cn from '@/utils/cn';
import React from 'react';

// light = 흰 배경 위 기본 상단 / dark = 어두운 배경 위 상단 (피그마 PageHeader/PageHeader, 리뷰 평가)
export type PageHeaderTone = 'light' | 'dark';

interface PageHeaderProps {
  left?: React.ReactNode;
  title?: string;
  right?: React.ReactNode[];
  className?: string;
  tone?: PageHeaderTone;
}

export const PageHeader = ({
  left,
  title,
  right,
  className,
  tone = 'light',
}: PageHeaderProps) => {
  const isDark = tone === 'dark';

  return (
    <header
      className={cn(
        'z-header fixed top-0 flex w-screen max-w-110 min-w-[20rem] items-center justify-between px-4 py-2.5',
        isDark ? 'h-11 bg-transparent' : 'h-[3.375rem] bg-white',
        className
      )}
    >
      {left && <div className="flex shrink-0 items-center">{left}</div>}
      {title && (
        <h1
          className={cn(
            'body1-sb pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap',
            isDark ? 'text-grey04' : 'text-black'
          )}
        >
          {title}
        </h1>
      )}
      <div className="ml-auto flex items-center gap-3">
        {right?.map((icon, idx) => (
          <React.Fragment key={idx}>{icon}</React.Fragment>
        ))}
      </div>
    </header>
  );
};
