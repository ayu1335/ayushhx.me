import { IconChevronLeft, IconChevronRight, IconX } from "@tabler/icons-react";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import Container from "@/components/container";

const images = import.meta.glob<string>(
  "../../data/gallery/**/*.{[jJ][pP][gG],[jJ][pP][eE][gG],[pP][nN][gG],[wW][eE][bB][pP],[aA][vV][iI][fF],[gG][iI][fF]}",
  { eager: true, import: "default", query: "?url&no-inline" },
);

// Reserve each thumbnail's space before its lazy-loaded image arrives.
const dimensions: Record<string, readonly [number, number]> = {
  "2aec33d1-4790-42fe-a1e0-9cf7ccf810ae.jpg": [868, 1160],
  "53dd8b11-ba26-4ee9-82b6-217ffb04cf6b.jpg": [868, 1160],
  "56babf40-17be-4c09-8ae5-4e3a7365ffa2.jpg": [960, 1280],
  "91975a6f-a9d7-4b8f-9203-9e6ba05e5451.jpg": [1280, 853],
  "a04764b5-ef65-4c49-a3cd-aabaf505eac2.jpg": [960, 1280],
  "d00f4c98-c95d-47c7-bc91-1edd9e0e6656.jpg": [1086, 1448],
  "f078dbea-bf01-4301-b28a-fa70d9306ab0.jpg": [1086, 1448],
  "f5aa8354-2a54-4475-a197-21c79d78f699.jpg": [1448, 1086],
  "image copy.png": [1448, 1086],
  "image.png": [1080, 1080],
};

const photos = Object.keys(images)
  .sort()
  .map((path) => ({
    path,
    src: images[path],
    size: dimensions[path.slice(path.lastIndexOf("/") + 1)] ?? [3, 4],
    alt: path
      .slice(path.lastIndexOf("/") + 1)
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " "),
  }));

const controlClass =
  "grid size-11 place-items-center rounded-full bg-black/65 text-white hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export const Route = createFileRoute("/gallery")({
  component: Gallery,
});

function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];
  const hasMultiplePhotos = photos.length > 1;

  function movePhoto(direction: number) {
    setActiveIndex((index) =>
      index === null
        ? null
        : (index + direction + photos.length) % photos.length,
    );
  }

  return (
    <Container className="pt-8">
      <p className="text-foreground mx-auto max-w-[40rem] text-base text-pretty">
        I love travelling, exploring new places, and collecting little moments
        along the way. From unfamiliar streets to breathtaking landscapes, I'm
        always drawn to the beauty of discovering something new. This is a
        little corner of the internet where I keep those memories alive, one
        picture at a time.
      </p>

      {photos.length > 0 && (
        <div className="mt-8 gap-4 min-[480px]:columns-2 md:columns-3">
          {photos.map((photo, index) => (
            <button
              key={photo.path}
              type="button"
              className="mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-xl bg-linear-to-br from-foreground/10 via-foreground/5 to-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={`View ${photo.alt}`}
              onClick={() => {
                setActiveIndex(index);
                dialog.current?.showModal();
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                width={photo.size[0]}
                height={photo.size[1]}
                className="block h-auto w-full"
              />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label="Gallery photo viewer"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none items-center justify-center overflow-hidden bg-transparent p-4 backdrop:bg-black/55 backdrop:backdrop-blur-md open:flex"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (!hasMultiplePhotos) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            movePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <button
          type="button"
          aria-label="Close photo"
          className={`${controlClass} absolute top-4 right-4`}
          onClick={() => dialog.current?.close()}
        >
          <IconX aria-hidden />
        </button>

        {activePhoto && (
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            className="max-h-[calc(100dvh-8rem)] max-w-full rounded-lg object-contain"
          />
        )}

        {hasMultiplePhotos && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              className={`${controlClass} absolute bottom-4 left-4 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2`}
              onClick={() => movePhoto(-1)}
            >
              <IconChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              className={`${controlClass} absolute right-4 bottom-4 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2`}
              onClick={() => movePhoto(1)}
            >
              <IconChevronRight aria-hidden />
            </button>
          </>
        )}
      </dialog>
    </Container>
  );
}
