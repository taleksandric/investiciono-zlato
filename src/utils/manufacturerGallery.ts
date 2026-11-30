/** Native scrolling helpers, reusable from Alpine/PHTML without React. */
export function galleryBounds(element: HTMLElement) {
  return {
    previous: element.scrollLeft > 2,
    next: element.scrollLeft < element.scrollWidth - element.clientWidth - 2,
  };
}
export function moveManufacturerGallery(
  element: HTMLElement,
  direction: number,
  reduced: boolean,
) {
  const item = element.querySelector<HTMLElement>("li");
  const step =
    (item?.getBoundingClientRect().width ?? element.clientWidth) + 20;
  element.scrollBy({
    left: direction * step,
    behavior: reduced ? "instant" : "smooth",
  });
}
export function showManufacturer(
  element: HTMLElement,
  index: number,
  reduced: boolean,
) {
  const item = element.querySelectorAll<HTMLElement>("li")[index];
  if (!item) return;
  const box = item.getBoundingClientRect(),
    frame = element.getBoundingClientRect();
  if (box.left < frame.left || box.right > frame.right)
    element.scrollBy({
      left: box.left - frame.left,
      behavior: reduced ? "instant" : "smooth",
    });
}
