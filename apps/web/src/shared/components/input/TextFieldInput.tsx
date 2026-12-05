// 컴포넌트 Input/TextField — 입력 상자 안 오른쪽에 글자 수
import cn from '@/utils/cn';
import { InputFieldBase, type InputFieldBaseProps } from './InputFieldBase';

export interface TextFieldInputProps extends Omit<
  InputFieldBaseProps,
  'maxLength' | 'rightSlot'
> {
  maxLength: number;
  /** 최대 글자 수를 넘겨 입력하게 둔다. 막지 않고 길이 오류로 알려 줄 때 쓴다 */
  allowLengthOverflow?: boolean;
  /** 글자 수 오류일 때만 현재 글자 수를 빨갛게 한다 (피그마 Error·InvalidLength) */
  isCountError?: boolean;
}

export const TextFieldInput = ({
  value,
  maxLength,
  allowLengthOverflow = false,
  isCountError = false,
  ...props
}: TextFieldInputProps) => {
  return (
    <InputFieldBase
      value={value}
      {...(allowLengthOverflow ? {} : { maxLength })}
      rightSlot={
        <span className="body2-m text-grey05">
          <span className={cn(isCountError && 'text-error')}>
            {value.length}
          </span>
          /{maxLength}
        </span>
      }
      {...props}
    />
  );
};
