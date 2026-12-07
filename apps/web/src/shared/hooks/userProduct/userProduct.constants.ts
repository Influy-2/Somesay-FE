import type {
  UserProductRequest,
  UserProductStatusType,
} from '@somesay/shared';

// 화면은 'MISMATCHED', 서버는 'UNMATCHED' 를 써서 요청 직전에 바꿉니다.
// 서버 계약 값이라 저장·조회 훅이 이 한 곳을 같이 씁니다.
export const USER_PRODUCT_STATUS_TO_REQUEST: Record<
  UserProductStatusType,
  UserProductRequest['userProductStatus']
> = {
  MATCHED: 'MATCHED',
  MISMATCHED: 'UNMATCHED',
};
