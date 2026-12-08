// 컴포넌트 Profile/BrandLink — 상품 상세에서만 써서 feature에 둔다
import { Link } from 'react-router';
import { ArrowMain24Icon } from '@/shared/icons';
import { PATH } from '@/routes/path';

interface BrandLinkProfileProps {
  brandName: string;
  brandLogoImgUrl: string | null;
  brandId: number;
}

export const BrandLinkProfile = ({
  brandName,
  brandId,
  brandLogoImgUrl,
}: BrandLinkProfileProps) => {
  return (
    <div className="border-grey02 flex items-center justify-between border-b px-4 py-5">
      <div className="flex items-center gap-1.5">
        {brandLogoImgUrl && (
          <img
            src={brandLogoImgUrl}
            alt=""
            aria-hidden="true"
            className="bg-grey03 h-6 w-6 rounded-full object-cover"
          />
        )}
        <span className="body1-m text-grey08">{brandName}</span>
      </div>
      <Link
        to={`${PATH.BRAND.BASE}/${brandId}`}
        aria-label={`${brandName} 브랜드 홈페이지로 이동`}
      >
        <ArrowMain24Icon aria-hidden="true" />
      </Link>
    </div>
  );
};
