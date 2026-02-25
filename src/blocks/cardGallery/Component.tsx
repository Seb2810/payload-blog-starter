/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import React from "react";
import type { CardGalleryBlock as CardGalleryBlockProps } from "@/payload-types";

/*type Props = {
  data: CardGalleryBlock; // une cardGallery entière
};
*/
export const CardGallery: React.FC<CardGalleryBlockProps> = (props) => {
  const {
images
  } = props

console.log("props " , props)
//export function CardGallery({ data }: Props) {
  return (
    <>
      <div className="p-8">
        <div className="flex flex-col items-center justify-center">
          <span className="rounded-full bg-indigo-500 px-2 py-1 text-white uppercase text-sm">
            Insight
          </span>
        </div>
        <h1 className="text-4xl font-medium text-gray-700 text-center mt-6">
          Full-Funnel Social Analytics
        </h1>
        <p className="text-center mt-6 text-lg font-light text-gray-500">
          The time is now for it to be okay to be great. For being a bright
          color. For standing out.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {images?.map((item, i) => {
          const media = item.media;

          return (
            <div key={i} className="p-8">
              <div className="bg-indigo-100 rounded-full w-16 h-16 flex justify-center items-center text-indigo-500 shadow-2xl overflow-hidden">
                {/* Image */}
                {media?.image?.value && typeof media.image.value === "object" && (
                  <img
                    src={media.image.value.url || ""}
                    alt={media.image.value.alt || item.title || ""}
                    className="w-16 h-16 object-cover"
                  />
                )}
                {/* SVG */}
                {media?.svgCode && (
                  <span
                    dangerouslySetInnerHTML={{ __html: media.svgCode }}
                  />
                )}
              </div>

              <h2 className="uppercase mt-6 text-indigo-500 font-medium mb-3">
                {item.title}
              </h2>

              <p className="font-light text-sm text-gray-500 mb-3">
                {item.content}
              </p>

              {item.slug && (
                <a
                  className="text-indigo-500 flex items-center hover:text-indigo-600"
                  href={`/${item.slug}`}
                >
                  {item.label || "En savoir plus"}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 ml-1"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
