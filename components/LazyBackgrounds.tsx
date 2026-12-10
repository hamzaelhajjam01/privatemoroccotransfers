"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Loads background photos only when they come near the screen.
 * Put the photo in `data-bg` instead of `style={{ backgroundImage }}` on anything below the first screen:
 *   <div className="ph" data-bg="/img/textures/zellige.webp" />
 * Keep the first visible photo (hero) as a normal background so it still loads first.
 */
export default function LazyBackgrounds() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: HTMLElement) => {
      const src = el.dataset.bg;
      if (!src || el.dataset.bgDone) return;
      el.style.backgroundImage = `url("${src}")`;
      el.dataset.bgDone = "1";
    };

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>("[data-bg]").forEach(show);
      return;
    }

    // Watch whole sections: when one comes near, load every photo in it
    // (this also covers sideways carousels whose cards start off-screen).
    const near = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          near.add(e.target);
          e.target.querySelectorAll<HTMLElement>("[data-bg]").forEach(show);
          if (e.target instanceof HTMLElement) show(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "800px 0px 800px 0px" } // about one screen ahead
    );
    // The section around the photo, or else the sideways-scrolling row it sits in.
    const boxOf = (el: HTMLElement): Element => {
      const section = el.closest("section");
      if (section) return section;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        if (p.scrollWidth > p.clientWidth + 1 && /(auto|scroll)/.test(getComputedStyle(p).overflowX)) return p;
      }
      return el;
    };
    const watch = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>("[data-bg]:not([data-bg-done])").forEach((el) => {
        const box = boxOf(el);
        if (near.has(box)) show(el); // section already on screen: load straight away
        else io.observe(box);
      });
    watch(document);

    // Carousels and lists rendered after load
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-bg]")) watch(n.parentElement || document);
          else watch(n);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
