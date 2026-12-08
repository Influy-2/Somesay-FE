// 컴포넌트 Input/Onboarding/Nickname — 회원가입·내 계정 닉네임 변경에서 쓴다
import { NICKNAME_MAX_LENGTH } from '@/shared/schemas';
import { TextFieldInput, type TextFieldInputProps } from './TextFieldInput';

const NICKNAME_GUIDE_TEXT =
  '한글, 영어 소문자, 숫자로 구성된 닉네임을 입력해 주세요.';

export interface NicknameInputProps extends Omit<
  TextFieldInputProps,
  'maxLength'
> {
  maxLength?: number;
}

export const NicknameInput = ({
  value,
  maxLength = NICKNAME_MAX_LENGTH,
  helperText,
  placeholder = '닉네임을 입력해 주세요',
  ...props
}: NicknameInputProps) => {
  // 피그마 Default — 기본 안내는 빈 칸일 때만 보이고 입력을 시작하면 사라진다.
  // 넘겨받은 안내(피그마 Filled "사용 가능한 닉네임입니다.")는 값과 상관없이 보인다
  const message =
    helperText ?? (value.length === 0 ? NICKNAME_GUIDE_TEXT : undefined);

  return (
    <TextFieldInput
      value={value}
      maxLength={maxLength}
      placeholder={placeholder}
      {...(message ? { helperText: message } : {})}
      {...props}
    />
  );
};
