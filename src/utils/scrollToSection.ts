import type { MouseEvent } from "react";

export function scrollToSection(
  e: MouseEvent<HTMLAnchorElement>,
  href: string
): void {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  if (!id) return;

  e.preventDefault();

  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", href);
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  const header = document.querySelector("header");
  const headerHeight = header ? header.getBoundingClientRect().height : 0;
  const targetTop = Math.max(
    0,
    Math.round(
      target.getBoundingClientRect().top + window.scrollY - headerHeight
    )
  );

  window.scrollTo({ top: targetTop, behavior: "smooth" });
  window.history.replaceState(null, "", href);
}
