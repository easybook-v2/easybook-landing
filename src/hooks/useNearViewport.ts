import { useEffect, useRef, useState } from "react";

/**
 * 요소가 화면에 가까워지면(기본: 한 화면 반 앞) true 가 되고 계속 유지된다.
 * 무거운 섹션의 코드를 그때 불러오는 데 쓴다.
 */
export const useNearViewport = <T extends Element>(rootMargin = "150% 0px") => {
  const ref = useRef<T>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || isNear) return;
    if (!("IntersectionObserver" in window)) {
      setIsNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setIsNear(true);
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [isNear, rootMargin]);

  return { ref, isNear };
};
