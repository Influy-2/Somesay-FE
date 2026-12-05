import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  getNextOnboardingPath,
  OnboardingLayout,
  useOnboardingStore,
} from '@/features/onboarding';
import { NicknameInput } from '@/shared/components';
import { nicknameSchema } from '@/shared/schemas';

export const NicknamePage = () => {
  const navigate = useNavigate();
  const savedNickname = useOnboardingStore((state) => state.nickname);
  const [nickname, setLocalNickname] = useState(savedNickname);
  const setNickname = useOnboardingStore((state) => state.setNickname);
  const markStepComplete = useOnboardingStore(
    (state) => state.markStepComplete
  );

  const nicknameResult = nicknameSchema.safeParse(nickname);
  const nicknameIssue =
    nickname.length > 0 && !nicknameResult.success
      ? nicknameResult.error.issues[0]
      : undefined;
  const errorMessage = nicknameIssue?.message;
  // 피그마 InvalidLength — 길이 오류일 때만 글자 수를 빨갛게 한다
  const isLengthError =
    nicknameIssue?.code === 'too_small' || nicknameIssue?.code === 'too_big';

  const handleNext = () => {
    const result = nicknameSchema.safeParse(nickname);
    if (!result.success) return;

    setNickname(result.data);
    markStepComplete('nickname');
    navigate(getNextOnboardingPath('nickname'));
  };

  return (
    <OnboardingLayout
      data-feature="F-0159"
      headerVariant="signup"
      progressStep="nickname"
      cta={{
        label: '다음',
        onClick: handleNext,
        disabled: !nicknameResult.success,
        showPrevious: false,
      }}
    >
      <div className="flex flex-col gap-10 pt-3.5">
        <h1 className="headline4">닉네임을 입력해 주세요</h1>

        <NicknameInput
          value={nickname}
          onChange={(event) => setLocalNickname(event.target.value)}
          {...(errorMessage ? { errorMessage } : {})}
          isCountError={isLengthError}
          helperText="한글, 영문, 숫자로 구성된 닉네임을 입력해 주세요."
          autoComplete="nickname"
          allowLengthOverflow
          autoFocus
        />
      </div>
    </OnboardingLayout>
  );
};
