import React from 'react';

const VIDEO_EXT = /\.(mp4|webm|mov|m4v)$/i

/** Floating preview beside a row, shown on hover on desktop only. */
export default function Preview({src}: { src: string }) {
    const className = "block max-h-56 w-full rounded-md object-cover object-top shadow-lg"
    return (
        <div aria-hidden
             className="pointer-events-none absolute top-1/2 left-full z-20 ml-6 hidden w-64 -translate-y-1/2 opacity-0 transition-opacity duration-200 desk:block group-hover:opacity-100">
            {VIDEO_EXT.test(src)
                ? <video src={src} className={className} autoPlay muted loop playsInline preload="none"/>
                // eslint-disable-next-line @next/next/no-img-element
                : <img src={src} alt="" className={className} loading="lazy"/>}
        </div>
    )
}
