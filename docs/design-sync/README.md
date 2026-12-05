# 피그마 공용 컴포넌트 동기화 — 대응이 없는 코드

공용 컴포넌트를 피그마 `컴포넌트` 섹션(SOMESAY 섬세, node `13070:56245`)에 맞추는 작업을 그룹 단위로 진행합니다.
이 문서에는 **코드에는 있는데 피그마(디자인)에는 없는 것**을 쌓아 둡니다. 두 종류입니다.

1. **짝이 없는 컴포넌트** — 피그마에서 대응을 찾지 못해 그 단계에서 건드리지 않은 코드
2. **피그마에 없는 상태·동작** — 대응 컴포넌트는 있지만 코드에만 있는 상태(active·disabled·loading 등)나 동작(툴팁 등).
   발견하면 작업자에게 **반드시 먼저 알리고** 유지/삭제 결정을 함께 적는다.

나중에 지울지, 피그마에 추가를 요청할지, 다른 컴포넌트로 합칠지 정할 때 봅니다.

- 사용처 수는 기록 시점에 해당 이름을 import하는 파일 수입니다 (barrel·스토리·자기 자신 제외).
- 단계가 끝날 때마다 아래에 섹션을 추가합니다.

## Icon 단계 (`shared/icons/`)

| 코드                               | 사용처 | 메모                                                                      |
| ---------------------------------- | ------ | ------------------------------------------------------------------------- |
| `ScrollTopIcon`                    | 1      | `FloatingButtonScrollToTop` 안에서만 사용. 피그마에 상단 이동 버튼이 없음 |
| `CheckOnIcon` · `CheckOffIcon`     | 2 · 1  | 피그마에는 Radio만 있고 체크박스가 없음                                   |
| `SomesayIcon` · `SomesaySmIcon`    | 3 · 1  | 로고. 아이콘 섹션 대상이 아님                                             |
| `QuoteOpenIcon` · `QuoteCloseIcon` | 1 · 1  | 따옴표 장식                                                               |
| `DotIcon` · `BulletDotIcon`        | 1 · 1  | 구분점 장식                                                               |
| `ProfileNoImage1` ~ `3`            | 각 1   | 피그마 `ProfileImage`(Placeholder1~3)에 해당. ProfileImage 단계에서 처리  |

## Button 단계 (`shared/components/buttons/`)

| 코드                        | 사용처 | 메모                                                                                   |
| --------------------------- | ------ | -------------------------------------------------------------------------------------- |
| `HeartButton`               | 6      | 상품 카드 찜 버튼. 피그마 Button 섹션에 없음 (아이콘 `Icon/Heart/24`만 있음)           |
| `BlackHeartButton`          | 2      | 상품 상세·크리에이터 홈의 찜 버튼. `HeartButton`과 역할이 겹침                         |
| `ShareButton`               | 2      | 공유 버튼. 피그마에는 아이콘 `Icon/Share/24`만 있음                                    |
| `OnOffButton`               | 3      | 스위치. Detail Page 섹션의 `Buttons/AgreeToggle`(Off/On)과 같은 것일 수 있어 확인 필요 |
| `FloatingButtonScrollToTop` | 1      | 상단으로 이동 플로팅 버튼. 피그마에는 `Buttons/Floating/Plus`만 있음                   |

### 피그마에 없는 상태·동작

