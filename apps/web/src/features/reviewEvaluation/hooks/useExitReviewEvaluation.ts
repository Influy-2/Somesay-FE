import { useLocation, useNavigate } from 'react-router';

import { PATH } from '@/routes/path';
import { isFromProductDetail } from '../utils/reviewEvaluationNavigation';

// 평가 화면을 나가 상품 상세(7)로 돌아갑니다.
export const useExitReviewEvaluation = (productId: number) => {
  const navigate = useNavigate();
  const location = useLocation();

  return () => {
    if (isFromProductDetail(location.state)) {
      navigate(-1);
      return;
    }
    navigate(`${PATH.PRODUCT.BASE}/${productId}`, { replace: true });
  };
};
