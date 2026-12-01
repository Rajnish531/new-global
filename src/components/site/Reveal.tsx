"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

type RevealState = "idle" | "hidden" | "visible";

function useRevealState<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      setState("visible");
      return;
    }

    const rect = node.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight && rect.bottom > 0;

    if (inViewport) {
      setState("visible");
      return;
    }

    setState("hidden");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, state };
}

function revealStyle(state: RevealState, delay = 0): CSSProperties {
  return {
    opacity: state === "visible" ? 1 : 0,
    transform: state === "visible" ? "translateY(0)" : "translateY(22px)",
    transition:
      "opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
    transitionDelay: `${delay}ms`,
    willChange: "opacity, transform",
  };
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, state } = useRevealState<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={className}
      style={state === "idle" ? undefined : revealStyle(state, delay)}
    >
      {children}
    </div>
  );
}

export function Stagger({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const { ref, state } = useRevealState<HTMLDivElement>();
  const items = Children.toArray(children).filter(isValidElement);

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => {
        const element = child as ReactElement<{ style?: CSSProperties }>;
        const childStyle = element.props.style ?? {};
        return cloneElement(element, {
          style: {
            ...childStyle,
            ...(state === "idle"
              ? {}
              : revealStyle(state, Math.round(i * stagger * 1000))),
          },
        });
      })}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
