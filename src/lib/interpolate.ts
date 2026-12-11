/**
 * 구간 매핑 함수(값을 구간 밖으로 넘기지 않는다). useTransform(motionValue, interpolate(...)) 로 쓴다.
 *
 * useTransform(value, [입력], [출력]) 배열 형태는 Motion 이 opacity 를 브라우저 ScrollTimeline 으로
 * 넘겨 가속하는데, sticky 안쪽 요소에서는 진행 구간을 다르게 계산해 값이 어긋났다(투명도가 1까지 오르지 않음).
 * 함수 형태는 JS 에서 계산해 그대로 적용되므로 스크롤 진행도와 정확히 맞는다.
 */
export const interpolate =
  (input: readonly number[], output: readonly number[]) =>
  (value: number): number => {
    if (value <= input[0]) return output[0];
    const last = input.length - 1;
    if (value >= input[last]) return output[last];
    for (let index = 1; index <= last; index += 1) {
      if (value <= input[index]) {
        const start = input[index - 1];
        const ratio = (value - start) / (input[index] - start);
        return output[index - 1] + (output[index] - output[index - 1]) * ratio;
      }
    }
    return output[last];
  };