| 컴포넌트                 | 상태·동작                                            | 결정                                                                                                                                                 |
| ------------------------ | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ReviewVoteButton`       | `isActive`(선택 시 검정) · 투표 후 비선택 흐림       | 삭제. 피그마는 투표 후 `ReviewVoteStatusButton`(N명 공감)으로 바뀌는 흐름. Review 단계에서 카드에 연결하기 전까지는 투표해도 버튼 모양이 바뀌지 않음 |
| `CTAButton`              | `isLoading`(스피너, 원래 색 유지)                    | 미정. 가이드 7(처리 중 재클릭 방지)로 넣은 상태                                                                                                      |
| `CTAButton`              | Primary 비활성                                       | 유지. Secondary 비활성 모양(흰 바탕 + grey04)을 쓰기로 결정                                                                                          |
| `MoreButton`             | `disabled`(opacity 60%)                              | 미정. 랭킹 목록 이어 불러오는 중에 사용                                                                                                              |
| `VoteResultButton`       | 프로필 이미지 클릭 시 크리에이터 이름 툴팁           | 미정. 피그마 `Buttons/VoteResult`에는 툴팁이 없음                                                                                                    |
| `ReviewVoteStatusButton` | 반대(`type="disagree"`, "N명 반대")                  | 미정. 피그마에는 공감만 있고 설명에 "반대 상태는 Disagree 스토리 참고"라고만 적혀 있어 공감 모양을 따라 만듦                                         |
| `ReviewVoteButton`       | `disabled`(투표 후 다시 누르기 막기, 모양 변화 없음) | 미정. active를 지우면서 동작만 남김                                                                                                                  |

## ProfileImage 단계 (`shared/components/profile/ProfileImage.tsx`)

아바타를 직접 그리던 15곳을 `ProfileImage`로 바꿨습니다. `ProfileNoImage`는 삭제했습니다. 아래는 이 단계에서 바꾸지 않은 아바타입니다.

| 코드                  | 사용처 | 메모                                                                                          |
| --------------------- | ------ | --------------------------------------------------------------------------------------------- |
| `AvatarStack`         | 6      | 22px + 흰 테두리로 겹친 아바타. 피그마 `ProfileImage` 크기에 22가 없음. Product 단계에서 처리 |
| `AccountProfileImage` | 1      | 80px 프로필 편집 이미지. 피그마 `Buttons/ProfileImageEdit` 단계에서 처리                      |

### 피그마에 없는 상태·동작

| 컴포넌트                       | 상태·동작                                                          | 결정                                                                     |
| ------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `ProfileImage`                 | 이미지 로드 실패 시 placeholder로 대체                             | 유지. 계획 단계에서 사용자가 선택                                        |
| `ProfileImage`                 | `seed`(id, 없으면 닉네임)로 Placeholder1~3 중 하나를 고정해서 고름 | 유지. 피그마에는 사용 규칙이 없어 기존 `userId % 3`을 옮김 (사용자 결정) |
| `ProfileImage`                 | 이미지 로딩 중 회색 배경(`bg-grey02`)                              | 삭제. 피그마 Image 타입에 배경이 없음                                    |
| `EvaluatedCreatorItemVertical` | 선택 시 검정 테두리(1.8px), 비선택 시 opacity 50%                  | 보류. `className`으로 넘겨 기존대로 유지 중. 다음 작업에서 결정          |

- 반대 방향 참고: 피그마 Placeholder에만 있는 26px은 코드에 넣지 않았다 (Image와 크기를 맞추려고 사용자가 결정).

## Chip 단계 (`shared/components/chips/`)

| 코드                       | 사용처 | 메모                                                                                                   |
| -------------------------- | ------ | ------------------------------------------------------------------------------------------------------ |
| `PastelChip`               | 1      | `features/home` 임시 칩. 홈 히어로 추천 조건의 파스텔 5색 순환. 피그마 `Chips/Chip`에 파스텔 색이 없음 |
| `CreatorReviewSummaryChip` | 1      | `features/productDetail` 임시 칩. 흰 배경 칩. 피그마 `Chips/Chip`에 흰색이 없음                        |

### 피그마에 없는 상태·동작

| 컴포넌트        | 상태·동작                               | 결정                                                                                       |
| --------------- | --------------------------------------- | ------------------------------------------------------------------------------------------ |
| `ChipBasic`     | `black` 변형(검정 배경)                 | 삭제. 사용처 0곳이라 `Chip` 통합 때 없앰                                                   |
| `ChipLarge`     | 색 7종(white·blue300·blue200·yellow 등) | 삭제. `Chip`은 회색·`primary-100` 두 색만. 쓰던 곳은 위 임시 칩 2개로 옮김                 |
| `ChipAgreement` | 반대(`type="disagree"`, "반대해요")     | 유지 (사용자 결정). 공감 모양에 `Disagree12Icon`(피그마 Icon/Disagree/12와 같은 모양)을 씀 |

## Filter·Category 단계 (`shared/components/filter/` · `category/`)

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트                  | 상태·동작                          | 결정                                                 |
| ------------------------- | ---------------------------------- | ---------------------------------------------------- |
| `HorizontalCategoriesTab` | 탭 목록 전체(가로 스크롤 컨테이너) | 유지 (사용자 결정). 사용처 10곳이라 공용 목록으로 둠 |

## BottomSheet 단계 (`shared/components/bottomSheet/`)

피그마에서 대응을 찾지 못한 시트(공용 `BottomSheet`를 쓰는 feature 시트)입니다.

| 코드                            | 사용처 | 메모                                                        |
| ------------------------------- | ------ | ----------------------------------------------------------- |
| `FilterBottomSheet`             | 1      | 홈 제품 추천 조건 선택. 피그마 BottomSheet에 필터 시트 없음 |
| `SearchFilterBottomSheet`       | 2      | 검색·서브카테고리 필터. 위와 같음                           |
| `OnboardingCompleteBottomSheet` | 1      | 온보딩 완료 안내                                            |

### 피그마에 없는 상태·동작

| 컴포넌트                      | 상태·동작                                                          | 결정                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `BottomSheet`                 | 크기 4종(`large` 600 · `medium` 516 · `small` 356 · `compact` 174) | 유지 (사용자 결정)                                                                                             |
| `BottomSheet`                 | 위로 끌어 펼치기(`large`·`medium`), 아래로 끌어 닫기               | 유지 (사용자 결정)                                                                                             |
| `BottomSheet`                 | ESC·배경 클릭으로 닫기, `header`·`footer` 고정 슬롯                | 유지 (사용자 결정)                                                                                             |
| `ReviewEvaluationBottomSheet` | 평가 메뉴("'반대해요'로 바꾸기"·"평가 삭제하기", 18px 아이콘)      | 보류. 다음 작업에서 결정. 피그마 `BottomSheet/ActionList`에는 코멘트 수정·삭제만 있음. 같은 목록 모양으로 맞춤 |

## Rating 단계 (`shared/components/rating/`)

피그마 `Rating/StarScore`(별 하나 + 점수)를 `StarScore`로 새로 만들었습니다. 별 5개로 그리는 `StarRating`은 따로 둡니다.
흰 배경에 파란 별인 상품 카드 4곳(`BasicProductCard` · `HomeProductRankingCard` · `SearchResultProductCard` · `ProductRankingCard`)을 `StarScore`로 바꿨습니다.

### 피그마에 없는 상태·동작

| 컴포넌트                      | 상태·동작                                  | 결정                                           |
| ----------------------------- | ------------------------------------------ | ---------------------------------------------- |
| `HorizontalScrollProductCard` | 별점의 검정 별                             | 보류. 직접 그린 채로 둠. Product 단계에서 결정 |
| `RecommendedProductCard`      | 이미지 위에 흰 별                          | 보류. 위와 같음                                |
| `ProductCardThumbnail`        | 썸네일 오버레이 위 별점                    | Product 단계에서 `StarScore`로 교체            |
| `BrandHomeHero`               | 어두운 배경 위 `caption1-b` 별점           | 보류. 위와 같음                                |
| `CreatorHomeReviewCard`       | 별 5개 + 점수 (`StarRating`과 모양이 다름) | 보류. 위와 같음                                |

## Box 단계 (`shared/components/box/`)

`features/home`의 `SummaryBox`(글자를 props로 받던 박스 하나)를 피그마 이름에 맞춰 `AgreeRatioBox` · `SkinTypeBox` 두 컴포넌트로 나누고 `shared/components/box/`로 옮겼습니다 (사용자 결정, 사용처 1곳).

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트                        | 상태·동작                      | 결정                                                                                             |
| ------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------ |
| `AgreeRatioBox` · `SkinTypeBox` | 높이 고정 `h-[5.375rem]`(86px) | 삭제 (사용자 결정). 내용 높이로 바꾸고, 나란히 놓인 두 박스는 부모 `items-stretch`로 높이를 맞춤 |

## Tab 단계 (`shared/components/tab/`)

| 코드             | 사용처 | 메모                                                                                                                  |
| ---------------- | ------ | --------------------------------------------------------------------------------------------------------------------- |
| `FilterGroupTab` | 2      | 필터 바텀시트 안의 그룹 탭(왼쪽 정렬·비선택 밑줄 없음). 피그마 Tab 섹션엔 `Tab/Underline`만 있음 → 유지 (사용자 결정) |

### 피그마에 없는 상태·동작

없음.

## Search 단계 (`shared/components/search/`)

피그마 `Search/SearchBar`(Default · Typing · Done · DoneLong)에 맞춰 `SearchBar`의 모양(모서리 8px · 높이 36px · 입력과 아이콘 간격 8px · 긴 검색어 말줄임)을 바꿨습니다. 상태 흐름은 이미 같았습니다.

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트    | 상태·동작                                               | 결정                                                        |
| ----------- | ------------------------------------------------------- | ----------------------------------------------------------- |
| `SearchBar` | 포커스 시 검색창을 화면 안으로 스크롤(`scrollIntoView`) | 유지 (사용자 결정). 모바일 키보드에 검색창이 가리지 않게 함 |

## Product 단계 (`shared/components/product/`)

`productCard/` · `thumbnail/`을 피그마 `Product` 그룹에 맞춰 `product/` 하나로 합쳤습니다 (사용자 결정). `ReviewProductLink`는 모양이 피그마 `Product/ReviewItem`이라 `ReviewItem`으로 이름을 바꿨습니다.
카드 이미지 라운드 · 순위 뱃지 위치 · 리스트 아이템 구분선(아이템이 직접 그림, 마지막 항목은 선 없음)을 맞추고 스켈레톤 5개도 같이 고쳤습니다.
카드 시안의 별점(semibold)은 옛 모양이라 Rating 단계의 `StarScore`(Bold)를 그대로 씁니다.

| 코드                          | 사용처 | 메모                                                                                     |
| ----------------------------- | ------ | ---------------------------------------------------------------------------------------- |
| `HorizontalScrollProductCard` | 1      | 유사 상품 가로 스크롤. 가장 가까운 건 `Product/Default`지만 폭·브랜드 글자가 다름 → 유지 |
| `RecommendedProductCard`      | 1      | 홈 추천 캐러셀의 이미지 위 오버레이 카드. Product 섹션에 짝 없음 → 유지                  |
| `AvatarStack`                 | 4      | 카드 안 크리에이터 아바타 묶음(하위 부품)                                                |

### 피그마에만 있는 것 (나중에)

| 피그마                                          | 메모                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| `Product/ReviewProductLink` (다크형, 36px 원형) | 리뷰 평가 페이지(아직 스텁)를 만들 때 새로 만듦 (사용자 결정)                        |
| `Product/MyEvaluation/VerticalAll` ("전체")     | 지금은 목록 밖 텍스트 버튼 + 페이지 이동. 선택형 항목인지 기획 확인 후 (사용자 결정) |
| `Product/SearchResults` 요약 큰따옴표           | 서버 값이 `<b>` 포함 HTML이라 형식 확인 후 결정                                      |

### 피그마에 없는 상태·동작

| 컴포넌트                              | 상태·동작                                                                                 | 결정                      |
| ------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------- |
| `RemovableProductItem`                | 삭제 전 확인 모달                                                                         | 유지 (사용자 결정)        |
| `ReviewItem` (구 `ReviewProductLink`) | `showArrow` prop (받기만 하고 효과 없음)                                                  | 삭제 (사용자 결정)        |
| `RadioProductItem`                    | 이미 추가됨 상태가 목록 마지막일 때 (피그마는 Middle만)                                   | 유지 (사용자 결정)        |
| 카드 공통 (`BasicProductCard` 등)     | 상세 이동 링크 · 찜 토글 · "가격 정보 없음" · 별점/리뷰수 없을 때 숨김 · 이미지 지연 로딩 | 유지 (사용자 결정)        |
| `SearchResultProductCard`             | 내 피부와 맞는 칩 강조 (`MOCK_USER_SKIN_PROFILE`)                                         | 유지. 연동 때 실제 값으로 |

## Snackbar 단계 (`shared/components/snackbar/`)

피그마 `Snackbar`(기본 · 이동유도 · 두 줄)에 맞춰 모서리 10px(`rounded-[0.625rem]`), 폭 358px 고정, 링크가 있으면 마지막 줄에 맞추도록 바꿨습니다.

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트   | 상태·동작                                  | 결정                                                     |
| ---------- | ------------------------------------------ | -------------------------------------------------------- |
| `Snackbar` | `error` 변형(빨간 바탕, `role="alert"`)    | 삭제 (사용자 결정). API 오류 등 7곳은 기본 모양으로 띄움 |
| `Snackbar` | 3초 뒤 자동으로 사라짐 + 페이드아웃        | 유지 (계획 권장안)                                       |
| `Snackbar` | `SnackbarHost`가 폭을 내용에 맞춤(`w-fit`) | 삭제. 피그마는 358px 고정                                |

## Modal 단계 (`shared/components/modal/`)

피그마 `Modal`에 맞춰 모서리 20px(`rounded-[1.25rem]`), 설명 글자색 grey07로 바꾸고, 버튼을 `CTAButton` Medium(Secondary·Primary 알약형)으로 바꿨습니다. 설명은 피그마 `showDescription`처럼 생략할 수 있습니다.

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트 | 상태·동작                | 결정                                                            |
| -------- | ------------------------ | --------------------------------------------------------------- |
| `Modal`  | 버튼 `isLoading`(스피너) | 유지 (사용자 결정)                                              |
| `Modal`  | 버튼 `disabled`          | 유지 (계획 권장안). 모양은 `CTAButton` 비활성(흰 바탕 + grey04) |
| `Modal`  | ESC·배경 클릭으로 닫기   | 유지 (계획 권장안)                                              |

## Tooltip 단계 (`shared/components/tooltip/`)

피그마 `Tooltip/Default`(TopLeft) · `Tooltip/WithClose`(BottomLeft · BottomRight · TopLeft · TopRight)에 맞춰 모서리 6px, 꼬리 검정(`#222222` → black), 닫기 아이콘 흰색으로 바꿨습니다.
꼬리 위치는 `arrow` 하나로 정하고, 꼬리 끝은 가장자리에서 24px로 고정했습니다. 쓰는 곳은 툴팁 상자를 옮겨 꼬리를 대상에 맞춥니다.
홈 크리에이터 랭킹 툴팁은 도움말 버튼에 붙이고, 한 줄이면 화면 폭을 넘어 두 줄로 나눴습니다.

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트  | 상태·동작                                                         | 결정                                                               |
| --------- | ----------------------------------------------------------------- | ------------------------------------------------------------------ |
| `Tooltip` | `compact` 크기(caption1-m, 홈 크리에이터 랭킹)                    | 삭제 (사용자 결정: 피그마에 맞춤)                                  |
| `Tooltip` | 꼬리 위치를 자유롭게(`arrowOffset`·`arrowClassName`, 가운데 꼬리) | 삭제 (사용자 결정). 피그마 4방향만. `VoteResultButton`은 TopLeft로 |
| `Tooltip` | 여러 줄 문구                                                      | 피그마에도 있음 (상품 상세·내 리뷰 평가 인스턴스가 두 줄)          |

