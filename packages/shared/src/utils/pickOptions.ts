/**
 * 라벨표에서 화면에 보일 항목만 골라 `{ value, label }` 목록으로 만든다.
 * 넘긴 순서가 곧 노출 순서다. 라벨표에 없는 값은 타입 에러다.
 */
export const pickOptions = <TKey extends string, TValue extends TKey>(
  labels: Readonly<Record<TKey, string>>,
  values: readonly TValue[]
): { value: TValue; label: string }[] =>
  values.map((value) => ({ value, label: labels[value] }));
