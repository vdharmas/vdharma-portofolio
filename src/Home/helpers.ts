export function scrollToID(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}