## List·Divider 단계 (`features/myPage/components/` · `shared/components/divider/`)

피그마 `List`는 `InfoSection`·`InfoRow`입니다. 마이페이지·내 계정·제품 적합도 모두 마이페이지 feature 안이라 `features/myPage`에 둡니다 (한때 shared로 옮겼다가 되돌림). 이름은 그대로 두고 파일 첫 줄에 피그마 이름을 적었습니다.
`Divider`도 지금은 마이페이지에서만 쓰지만 도메인과 무관한 디자인 시스템 원자라 shared에 둡니다.
메뉴 라벨을 없는 클래스 `text-grey-black`에서 `text-black`으로, 화살표를 `ArrowMain20`(grey06)에서 피그마 `ArrowRight16`(black)으로 바꿨습니다.
피그마 `Divider/Big`은 `Divider`로 만들어 마이페이지의 굵은 구분선 두 개를 바꿨습니다.

| 코드 이름              | 위치                          | 사용처 수 | 메모                                                                                                                   |
| ---------------------- | ----------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------- |
| (없음)                 | 피그마 `Divider/Variant2`     | 0         | 1px `grey02` 선. 피그마에서도 `List` 안에서만 쓰이고 그마저 `grey03`으로 덮어써 있어 만들지 않음. 목록 선은 `divide-y` |
| `ProductFitSection` 행 | `features/myPage/components/` | 1         | 제품 적합도 행은 `List/MenuItem`과 모양이 달라 이번에 건드리지 않음 (`ArrowMain20` 유지)                               |

