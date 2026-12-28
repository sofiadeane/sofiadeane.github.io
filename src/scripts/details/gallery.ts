// La galería: una tira que se desliza. Las flechas y las miniaturas la mueven, y la captura
// del centro queda marcada. El video se carga recién al tocarlo.

export function startGallery(gallery: HTMLElement) {
  const track = gallery.querySelector<HTMLElement>("[data-track]")!;
  const slides = [...track.children] as HTMLElement[];
  if (slides.length < 2) return slides[0]?.classList.add("is-current"); // no hay qué pasar
  const thumbs = [...gallery.querySelectorAll<HTMLElement>("[data-thumb]")];
  const [back, forward] = gallery.querySelectorAll<HTMLButtonElement>("[data-step]");
  const video = track.querySelector<HTMLAnchorElement>("[data-video]");
  let now = 0;

  const middleOf = (element: HTMLElement) => element.offsetLeft + element.offsetWidth / 2;
  const goTo = (i: number) =>
    track.scrollTo({ left: middleOf(slides[i]) - middleOf(slides[0]), behavior: "smooth" });

  /** Marca la que quedó más cerca del centro. */
  function mark() {
    const middle = track.scrollLeft + middleOf(slides[0]);
    const distances = slides.map((slide) => Math.abs(middleOf(slide) - middle));
    now = distances.indexOf(Math.min(...distances));
    slides.forEach((slide, i) => slide.classList.toggle("is-current", i === now));
    thumbs.forEach((thumb, i) => thumb.setAttribute("aria-current", String(i === now)));
    back.disabled = now === 0;
    forward.disabled = now === slides.length - 1;
    // Al pasar a otra captura, el video se corta y vuelve su tapa.
    if (video?.hidden && !slides[now].contains(video)) {
      video.nextElementSibling?.remove();
      video.hidden = false;
    }
  }

  slides.forEach((slide, i) => slide.addEventListener("click", () => i !== now && goTo(i)));
  thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => goTo(i)));
  back.addEventListener("click", () => goTo(now - 1));
  forward.addEventListener("click", () => goTo(now + 1));
  track.addEventListener("scroll", mark, { passive: true });
  new ResizeObserver(mark).observe(track);

  video?.addEventListener("click", (event) => {
    event.preventDefault();
    if (!slides[now].contains(video)) return; // de costado, el clic solo lo trae al centro
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${video.dataset.video}?autoplay=1`;
    frame.title = video.dataset.title!;
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    video.hidden = true;
    video.after(frame);
    frame.focus();
  });
}
