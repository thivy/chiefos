import full from "../../assets/briefing.avif";
import small from "../../assets/briefing-small.avif";

const variants = {
  thumbnail: {
    sizes: "(min-width: 640px) 320px, 100vw",
    className: "absolute inset-0 size-full object-cover object-top",
  },
  inline: { sizes: "(max-width: 1024px) 100vw, 1024px", className: "h-auto w-full" },
  full: { sizes: "1632px", className: "mx-auto block h-auto max-w-none" },
};

function BriefingImage({ variant = "inline" }: { variant?: keyof typeof variants }) {
  const { sizes, className } = variants[variant];
  return (
    <picture>
      <source type="image/avif" srcSet={`${small} 640w, ${full} 1632w`} sizes={sizes} />
      <img
        src={`${import.meta.env.BASE_URL}img.jpg`}
        alt={
          variant === "thumbnail"
            ? ""
            : "Example ChiefOS visual briefing summarising the day's priorities"
        }
        width={1632}
        height={1410}
        loading={variant === "full" ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={className}
      />
    </picture>
  );
}

export { BriefingImage };