### 피그마에 없는 상태·동작

| 컴포넌트      | 상태·동작                                                           | 결정                                                                         |
| ------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `InfoRow`     | 이동할 곳(`to`·`onClick`)이 없으면 화살표를 숨김 (찜·고객센터 메뉴) | 유지. 미연결 메뉴가 눌리는 것처럼 보이지 않게. 화면이 연결되면 사라지는 상태 |
| `InfoSection` | `Show Divider` 속성 대신 쓰는 쪽 목록의 `divide-y`로 선을 그림      | 유지. 마지막 목록에 선이 없는 피그마 동작과 결과가 같음                      |

## ProgressBar 단계 (`shared/components/progressBar/`)

피그마 `ProgressBar`(value 0~100, 5 단위 21개)는 회원가입과 크리에이터 홈 대시보드 두 화면에서 쓰여 `ProgressBar`로 만들고 `value`(0~100) 하나로 그렸습니다.
트랙 `grey02` · 채움 `black` · 양끝 둥글게. 회원가입은 피그마 인스턴스가 높이를 4px로 덮어써 `h-1`을 넘기고, 크리에이터 홈은 기본 6px입니다.
회원가입 채움색 `grey08` → `black`, 크리에이터 홈 트랙 `grey03` → `grey02`로 바뀝니다.

