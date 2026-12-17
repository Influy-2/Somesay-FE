export const PATH = {
  ROOT: '/',
  HOME: {
    BASE: '/',
    PRODUCT_RECOMMENDATIONS: 'product-recommendations',
  },
  LOGIN: {
    BASE: '/login',
    KAKAO_CALLBACK: '/login/kakao/callback',
  },
  ONBOARDING: {
    BASE: '/onboarding',
    TERMS: 'terms',
    EMAIL: 'email',
    EMAIL_VERIFICATION: 'email-verification',
    NICKNAME: 'nickname',
    PROFILE: 'profile',
    SKIN_TYPES: 'skin-types',
    SKIN_CONCERNS: 'skin-concerns',
    MATCHED_PRODUCTS: 'matched-products',
    MATCHED_PRODUCTS_SEARCH: 'matched-products/search',
    MISMATCHED_PRODUCTS: 'mismatched-products',
    MISMATCHED_PRODUCTS_SEARCH: 'mismatched-products/search',
    COMPLETE: 'complete',
  },
  RANKING: {
    BASE: '/ranking',
  },
  REVIEWS: {
    BASE: '/reviews',
  },
  CATEGORIES: {
    BASE: '/categories',
    DETAIL: ':categoryId',
    DAISO: 'daiso',
  },
  MY_PAGE: {
    BASE: '/my-page',
    WISH: {
      BASE: 'wish',
      PRODUCTS: 'products',
      CREATORS: 'creators',
    },
    REVIEW_EVALUATION: {
      BASE: 'review-evaluation',
      PRODUCTS: {
        BASE: 'products',
        DETAIL: ':productId',
      },
      CREATORS: {
        BASE: 'creators',
        DETAIL: ':creatorId',
      },
    },
    ACCOUNT: {
      BASE: 'account',
      NICKNAME: 'nickname',
      GENDER: 'gender',
      AGE: 'age',
      SKIN_TYPE: 'skin-type',
      SKIN_CONCERN: 'skin-concern',
      PRODUCT_FIT: {
        BASE: 'product-fit',
        MATCHES: 'matches',
        MISMATCHES: 'mismatches',
        ADD_PRODUCTS: 'add-products',
        ADD_PRODUCTS_SEARCH: 'add-products/search',
      },
    },
  },
  CREATOR: {
    BASE: '/creators',
    HOME: ':creatorId',
  },
  BRAND: {
    BASE: '/brands',
    HOME: ':brandId',
  },
  PRODUCT: {
    BASE: '/products',
    DETAIL: ':productId',
  },
  SEARCH: {
    BASE: '/search',
  },
  REVIEW_EVALUATION: {
    BASE: '/review-evaluation',
    DETAIL: ':productId',
  },
};
