/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import './embla.css'
import type { CarouselBlock as CarouselBlockProps } from '@/payload-types'
import React from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { EmblaOptionsType } from 'embla-carousel'
import { DotButton, useDotButton } from './EmblaCarouselDotButton'
import {
  PrevButton,
  NextButton,
  usePrevNextButtons
} from './EmblaCarouselArrowButtons'

export const CarouselBlock: React.FC<
  CarouselBlockProps & { id?: string }
> = (props) => {
  const { id, slides } = props
  //const [emblaRef] = useEmblaCarousel({ loop: true })
    const [emblaRef ,emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()])
 const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi)

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)
  return (
   <div className="embla my-16 relative" id={`block-${id}`}>
  <div className="embla__viewport" ref={emblaRef}>
    <div className="embla__container">
      {slides?.map((slide: any, i: number) => {
        const img = typeof slide.image === 'object' ? slide.image : null
        if (!img) return null

        return (
          <div key={i} className="embla__slide relative">
            <Image
              src={img.url || ''}
              alt={img.alt || `Slide ${i + 1}`}
              width={1200}
              height={500}
              className="w-full h-[400px] object-cover rounded-lg"
            />
            {slide.caption && (
              <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded">
                {slide.caption}
              </div>
            )}
          </div>
        )
      })}
    </div>
  </div>

  <div className="embla__controls">
    <div className="embla__buttons">
      <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
      <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
    </div>

    <div className="embla__dots">
      {scrollSnaps.map((_, index) => (
        <DotButton
          key={index}
          onClick={() => onDotButtonClick(index)}
          className={`embla__dot${
            index === selectedIndex ? ' embla__dot--selected' : ''
          }`}
        />
      ))}
    </div>
  </div>
</div>
  )
}