| 코드 이름 | 위치                         | 사용처 수 | 메모                                                                  |
| --------- | ---------------------------- | --------- | --------------------------------------------------------------------- |
| `RateBar` | `shared/components/ratebar/` | 여럿      | 공감·반대 비율 막대. `ProgressBar`와 모양이 달라 Review 단계에서 판단 |

### 피그마에 없는 상태·동작

| 컴포넌트                | 상태·동작                                                      | 결정                                      |
| ----------------------- | -------------------------------------------------------------- | ----------------------------------------- |
| `ProgressBar`           | 값이 바뀌면 폭이 0.5초 동안 늘어남 (움직임 줄이기 설정이면 끔) | 유지. 기존 온보딩 동작을 공용으로 옮김    |
| `OnboardingProgressBar` | 이전 단계 위치에서 시작해 현재 단계로 늘어남                   | 유지. 기존 동작 (스토어의 이전 단계 기억) |

## CategoryAccordion 단계 (`features/category/components/`)

피그마 `Accordion/Category`는 카테고리 화면 한 곳에서만 쓰여 공용으로 올리지 않고 feature 안에서 고쳤습니다.
오른쪽 화살표 `ArrowMain24` → `ArrowRight16`(black), 구분선 `grey02` → `grey03`(border/default). 스켈레톤 구분선도 같이 바꿨습니다.

