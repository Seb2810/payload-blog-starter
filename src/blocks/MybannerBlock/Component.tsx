/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import type { MybannerBlock as MybannerBlockProps } from '@/payload-types'
import React from 'react'
import Image from 'next/image'

export const MybannerBlock: React.FC<MybannerBlockProps> = (props) => {
  const {
    bigtext,
    pricetext,
    smalltext,
    buttontext,
    verysmalltext,
    image,
    link,
  } = props

console.log("props " , props)

  return (
    <section className="px-3 py-5 bg-neutral-100 lg:py-10">
      <div className="grid lg:grid-cols-2 items-center justify-items-center gap-5">
        <div className="order-2 lg:order-1 flex flex-col justify-center items-center text-center">
          <p className="text-4xl font-bold md:text-7xl text-orange-600">
            {pricetext}
          </p>
          <p className="text-4xl font-bold md:text-7xl">{bigtext}</p>
          <p className="mt-2 text-sm md:text-lg">{smalltext}</p>

        {link?.reference?.value ? (
  <a
    href={
      typeof link.reference.value === 'object'
        ? `/${link.reference.value.slug}`  // URL interne
        : '#' // fallback si non peuplé
    }
    target={link.newTab ? '_blank' : '_self'}
    rel="noreferrer"
    className="text-lg md:text-2xl bg-black text-white py-2 px-5 mt-10 hover:bg-zinc-800"
  >
    {buttontext}
  </a>
) : (
  <button className="text-lg md:text-2xl bg-black text-white py-2 px-5 mt-10 hover:bg-zinc-800">
    {buttontext}
  </button>
)}
  </div>

       {image && typeof image === 'object' ? (
  <Image
    src={image.url || '/placeholder.png'} // fallback
    alt={image.alt || 'Banner image'}
    width={500}
    height={500}
    className="h-80 w-80 object-cover lg:w-[500px] lg:h-[500px]"
  />
) : null}
      </div>

      {verysmalltext && (
        <div className="text-xs mt-4 text-center">{verysmalltext}</div>
      )}
    </section>
  )
}
