// 컴포넌트 Input/Onboarding/Nickname — 회원가입·내 계정 닉네임 변경에서 쓴다
import { TextFieldInput, type TextFieldInputProps } from './TextFieldInput';

export interface NicknameInputProps extends Omit<
  TextFieldInputProps,
  'maxLength'
> {
  maxLength?: number;
}

export const NicknameInput = ({
  maxLength = 12,
  helperText = '한글, 영어, 숫자로 구성된 닉네임을 입력해 주세요.',
  placeholder = '닉네임을 입력해 주세요',
  ...props
}: NicknameInputProps) => {
  return (
    <TextFieldInput
      maxLength={maxLength}
      helperText={helperText}
      placeholder={placeholder}
      {...props}
    />
  );
};