짝이 없는 컴포넌트 없음.

### 피그마에 없는 상태·동작

| 컴포넌트            | 상태·동작                                        | 결정                                                                               |
| ------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| `CategoryAccordion` | 열리면 제목이 굵어짐 (`subhead-b`)               | 삭제. 피그마 Default·Open 변형과 리디자인 화면 인스턴스 4개 모두 Subhead_sb로 같음 |
| `CategoryAccordion` | 대분류 이미지가 없으면 `grey04` 원으로 자리 채움 | 유지. 서버 응답에 이미지가 빠질 때의 대비                                          |

## Input Field 단계 (`shared/components/input/` · `features/onboarding/components/`)

`shared/components/inputField/` 폴더를 없애고 공용 입력을 `input/`으로 모았습니다. 기준은 화면 2곳 이상 사용입니다.

- 공용 — `InputFieldBase`(입력 상자 골격, 모서리 8px), `TextFieldInput`(피그마 `Input/TextField`, 상자 안 글자 수),
  `NicknameInput`(피그마 `Input/Onboarding/Nickname`, 회원가입·내 계정 두 화면. 이전 `CharacterCountInput`), `CommentInput`
- 온보딩 전용으로 내림 — `EmailInput`(`Input/Onboarding/Email`), `VerificationCodeInput`(`Input/Onboarding/VerificationCode`). 각각 한 화면에서만 써서 스토리도 지웠습니다
- 삭제 — 사용처가 없던 `InputField`, `TextArea`. 피그마 `Input/TextArea`·`Input/SelectField`는 쓰는 화면(1:1 문의 등)을 만들 때 다시 만듭니다

글자 수 오류(닉네임 InvalidLength, 코멘트 최소 글자)일 때만 현재 글자 수가 빨갛게 바뀝니다. 다른 오류(중복·문자 규칙)는 회색 그대로입니다.
이메일 추천 목록에 모서리 8px을 넣었습니다.
`CommentInput`은 프로필 28 → 36, 빈 상태는 알약(`h-10 rounded-full`) 안에 안내 문구와 글자 수를 한 줄로, 작성 중에는 모서리 16px 상자에 글 아래 글자 수(현재 `grey07`/전체 `grey05`)와 바깥 전송 버튼으로 바꿨습니다.
안내 문구 색 `grey06` → `grey05`, 오류는 `Input/TextField` Error처럼 빨간 테두리 + `caption1-m` 문구로 바꿨고, 최소 글자 문구를 피그마대로 "20자 이상 작성해 주세요."로 고쳤습니다.

| 코드 이름 | 위치                                        | 사용처 수 | 메모                                              |
| --------- | ------------------------------------------- | --------- | ------------------------------------------------- |
| (없음)    | 피그마 `Input/ChatInput` · `Input/AIPrompt` | 0         | 코드에 아직 화면이 없음. 해당 화면을 만들 때 판단 |

### 피그마에 없는 상태·동작

| 컴포넌트        | 상태·동작                                                                     | 결정                                          |
| --------------- | ----------------------------------------------------------------------------- | --------------------------------------------- |
| `CommentInput`  | 빈 채로 포커스만 받아도 작성 중 모양 + 전송 버튼 표시                         | 미정 (사용자 확인 필요). 기존 동작 유지       |
| `CommentInput`  | Enter는 전송, Shift+Enter는 줄바꿈 (한글 조합 중 Enter는 무시)                | 미정. 기존 동작 유지                          |
| `CommentInput`  | 글이 길어지면 상자가 늘어나다 100px(약 4줄)에서 멈추고 안에서 스크롤          | 미정. 피그마 Writing은 4줄까지만 보여 줌      |
| `CommentInput`  | 200자를 넘는 입력은 막음                                                      | 미정. 기존 동작 유지                          |
| `CommentInput`  | 다시 입력하면 오류 문구가 사라짐                                              | 미정. 기존 동작 유지                          |
| `CommentInput`  | 전송하면 입력창을 비움                                                        | 미정. 기존 동작 유지                          |
| `CommentInput`  | 링크 삽입·금칙어 오류 문구 (피그마에는 최소 글자 오류만 있음)                 | 미정. 검증 규칙이라 유지                      |
| `NicknameInput` | `allowLengthOverflow` — 12자를 넘겨 입력하게 두고 길이 오류로 알림 (회원가입) | 유지. 피그마 InvalidLength를 보여 주려면 필요 |

