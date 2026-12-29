import { useCallback, useEffect, useRef, type RefObject } from "react";

/**
 * On a phone the keyboard covers half the screen, and the browser scrolls the
 * words away to keep the text box in view. While somebody is guessing, the page
 * folds up (`data-guessing` on the root, see Play.module.css) so that the words,
 * the box and its list all fit in what is left.
 */
export function useKeyboardRoom(input: RefObject<HTMLInputElement>) {
  const stop = useRef<(() => void) | null>(null);

  const leave = useCallback(() => {
    stop.current?.();
    stop.current = null;
  }, []);

  const enter = useCallback(() => {
    if (stop.current || !matchMedia("(max-width: 820px) and (pointer: coarse)").matches) return;
    const root = document.documentElement;
    const view = window.visualViewport;
    const full = view?.height ?? innerHeight;
    let covered = false;

    /** How tall the list may be: from under the box to the top of the keyboard. */
    const measure = (height: number) => {
      const box = input.current?.getBoundingClientRect().bottom ?? 0;
      root.style.setProperty("--room", `${Math.round(height - box - 12)}px`);
    };

    const fit = () => {
      const height = view?.height ?? innerHeight;
      // put away without leaving the box, as Android's back button does
      if (covered && height > full - 80) return input.current?.blur();
      covered ||= height < full - 120;
      measure(height);
      // the browser may already have scrolled to where the box used to be
      if (scrollY || view?.offsetTop) scrollTo({ top: 0, behavior: "instant" });
    };

    root.dataset.guessing = "";
    // it takes a moment to slide up, so until then go by about how much it covers
    scrollTo({ top: 0, behavior: "instant" });
    measure(full * 0.56);
    view?.addEventListener("resize", fit);
    stop.current = () => {
      view?.removeEventListener("resize", fit);
      delete root.dataset.guessing;
      root.style.removeProperty("--room");
    };
  }, [input]);

  useEffect(() => leave, [leave]);
  return { enter, leave };
}
