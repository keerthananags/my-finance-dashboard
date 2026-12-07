import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Staggered entrance for children marked data-anim. Respects reduced motion; cleans up on unmount. */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    if (!ref.current || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-anim]", { y: 22, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power3.out", clearProps: "all" });
    }, ref);
    return () => ctx.revert();
  }, []);
  return ref;
}

/** Pop-in for modals/dialogs. */
export function usePop<T extends HTMLElement = HTMLDivElement>(open: boolean) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    if (!open || !ref.current || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { y: 24, scale: 0.96, opacity: 0, duration: 0.35, ease: "power3.out", clearProps: "all" });
    }, ref);
    return () => ctx.revert();
  }, [open]);
  return ref;
}