## Bottom Sheet 단계 (`shared/components/bottomSheet/` · `features/productDetail/`)

피그마 `BottomSheet/CommentBottomSheet`는 설명에 "범위: 공통"이 있고 상품 상세 리뷰 평가 화면과 리뷰 평가하기 화면 두 곳에서 쓰여 공용 `CommentBottomSheet`로 만들었습니다.
제목 "이 리뷰에 대한 코멘트 (N)"과 목록 자리만 두고, 상품 상세 `ReviewCommentSheet`는 조회·무한 스크롤만 맡고 이 시트를 씁니다. 피그마대로 높이를 `large`(600)로 바꿨습니다.
피그마 `BottomSheet/OriginalVideo`는 상품 상세에서만 쓰여 feature에 두고 이름만 `ReviewTimeLinkSheet` → `OriginalVideoBottomSheet`로 맞췄습니다. 모양은 이미 피그마와 같습니다.

| 코드 이름 | 위치                                                                         | 사용처 수 | 메모                                                                                                  |
| --------- | ---------------------------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------- |
| (없음)    | 피그마 `CommentBottomSheet` 하단 입력창(`CommentInput` + 위아래 `grey02` 선) | 0         | 시트 안에서 코멘트를 쓰는 화면이 코드에 아직 없어 만들지 않음. 생기면 `BottomSheet`의 `footer`로 붙임 |

### 피그마에 없는 상태·동작

| 컴포넌트             | 상태·동작                                               | 결정                                                              |
| -------------------- | ------------------------------------------------------- | ----------------------------------------------------------------- |
| `CommentBottomSheet` | 위쪽 모서리 12px (피그마는 16px, 다른 시트는 모두 12px) | 유지. 공용 `BottomSheet` 모서리를 따름. 16px이 의도면 알려 주세요 |
| `ReviewCommentSheet` | 아래로 스크롤하면 다음 코멘트를 이어서 불러옴           | 유지. 기존 동작                                                   |

## SelectList·ActionList·정렬 단계 (`shared/components/bottomSheet/` · `packages/shared/src/constants/`)

피그마 `BottomSheet/SelectList`·`BottomSheet/ActionList`는 시트까지 한 컴포넌트라 `SelectListBottomSheet`·`ActionListBottomSheet`로 이름을 바꾸고 `BottomSheet`를 안에서 그립니다.
높이는 피그마대로 고정했습니다 (SelectList 356 → `small`, ActionList 164 → `compact`).

정렬 라벨은 서버 `sortType` enum 이름을 키로 한 `PRODUCT_SORT_LABELS`(담은순·평점순·리뷰 많은 순·가격 낮은 순·가격 높은 순)와 `REVIEW_SORT_LABELS`(최신순·인기순·리뷰 평점 높은/낮은 순)에 모았습니다.
같은 `RATING`이 상품에서는 "평점순", 리뷰에서는 "리뷰 평점 높은 순"이라 대상별로 나눴습니다. 화면은 `pickOptions(라벨표, ['RATING', 'PRICE'])`로 쓸 항목과 순서만 고릅니다.

