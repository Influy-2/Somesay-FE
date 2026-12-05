// InfoSection.tsx
// 피그마 컴포넌트 List — 제목 + 메뉴 행 묶음. 행 사이 구분선은 쓰는 쪽 목록의 divide-y가 그린다
import { ReactNode } from 'react';

type InfoSectionProps = {
  title: string;
  children: ReactNode;
};

export const InfoSection = ({ title, children }: InfoSectionProps) => {
  return (
    <section className="flex flex-col gap-6 py-8">
      <h2 className="body2-sb text-grey05">{title}</h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
};
