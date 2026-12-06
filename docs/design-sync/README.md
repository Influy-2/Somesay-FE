# 피그마 ↔ 공용 컴포넌트 대조표

공용 컴포넌트(`apps/web/src/shared/components/`)를 피그마 `컴포넌트` 섹션(SOMESAY 섬세, node `13070:56245`)과 비교한 현재 상태입니다 (2026-12-06 기준).

## 읽는 법

- 코드 폴더(= 피그마 대분류)별로 나눕니다. 코드 폴더가 없는 피그마 대분류는 맨 아래 [코드 폴더가 없는 피그마 대분류](#코드-폴더가-없는-피그마-대분류)에 모았습니다.
- **같은 이름** — 피그마 이름과 코드 이름이 같은 컴포넌트입니다. 대분류를 뒤에 붙인 이름도 같은 이름으로 봅니다 (`Profile/BrandLink` = `BrandLinkProfile`). 알파벳순으로 이름만 적습니다.
- **1. 코드에만 있음** — 피그마에 짝이 없는 공용 컴포넌트와 쓰는 화면
- **2. 피그마에만 있음** — 공용 코드에 없는 피그마 컴포넌트. feature에 따로 만들었는지, 피그마의 어느 화면에서 쓰는지 적습니다.
- **3. 특이사항** — 이름이 다른 짝, 피그마에 없는 상태·동작과 그 결정, 보류 건
- 피그마 사용 화면은 `❗️리디자인 (10월 말~)` 페이지의 화면 이름입니다. 다른 컴포넌트 안에만 들어 있으면 그 컴포넌트를 적습니다.
- 스켈레톤(`…Skeleton`)은 짝 컴포넌트의 로딩 모양이라 비교에서 뺐습니다. 피그마에는 스켈레톤이 없습니다.
- 비교하지 않은 것
  - 아이콘(`shared/icons/`)은 컴포넌트가 아니라 이 문서에서 다루지 않습니다.
  - 피그마 작업용 요소(`Doc/Description`, `Header/*`, `Cursor`, `StatusBar/iPhone`, `Keyboard/iOS`)

## bottomSheet

같은 이름: ActionListBottomSheet, CommentBottomSheet, SelectListBottomSheet

### 1. 코드에만 있음

| 컴포넌트             | 사용처                                                                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `BottomSheet`        | 바텀시트 골격. 공용 시트 3개와 feature 시트(홈 필터, 검색·서브카테고리 필터, 회원가입 완료, 상품 상세 원본 영상)가 모두 이걸로 그림 |
| `BottomSheetOverlay` | `BottomSheet` 안의 배경 덮개                                                                                                        |

### 2. 피그마에만 있음

| 피그마                      | 피그마 사용 화면                                | 코드                                                                  |
| --------------------------- | ----------------------------------------------- | --------------------------------------------------------------------- |
| `BottomSheet/OriginalVideo` | 상품 상세 (디자인 확정 페이지, 리디자인엔 없음) | feature `productDetail/OriginalVideoBottomSheet`. 한 화면이라 feature |

### 3. 특이사항

| 대상                          | 내용                                                                                                                                                                   |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BottomSheetHandle`           | 피그마 `DragHandle`과 짝 (이름 다름)                                                                                                                                   |
| `BottomSheet`                 | 크기 4종(`large` 600 · `medium` 516 · `small` 356 · `compact` 174), 끌어서 펼치기·닫기, ESC·배경 클릭 닫기, `header`·`footer` 슬롯 — 피그마에 없음. 유지 (사용자 결정) |
| `CommentBottomSheet`          | 위쪽 모서리 12px (피그마 16px). 공용 `BottomSheet`를 따라 유지. 16px이 의도면 알려 주세요                                                                              |
| `CommentBottomSheet`          | 피그마 하단 입력창(`CommentInput`)은 시트 안에서 코멘트를 쓰는 화면이 아직 없어 만들지 않음                                                                            |
| `ReviewEvaluationBottomSheet` | (feature) 평가 메뉴 "'반대해요'로 바꾸기"·"평가 삭제하기"를 `ActionListBottomSheet`로 그림. 피그마 ActionList에는 코멘트 수정·삭제만 있음. 보류                        |

## box

같은 이름: AgreeRatioBox, SkinTypeBox

### 1. 코드에만 있음

없음

### 2. 피그마에만 있음

| 피그마    | 피그마 사용 화면                                           | 코드                   |
| --------- | ---------------------------------------------------------- | ---------------------- |
| `Box/Tip` | `Review/CreatorReviewCard`(상품 상세 B안 리뷰 카드) 안에만 | 없음. 상세 B안 작업 때 |

### 3. 특이사항

| 대상                            | 내용                                                                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| `AgreeRatioBox` · `SkinTypeBox` | 높이 고정을 없애고 내용 높이로 바꿈. 나란한 두 박스는 부모 `items-stretch`로 맞춤 (사용자 결정) |

## buttons

같은 이름: CommentCountButton, CTAButton, FilterResetButton, FloatingButtonPlus, KeywordToggleButton, MoreButton, ReviewVoteButton, ReviewVoteStatusButton, VoteResultButton, YouTubeChannelButton

### 1. 코드에만 있음

| 컴포넌트                    | 사용처                                                                                                     |
| --------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `BlackHeartButton`          | 상품 상세 상단, 크리에이터 홈 프로필(`CreatorHomeProfile`). `HeartButton`과 역할이 겹침                    |
| `FloatingButtonScrollToTop` | 상품 상세 (하단 CTA 바)                                                                                    |
| `HeartButton`               | 상품 카드 6종 안의 찜 버튼 (홈·랭킹·검색·카테고리·브랜드·상품 상세 유사 상품)                              |
| `OnOffButton`               | 내 리뷰 평가 상품·크리에이터 탭, 상품 상세 리뷰 랭킹. 피그마 `Buttons/AgreeToggle`일 수 있음 (아래 2 참고) |
| `ShareButton`               | 상품 상세, 브랜드 홈                                                                                       |

### 2. 피그마에만 있음

| 피그마                     | 피그마 사용 화면                                     | 코드                                                                    |
| -------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------- |
| `Buttons/AgreeToggle`      | 상품 상세 B안 컴포넌트 정리, `Review/KeywordStat` 안 | 공용 없음. 모양이 `OnOffButton`과 같은지 확인 필요                      |
| `Buttons/Circle/Minus24`   | `Product/RemovableProductItem` 안에만                | 컴포넌트 없음. `RemovableProductItem`이 `CircleMinus24Icon`을 직접 그림 |
| `Buttons/Circle/X20`       | `Product/SelectedItem` 안에만                        | 컴포넌트 없음. `SelectedItem`이 `CircleX20Icon`을 직접 그림             |
| `Buttons/ProfileImageEdit` | 6. 마이페이지                                        | feature `myPage/AccountProfileImage` (내 계정). 한 화면이라 feature     |
| `Buttons/Radio`            | 6. 마이페이지, `Product/RadioProductItem` 안         | 공용 없음. 라디오가 쓰이는 화면을 만들 때 판단                          |
| `Buttons/ReviewerGroup`    | 상품 상세 B안 컴포넌트 정리                          | 없음. 상세 B안 작업 때                                                  |
| `Buttons/VideoJump2`       | 2. AI 추천 검색 (`Product/MatchCard` 안)             | 없음. AI 추천 검색 화면이 코드에 없음                                   |
| `Button/VideoPlay`         | 쓰는 곳 없음 (인스턴스 0)                            | 없음                                                                    |

### 3. 특이사항

| 대상                                                                    | 내용                                                                                                                                               |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `KeywordToggleButton`                                                   | 피그마 이름은 `KeywordToggle` (대분류 없음)                                                                                                        |
| `CommentCountButton` · `KeywordToggleButton` · `ReviewVoteStatusButton` | 화면 사용처 0. 리뷰 카드에 연결하기 전 (Review 단계)                                                                                               |
| `ReviewVoteButton`                                                      | 피그마는 투표 후 `ReviewVoteStatusButton`(N명 공감)으로 바뀜. 카드에 연결하기 전까지는 투표해도 모양이 그대로. `disabled`(다시 누르기 막기)는 미정 |
| `ReviewVoteStatusButton`                                                | 반대(`type="disagree"`) — 피그마에는 공감만 있어 공감 모양을 따름. 미정                                                                            |
| `CTAButton`                                                             | `isLoading`(스피너) 미정. Primary 비활성은 Secondary 비활성 모양(흰 바탕 + grey04) 사용 (사용자 결정)                                              |
| `MoreButton`                                                            | `disabled`(opacity 60%) — 랭킹 목록을 더 불러오는 중. 미정                                                                                         |
| `VoteResultButton`                                                      | 프로필 이미지를 누르면 크리에이터 이름 툴팁. 피그마에 없음. 미정                                                                                   |
| `YouTubeChannelButton`                                                  | 채널 주소가 없으면 화살표 없는 알약(누를 수 없음). 유지. 백엔드에 리뷰·랭킹 응답의 `creatorYoutubeLink` 추가 요청                                  |

## category

같은 이름: 없음

### 1. 코드에만 있음

없음

### 2. 피그마에만 있음

| 피그마               | 피그마 사용 화면 | 코드                                                      |
| -------------------- | ---------------- | --------------------------------------------------------- |
| `Accordion/Category` | 5. 카테고리      | feature `category/CategoryAccordion`. 한 화면이라 feature |

### 3. 특이사항

| 대상                      | 내용                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `HorizontalCategoriesTab` | 탭 하나가 피그마 `Chips/Category`. 코드는 탭 목록(가로 스크롤) 전체를 공용으로 둠. 10곳에서 씀 (사용자 결정) |
| `CategoryAccordion`       | (feature) 대분류 이미지가 없으면 `grey04` 원. 피그마에 없음. 유지                                            |

## chips

같은 이름: AgreementTag, Chip, ChipAgreement

### 1. 코드에만 있음

없음. 홈 `PastelChip`과 상품 상세 `CreatorReviewSummaryChip`은 feature 임시 칩이라 이 문서에서 다루지 않습니다 (둘 다 삭제 예정).

### 2. 피그마에만 있음

| 피그마                   | 피그마 사용 화면                                                                                 | 코드                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `Chips/FollowUpQuestion` | 2. AI 추천 검색                                                                                  | 없음. AI 추천 검색 화면이 코드에 없음                                          |
| `Chips/InquiryStatus`    | 6. 마이페이지 (1:1 문의), `Comment/내코멘트` 안                                                  | 없음. 1:1 문의 화면이 코드에 없음                                              |
| `Chips/KeywordChip`      | 2. AI 추천 검색, `Review/SearchResults`·`ReviewCard/EvaluationReviewCard`·`Product/MatchCard` 안 | 없음. 여러 카드에서 쓰여 만들면 공용. 코드 리뷰 카드에는 아직 키워드 칩이 없음 |
| `Chips/KeywordSelect`    | 쓰는 곳 없음 (인스턴스 0)                                                                        | 없음                                                                           |
| `Chips/MatchBadge`       | 2. AI 추천 검색 (`Product/MatchCard` 안)                                                         | 없음                                                                           |
| `Chips/TopPercentChip`   | 옛 프로필 컴포넌트(`Profile/기본형` 등) 안에만. 리디자인 화면에는 없음                           | 없음. 안 쓰는 컴포넌트로 보임                                                  |

### 3. 특이사항

| 대상            | 내용                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------- |
| `Chip`          | 색은 회색·`primary-100` 두 가지. 예전 `ChipLarge` 7색·`ChipBasic` 검정은 삭제 (사용자 결정) |
| `ChipAgreement` | 반대(`type="disagree"`, "반대해요")는 피그마에 없음. 유지 (사용자 결정)                     |

## comment

같은 이름: ReviewComment

1·2 없음. 3 없음.

## divider

같은 이름: Divider

### 1. 코드에만 있음

없음

### 2. 피그마에만 있음

| 피그마               | 피그마 사용 화면                          | 코드                              |
| -------------------- | ----------------------------------------- | --------------------------------- |
| `Divider` (Variant2) | `List` 안에만, 그마저 `grey03`으로 덮어씀 | 만들지 않음. 목록 선은 `divide-y` |
| `Divider/Content`    | 상품 상세 B안 컴포넌트 정리               | 없음. 상세 B안 작업 때            |

### 3. 특이사항

| 대상      | 내용                                                            |
| --------- | --------------------------------------------------------------- |
| `Divider` | 지금은 마이페이지에서만 쓰지만 디자인 시스템 원자라 shared에 둠 |

## error

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트      | 사용처                         |
| ------------- | ------------------------------ |
| `GlobalError` | 라우터 전역 오류 화면 (routes) |

## filter

같은 이름: DropdownFilter

### 1. 코드에만 있음

없음

### 2. 피그마에만 있음

| 피그마                 | 피그마 사용 화면 | 코드                                       |
| ---------------------- | ---------------- | ------------------------------------------ |
| `Filter/SelectedValue` | 9. 검색 화면     | 공용 없음. 검색 필터 개편안을 만들 때 판단 |

### 3. 특이사항

| 대상         | 내용                                     |
| ------------ | ---------------------------------------- |
| `FilterChip` | 피그마 `Filter/Default`와 짝 (이름 다름) |

## image

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트       | 사용처                                               |
| -------------- | ---------------------------------------------------- |
| `LoadingImage` | `ProductCardThumbnail` 안 (홈 공감 리뷰·베스트 리뷰) |

### 2. 피그마에만 있음

| 피그마                | 피그마 사용 화면            | 코드                                                        |
| --------------------- | --------------------------- | ----------------------------------------------------------- |
| `Image/ProductDetail` | 상품 상세 B안 컴포넌트 정리 | 없음. 상품 상세 `ProductHero`(feature)가 이미지를 직접 그림 |

## indicator

같은 이름: 없음

### 3. 특이사항

| 대상                | 내용                                                                            |
| ------------------- | ------------------------------------------------------------------------------- |
| `CarouselIndicator` | 피그마 `Indicator`와 짝 (이름 다름). 홈 베스트 리뷰, 마이페이지 추천 크리에이터 |

## input

같은 이름: CommentInput, NicknameInput, TextFieldInput

### 1. 코드에만 있음

| 컴포넌트         | 사용처                                                                         |
| ---------------- | ------------------------------------------------------------------------------ |
| `InputFieldBase` | 입력 상자 골격. `TextFieldInput`과 회원가입 이메일·인증번호 입력(feature)이 씀 |

### 2. 피그마에만 있음

| 피그마                              | 피그마 사용 화면                       | 코드                                                            |
| ----------------------------------- | -------------------------------------- | --------------------------------------------------------------- |
| `Input/AIPrompt`                    | 홈                                     | 없음. 홈 AI 입력이 코드에 없음                                  |
| `Input/ChatInput`                   | 2. AI 추천 검색 (`Bar/BottomInput` 안) | 없음. AI 추천 검색 화면이 코드에 없음                           |
| `Input/Onboarding/Email`            | 12. 회원가입                           | feature `onboarding/EmailInput`. 한 화면이라 feature            |
| `Input/Onboarding/VerificationCode` | 12. 회원가입                           | feature `onboarding/VerificationCodeInput`. 한 화면이라 feature |
| `Input/SelectField`                 | 6. 마이페이지 (1:1 문의)               | 없음. 1:1 문의 화면을 만들 때                                   |
| `Input/TextArea`                    | 6. 마이페이지 (1:1 문의)               | 없음. 위와 같음                                                 |

### 3. 특이사항

| 대상            | 내용                                                                                                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NicknameInput` | 피그마 이름은 `Input/Onboarding/Nickname`. 회원가입·내 계정 두 화면이라 공용                                                                                                                                                         |
| `NicknameInput` | `allowLengthOverflow` — 12자를 넘겨 입력하게 두고 길이 오류로 알림 (회원가입). 피그마 InvalidLength를 보여 주려고 유지                                                                                                               |
| `CommentInput`  | 피그마에 없는 동작, 모두 미정(기존 유지): 빈 채로 포커스만 받아도 작성 중 모양 · Enter 전송/Shift+Enter 줄바꿈 · 100px(약 4줄)까지 늘고 스크롤 · 200자 제한 · 다시 입력하면 오류 문구 사라짐 · 전송하면 비움 · 링크·금칙어 오류 문구 |

## layout

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트          | 사용처                                  |
| ----------------- | --------------------------------------- |
| `BottomTabLayout` | 하단 탭이 있는 화면의 레이아웃 (routes) |
| `GlobalLayout`    | 앱 전체 레이아웃 (routes)               |

## loading

같은 이름: Spinner

### 1. 코드에만 있음

| 컴포넌트       | 사용처                                       |
| -------------- | -------------------------------------------- |
| `Skeleton`     | 모든 스켈레톤의 원자. 피그마에 스켈레톤 없음 |
| `SkeletonText` | 위와 같음 (글자 줄 모양)                     |

## modal

같은 이름: Modal

### 3. 특이사항

| 대상    | 내용                                                                                           |
| ------- | ---------------------------------------------------------------------------------------------- |
| `Modal` | 버튼 `isLoading`·`disabled`, ESC·배경 클릭으로 닫기 — 피그마에 없음. 유지 (사용자 결정·권장안) |

## navigation

같은 이름: 없음

### 3. 특이사항

| 대상           | 내용                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------- |
| `BottomTabBar` | 피그마 `Bar/BottomNav`와 짝 (이름 다름). 피그마의 홈 전용 `style=Floating` 변형은 코드에 없음 |

## pageHeader

같은 이름: PageHeader

### 3. 특이사항

| 대상         | 내용                                                                                                                                                                                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PageHeader` | 피그마 `PageHeader/PageHeader`는 리뷰 평가 헤더(높이 44, 완료 버튼)뿐이고, 다른 화면 상단은 `Bar/TopBar`(Home·Search·HomeProfile·Title × 검정·흰색)임. 코드는 `PageHeader` 하나에 `left`·`title`·`right`를 넘겨 모든 상단을 그림. `Bar/TopBar` 대응 정리 필요 |

## product

같은 이름: RadioProductItem, RemovableProductItem, ReviewItem, SelectedItem

### 1. 코드에만 있음

| 컴포넌트                      | 사용처                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| `AvatarStack`                 | 상품 카드 6종 안의 크리에이터 아바타 묶음 (22px + 흰 테두리, 피그마 `ProfileImage`에 22 없음) |
| `HorizontalScrollProductCard` | 상품 상세 유사 상품 가로 스크롤. `Product/Default`와 폭·브랜드 글자가 다름                    |
| `RecommendedProductCard`      | 홈 추천 캐러셀의 이미지 위 오버레이 카드                                                      |

### 2. 피그마에만 있음

| 피그마                             | 피그마 사용 화면            | 코드                                                                                       |
| ---------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------ |
| `Product/MatchCard`                | 2. AI 추천 검색             | 없음. AI 추천 검색 화면이 코드에 없음                                                      |
| `Product/MyEvaluation/VerticalAll` | 6. 마이페이지 ("전체" 항목) | 없음. 지금은 목록 밖 텍스트 버튼 + 페이지 이동. 선택형 항목인지 기획 확인 후 (사용자 결정) |
| `Product/ReviewProductLink`        | 10. 상세페이지 내 리뷰 평가 | 없음. 리뷰 평가 페이지(아직 스텁)를 만들 때 (사용자 결정)                                  |

### 3. 특이사항

이름이 다른 짝

| 피그마                            | 코드                             |
| --------------------------------- | -------------------------------- |
| `Product/Default`                 | `BasicProductCard`               |
| `Product/MyEvaluation/Horizontal` | `EvaluatedProductItemHorizontal` |
| `Product/MyEvaluation/Vertical`   | `EvaluatedProductItemVertical`   |
| `Product/RankingHome`             | `HomeProductRankingCard`         |
| `Product/RankingList`             | `ProductRankingCard`             |
| `Product/SearchResults`           | `SearchResultProductCard`        |
| `Product/Thumbnail`               | `ProductCardThumbnail`           |

상태·동작

| 대상                                                     | 내용                                                                                                          |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 카드 공통 (`BasicProductCard` 등)                        | 상세 이동 링크 · 찜 토글 · "가격 정보 없음" · 별점/리뷰 수 없으면 숨김 · 이미지 지연 로딩. 유지 (사용자 결정) |
| `RemovableProductItem`                                   | 삭제 전 확인 모달. 유지 (사용자 결정)                                                                         |
| `RadioProductItem`                                       | 이미 추가됨 상태가 목록 마지막일 때 (피그마는 Middle만). 유지 (사용자 결정)                                   |
| `SearchResultProductCard`                                | 내 피부와 맞는 칩 강조 (`MOCK_USER_SKIN_PROFILE`). 연동 때 실제 값으로                                        |
| `HorizontalScrollProductCard` · `RecommendedProductCard` | 별점을 `StarScore` 없이 직접 그림 (검정 별 · 이미지 위 흰 별). 보류                                           |
| `Product/SearchResults` 요약 큰따옴표                    | 서버 값이 `<b>` 포함 HTML이라 형식 확인 후 결정                                                               |

## profile

같은 이름: CreatorHomeProfile, CreatorRankedProfile, CreatorRankingProfile, DefaultProfile, EvaluationCardProfile, ProfileImage

### 1. 코드에만 있음

| 컴포넌트                         | 사용처                                                                                            |
| -------------------------------- | ------------------------------------------------------------------------------------------------- |
| `ConsumerReviewProfile`          | 상품 상세 리뷰 코멘트 (`ReviewComment` 안)                                                        |
| `EvaluatedCreatorItemHorizontal` | 내 리뷰 평가 > 평가한 크리에이터 목록 페이지. 6.6.2가 현재(12/6) 기능 목록에 없어 피그마에도 없음 |
| `EvaluatedCreatorItemVertical`   | 내 리뷰 평가 크리에이터 탭. 위와 같음                                                             |
| `RecommendedCreatorProfile`      | 마이페이지 진입부의 추천 크리에이터 캐러셀                                                        |

### 2. 피그마에만 있음

| 피그마                 | 피그마 사용 화면 | 코드                                                                    |
| ---------------------- | ---------------- | ----------------------------------------------------------------------- |
| `Profile/Brand`        | 11. 브랜드       | feature `brandHome/BrandHomeHero` 안에서 직접 그림. 한 화면이라 feature |
| `Profile/BrandLink`    | 상품 상세        | feature `productDetail/BrandLinkProfile`. 한 화면이라 feature           |
| `Profile/SearchResult` | 9. 검색 화면     | 없음. 크리에이터 검색 화면이 코드에 없음                                |

### 3. 특이사항

| 대상                           | 내용                                                                                                                                                                                            |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ProfileImage`                 | 이미지 로드 실패 시 placeholder. `seed`(id, 없으면 닉네임)로 Placeholder1~3 중 하나를 고정해서 고름. 유지 (사용자 결정). 피그마 Placeholder의 26px은 넣지 않음                                  |
| `EvaluatedCreatorItemVertical` | 선택 시 검정 테두리(1.8px), 비선택 시 opacity 50%. 보류                                                                                                                                         |
| `CreatorRankingProfile`        | 홈에서 내 나이·피부 타입과 같은 칩 강조. 피그마 랭킹 화면에는 없음. 유지. 순위 칸 폭 23px → `w-6`(추정)                                                                                         |
| `DefaultProfile`               | 신뢰도 점수가 없으면 점수 문구 숨김, 순위는 10위 이내만. 유지                                                                                                                                   |
| `CreatorRankedProfile`         | 순위가 null이거나 30위 밖이면 숫자 숨김. 유지                                                                                                                                                   |
| `EvaluationCardProfile`        | 30위 밖이면 "신뢰도 N위" 숨김. 유지. 평가 전 사진 덮개가 불투명 검정 원이라 사진을 받지 않고 원만 그림. 피그마가 앞 칩 2개 배경을 `bg/brand-subtle`로 덮어쓰지만 규칙이 불분명해 기본 칩 (추정) |
| `CreatorHomeProfile`           | 찜을 누르면 숫자를 바로 ±1 (낙관적 갱신). 유지                                                                                                                                                  |

## progressBar

같은 이름: ProgressBar

### 3. 특이사항

| 대상                    | 내용                                                            |
| ----------------------- | --------------------------------------------------------------- |
| `ProgressBar`           | 값이 바뀌면 0.5초 동안 늘어남 (움직임 줄이기 설정이면 끔). 유지 |
| `OnboardingProgressBar` | (feature) 이전 단계 위치에서 시작해 현재 단계로 늘어남. 유지    |

## ratebar

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트  | 사용처                                                                                |
| --------- | ------------------------------------------------------------------------------------- |
| `RateBar` | 공감·반대 비율 막대. 상품 상세 리뷰 랭킹(`CreatorInfoReview`), `EvaluationReviewCard` |

## rating

같은 이름: StarScore (피그마 `Rating/StarScore`, 피그마에서는 Label 묶음 안)

### 1. 코드에만 있음

| 컴포넌트     | 사용처                                                       |
| ------------ | ------------------------------------------------------------ |
| `StarRating` | 별 5개 + 점수. 리뷰 카드 7종, 상품 상세 크리에이터 리뷰 요약 |

### 3. 특이사항

| 대상                                      | 내용                   |
| ----------------------------------------- | ---------------------- |
| `BrandHomeHero` · `CreatorHomeReviewCard` | 별점을 직접 그림. 보류 |

## review

아직 Review 단계를 하지 않아, 짝은 파일 주석과 화면을 보고 맞춘 것입니다.

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트            | 사용처                                            |
| ------------------- | ------------------------------------------------- |
| `OriginalVideo`     | 상품 상세 원본 영상 시트, `OriginalVideoCard` 안  |
| `OriginalVideoCard` | 상품 상세 리뷰 랭킹                               |
| `ReviewVoteCard`    | 홈 공감 리뷰 (예전 피그마 이름 "Review/공감반대") |

### 2. 피그마에만 있음

| 피그마                      | 피그마 사용 화면                             | 코드                             |
| --------------------------- | -------------------------------------------- | -------------------------------- |
| `Review/KeywordSelectGroup` | 10. 상세페이지 내 리뷰 평가                  | 없음. 리뷰 평가 페이지를 만들 때 |
| `Review/KeywordStat`        | 상품 상세 B안 컴포넌트 정리, 2. AI 추천 검색 | 없음. 두 화면이라 만들면 공용    |

### 3. 특이사항

이름이 다른 짝 (추정)

| 피그마                                     | 코드                                                                         |
| ------------------------------------------ | ---------------------------------------------------------------------------- |
| `Review/CreatorHome`                       | `CreatorHomeReviewCard`                                                      |
| `Review/CreatorRevealed` (홈·회원가입)     | `CreatorReviewCard` (홈 베스트 리뷰) · `CreatorReviewExpandedCard` (홈 추천) |
| `Review/CreatorReviewCard` (상품 상세 B안) | `CreatorInfoReview` (상품 상세 리뷰 랭킹)                                    |
| `Review/MyEvaluation`                      | `EvaluatedReviewCard`                                                        |
| `Review/Preview`                           | `ReviewPreviewCard`                                                          |
| `Review/SearchResults`                     | `SearchResultReviewCard`                                                     |

- 이름 충돌: 코드 `CreatorReviewCard`(홈)와 피그마 `Review/CreatorReviewCard`(상품 상세 B안)는 다른 카드입니다.

## reviewCard

같은 이름: EvaluationReviewCard

### 3. 특이사항

| 대상                   | 내용                                                      |
| ---------------------- | --------------------------------------------------------- |
| `EvaluationReviewCard` | 화면 사용처 0 (스토리만). 리뷰 평가 페이지를 만들 때 연결 |

## search

같은 이름: SearchBar

### 2. 피그마에만 있음

| 피그마                | 피그마 사용 화면 | 코드                             |
| --------------------- | ---------------- | -------------------------------- |
| `Search/ResultHeader` | 9. 검색 화면     | 없음. 검색 화면 리디자인 때 판단 |

### 3. 특이사항

| 대상        | 내용                                                                                |
| ----------- | ----------------------------------------------------------------------------------- |
| `SearchBar` | 포커스 시 검색창을 화면 안으로 스크롤 (모바일 키보드 가림 방지). 유지 (사용자 결정) |

## snackbar

같은 이름: Snackbar

### 1. 코드에만 있음

| 컴포넌트       | 사용처                          |
| -------------- | ------------------------------- |
| `SnackbarHost` | 앱 전역 스낵바 자리 (`App.tsx`) |

### 3. 특이사항

| 대상       | 내용                                                                         |
| ---------- | ---------------------------------------------------------------------------- |
| `Snackbar` | 3초 뒤 자동으로 사라짐 + 페이드아웃. 유지. `error` 변형은 삭제 (사용자 결정) |

## sort

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트  | 사용처                                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `SortBar` | 정렬 버튼 + `SelectListBottomSheet`. 검색(상품·리뷰), 서브카테고리, 다이소, 브랜드 홈, 크리에이터 홈, 내 리뷰 평가 탭 2곳, 제품 추가 |

### 3. 특이사항

| 대상                  | 내용                                                                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 정렬 라벨             | 서버 `sortType` 이름을 키로 한 `PRODUCT_SORT_LABELS`·`REVIEW_SORT_LABELS`(`packages/shared`)에서 화면별로 `pickOptions`로 고름     |
| `PRODUCT_SORT_LABELS` | 서버 `RECOMMEND`·`RELEVANCE`는 피그마에 선택지가 없어 라벨 없음                                                                    |
| 제품 추가 정렬        | 코드 인기순·최신순, 피그마 평점순·가격 낮은/높은 순. API(`/users/products/search`)가 `RATING_DESC` 등 다른 이름이라 백엔드 통일 후 |
| 크리에이터 홈 정렬    | 코드 인기순·최신순, 피그마 평점순·최신순·공감비율 높은 순·가나다순. 화면 연동 때                                                   |

## tab

같은 이름: 없음

### 1. 코드에만 있음

| 컴포넌트         | 사용처                                                                               |
| ---------------- | ------------------------------------------------------------------------------------ |
| `FilterGroupTab` | 홈·검색 필터 바텀시트 안의 그룹 탭 (왼쪽 정렬, 비선택 밑줄 없음). 유지 (사용자 결정) |
| `TabBar`         | `TabItem` 묶음. 검색, 랭킹, 내 리뷰 평가                                             |

### 3. 특이사항

| 대상      | 내용                                    |
| --------- | --------------------------------------- |
| `TabItem` | 피그마 `Tab/Underline`과 짝 (이름 다름) |

## tooltip

같은 이름: Tooltip

### 3. 특이사항

| 대상      | 내용                                                                                                        |
| --------- | ----------------------------------------------------------------------------------------------------------- |
| `Tooltip` | 꼬리 위치는 피그마 4방향만, 꼬리 끝은 가장자리에서 24px. `compact` 크기·자유 꼬리 위치는 삭제 (사용자 결정) |

## 코드 폴더가 없는 피그마 대분류

공용 코드에 대응 폴더가 없는 피그마 컴포넌트입니다.

| 피그마                         | 피그마 사용 화면                                                            | 코드                                                                                           |
| ------------------------------ | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `AIRecommend/ConditionSummary` | 2. AI 추천 검색                                                             | 없음. AI 추천 검색 화면이 코드에 없음                                                          |
| `Badge/RankNumber`             | 상품 상세 B안 컴포넌트 정리                                                 | 없음. 상세 B안 작업 때                                                                         |
| `Bar/BottomInput`              | 2. AI 추천 검색                                                             | 없음                                                                                           |
| `Bar/TopBar`                   | 홈·랭킹·카테고리·마이페이지·크리에이터 홈·검색·브랜드·회원가입·AI 추천 검색 | 전용 컴포넌트 없음. 화면마다 `PageHeader`로 조립 ([pageHeader](#pageheader) 참고)              |
| `Card/MyPageDashboard`         | 6. 마이페이지                                                               | feature `myPage/MyActivityStatistics`(마이페이지 상단 활동 박스)가 짝으로 보임. 모양 확인 필요 |
| `Card/PromptSuggestion`        | 홈                                                                          | 없음. 홈 AI 입력이 코드에 없음                                                                 |
| `Chat/UserBubble`              | 2. AI 추천 검색                                                             | 없음                                                                                           |
| `CreatorHome/ReviewFilter`     | 8. 크리에이터 홈, 6. 마이페이지                                             | 공용 없음. 두 화면이라 만들면 공용                                                             |
| `Graph/KeywordRatio`           | 상품 상세 B안 컴포넌트 정리, 2. AI 추천 검색                                | 없음. 두 화면이라 만들면 공용                                                                  |
| `Label/CoDeveloped`            | 상품 상세 B안 컴포넌트 정리                                                 | 없음                                                                                           |
| `Label/ProductNotice`          | 상품 상세 B안 컴포넌트 정리                                                 | 없음                                                                                           |
| `Label/ReviewSourceSummary`    | 상품 상세 B안 컴포넌트 정리                                                 | 없음                                                                                           |
| `Label/YouTubeReviewAnalysis`  | 12. 회원가입 (디자인 확정 페이지에서는 상품 상세에도)                       | 없음                                                                                           |
| `List` · `List/MenuItem`       | 6. 마이페이지                                                               | feature `myPage/InfoSection`·`InfoRow`. 한 화면이라 feature                                    |
