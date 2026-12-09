'use client';

import { useEffect, useRef, useState } from 'react';

// 숫자가 화면에 들어오면 0에서 목표값까지 한 번 올라간다. 예: "12,000건", "99%"
// 단위(건, %)는 suffixClassName으로 숫자와 다른 스타일을 줄 수 있다.
export default function CountUp({
  value,
  duration = 1600,
  className,
  suffixClassName,
}: {
  value: string;
  duration?: number;
  className?: string;
  suffixClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = value.match(/^([\d,]+)(.*)$/);
  const suffix = parsed ? parsed[2] : '';
  const [display, setDisplay] = useState(parsed ? parsed[1] : value);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!el || !match) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = Number(match[1].replace(/,/g, ''));
    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(target * eased).toLocaleString('ko-KR'));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      setDisplay('0');
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix && <span className={suffixClassName}>{suffix}</span>}
    </span>
  );
}