| 코드 이름              | 위치                           | 사용처 수 | 메모                                                                                                                                                                                        |
| ---------------------- | ------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AddProductPage` 정렬  | `pages/mypage/account/`        | 1         | 코드는 인기순·최신순, 피그마는 평점순·가격 낮은 순·가격 높은 순. 연결할 API(`/users/products/search`)는 `RATING_DESC`·`PRICE_ASC`·`PRICE_DESC`로 다른 API와 이름이 달라 백엔드 통일 후 정리 |
| `CreatorHomePage` 정렬 | `pages/creatorHome/`           | 1         | 코드는 인기순·최신순, 피그마는 평점순·최신순·공감비율 높은 순·가나다순. 화면 연동 때 판단                                                                                                   |
| 리뷰 평가 탭 필터      | `features/myReviewEvaluation/` | 2         | 전체·공감한 리뷰·반대한 리뷰는 정렬이 아니라 필터라 라벨표에 넣지 않음                                                                                                                      |

### 피그마에 없는 상태·동작

| 컴포넌트              | 상태·동작                                                 | 결정                                                   |
| --------------------- | --------------------------------------------------------- | ------------------------------------------------------ |
| `PRODUCT_SORT_LABELS` | 서버 `RECOMMEND`(상품 목록)·`RELEVANCE`(검색 기본값) 정렬 | 라벨 없음. 피그마에 선택지가 없어 화면에 노출하지 않음 |

## Profile 단계 (`shared/components/profile/` · `features/productDetail/`)

피그마 `컴포넌트 > Profile`(13070:56277)과 맞췄습니다. 같은 피그마 컴포넌트를 두 벌로 만든 랭킹 행(`CreatorRankingCard`·`CreatorRankingUpDownRow`)은 `CreatorRankingProfile` 하나로 합쳤습니다.
리뷰·랭킹 응답에 채널 주소가 없는 경우가 많아 `YouTubeChannelButton`의 `href`를 선택값으로 바꾸고, 주소가 없으면 화살표 없는 알약으로 그립니다.
공용 프로필 다섯 개에는 모두 `…Skeleton`과 스토리를 두었습니다.

| 피그마                                      | 코드 (이전 → 이후)                                                         | 위치                                    |
| ------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------- |
| `Profile/Default` (TrustScore)              | `BasicCreatorProfile` → `DefaultProfile`                                   | shared                                  |
| `Profile/CreatorRanked`                     | `CreatorRankingProfile` → `CreatorRankedProfile`                           | shared                                  |
| `Profile/CreatorRanking` (Up·Down·NoChange) | `CreatorRankingCard` + `CreatorRankingUpDownRow` → `CreatorRankingProfile` | shared (홈·랭킹)                        |
| `Profile/CreatorHome`                       | `CreatorHomeProfile`                                                       | shared                                  |
| `Profile/EvaluationCardProfile`             | `EvaluationCardProfile`                                                    | shared                                  |
| `Profile/BrandLink`                         | `BrandProfile` → `BrandLinkProfile`                                        | `features/productDetail` (상품 상세만)  |
| `Profile/Brand` (Dark)                      | `BrandHomeHero` 안에서 직접 그림. 브랜드명만 `headline4`로 맞춤            | `features/brandHome`                    |
| `Profile/SearchResult`                      | (없음)                                                                     | 크리에이터 검색 화면이 코드에 없어 보류 |

| 코드 이름                                                       | 위치                         | 사용처 수           | 메모                                                  |
| --------------------------------------------------------------- | ---------------------------- | ------------------- | ----------------------------------------------------- |
| `RecommendedCreatorProfile`                                     | `shared/components/profile/` | 1 (마이페이지)      | 피그마 Profile 섹션에 짝이 없음. 이번에 건드리지 않음 |
| `EvaluatedCreatorItemVertical`·`EvaluatedCreatorItemHorizontal` | `shared/components/profile/` | 2 (리뷰 평가 내역)  | 짝이 없음. 선택 테두리 보류 건 포함                   |
| `ConsumerReviewProfile`                                         | `shared/components/profile/` | 1 (`ReviewComment`) | 짝이 없음                                             |

### 추정한 값

| 컴포넌트                | 내용                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| `EvaluationCardProfile` | 피그마 인스턴스가 앞 칩 2개 배경을 `bg/brand-subtle`로 덮어쓰는데 강조 규칙이 불분명해 기본 칩으로 둠        |
| `EvaluationCardProfile` | 평가 전 사진 덮개는 불투명 검정(`#161616`) 원이라 사진을 받지 않고 `bg-black` 원만 그림 (블러는 보이지 않음) |
| `CreatorRankingProfile` | 순위 칸 폭 23px → `w-6`                                                                                      |

### 피그마에 없는 상태·동작

| 컴포넌트                | 상태·동작                                                              | 결정                                                                  |
| ----------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `YouTubeChannelButton`  | 채널 주소가 없으면 화살표 없는 알약 (누를 수 없음)                     | 유지. 백엔드에 리뷰·랭킹 응답의 `creatorYoutubeLink` 추가를 요청할 것 |
| `CreatorRankingProfile` | 홈에서 내 나이·피부 타입과 같은 칩을 강조 (`isMyAge`·`isMySkinTypeId`) | 유지. 피그마 랭킹 화면에는 강조가 없음                                |
| `DefaultProfile`        | 신뢰도 점수가 없으면 점수 문구를 숨기고, 순위는 10위 이내만 보임       | 유지                                                                  |
| `CreatorRankedProfile`  | 순위가 null이거나 30위 밖이면 숫자를 숨김                              | 유지                                                                  |
| `EvaluationCardProfile` | 순위가 30위 밖이면 "신뢰도 N위"를 숨김                                 | 유지                                                                  |
| `CreatorHomeProfile`    | 찜을 누르면 숫자를 바로 ±1 (낙관적 갱신)                               | 유지                                                                  |
