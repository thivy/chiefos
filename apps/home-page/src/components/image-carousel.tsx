import { cn } from "cnfast";
import { useStore } from "zustand";
import { useScopedStore } from "../use-scoped-store";

export interface CarouselImage {
  src: string;
  thumbnail: string;
  alt: string;
}

export function ImageCarousel({ images, label }: { images: CarouselImage[]; label: string }) {
  const selection = useScopedStore(() => 0);
  const index = useStore(selection);
  const image = images[index];

  function step(offset: number) {
    selection.setState((current) => (current + offset + images.length) % images.length);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className="mt-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-3 sm:block"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className="contents sm:relative sm:block">
        <img
          src={image.src}
          alt={image.alt}
          width={1440}
          height={810}
          loading="lazy"
          decoding="async"
          className="col-span-3 h-auto w-full rounded-[0.875rem] ring-1 ring-foreground/10"
        />
        {[-1, 1].map((offset) => (
          <button
            key={offset}
            type="button"
            aria-label={offset < 0 ? "Previous image" : "Next image"}
            onClick={() => step(offset)}
            className={cn(
              "grid size-10 cursor-pointer place-items-center rounded-full bg-card/90 shadow-sm ring-1 ring-foreground/10 hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:absolute sm:top-1/2 sm:-translate-y-1/2",
              offset < 0 ? "sm:left-2" : "col-start-3 sm:right-2",
            )}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d={offset < 0 ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
            </svg>
          </button>
        ))}
      </div>
      <div className="col-start-2 row-start-2 flex flex-wrap justify-center gap-1 min-[23rem]:gap-2 sm:mt-3 sm:gap-3">
        {images.map(({ thumbnail, alt }, position) => (
          <button
            key={thumbnail}
            type="button"
            aria-label={`Show image ${position + 1}: ${alt}`}
            aria-current={position === index ? "true" : undefined}
            onClick={() => selection.setState(position)}
            className="max-w-24 min-w-6 flex-1 cursor-pointer rounded-md ring-1 ring-foreground/15 hover:ring-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-4 aria-[current]:ring-2 aria-[current]:ring-foreground aria-[current]:ring-offset-2 sm:min-w-10"
          >
            <img
              src={thumbnail}
              alt=""
              width={192}
              height={108}
              loading="lazy"
              decoding="async"
              className="min-h-9 w-full rounded-md object-cover"
            />
          </button>
        ))}
      </div>
      <span role="status" className="sr-only">
        Image {index + 1} of {images.length}. {image.alt}
      </span>
    </div>
  );
}
