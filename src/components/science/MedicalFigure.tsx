import DiagramFrame from "./DiagramFrame";
import Image, { type ImageProps } from "next/image";
import { useId, type ReactNode } from "react";
import { FigureSourceLink, type FigureSource } from "./Figure";

type Media =
  | { kind: "svg"; viewBox: string; children: ReactNode }
  | ({ kind: "image" } & Pick<ImageProps, "src" | "sizes" | "loading"> & {
      width: number;
      height: number;
    });

export function MedicalFigure({
  title,
  description,
  caption,
  sources,
  media,
  transcript,
}: {
  title: string;
  description: string;
  caption: string;
  sources: readonly FigureSource[];
  media: Media;
  transcript?: ReactNode;
}) {
  const id = useId();

  return (
    <figure className="journal-figure medical-figure">
      <DiagramFrame className="journal-plate">
        {media.kind === "svg" ? (
          <svg role="img" aria-labelledby={id} aria-describedby={`${id}-desc`} viewBox={media.viewBox}>
            <title id={id}>{title}</title>
            <desc id={`${id}-desc`}>{description}</desc>
            {media.children}
          </svg>
        ) : (
          <Image
            className="mx-auto h-auto max-w-full"
            src={media.src}
            width={media.width}
            height={media.height}
            sizes={media.sizes ?? "(max-width: 720px) 100vw, 672px"}
            loading={media.loading ?? "lazy"}
            alt={description}
          />
        )}
      </DiagramFrame>
      {transcript && (
        <details className="journal-transcript">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand-strong">
            Read figure as text
          </summary>
          <div className="pb-4 text-body">{transcript}</div>
        </details>
      )}
      <figcaption className="journal-caption">
        {caption}
        {sources.map((source) => <FigureSourceLink key={source.label} source={source} />)}
      </figcaption>
    </figure>
  );
}
