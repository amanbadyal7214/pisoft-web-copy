'use client'
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ThreeDMarquee } from './3dMarquee'

gsap.registerPlugin(ScrollTrigger)

export default function ParallaxBackground() {
    const marqueeRef = useRef(null)

    const images = [
        "/I1.webp", "/JAVA.avif", "/C.webp", "/JS.webp", "/java2.webp", "/DS.webp", "/CS.webp", "/MEAN.webp", "/JS.webp", "/CC.webp", "/AI.webp", "/ANDROID.webp", "/ML.webp", "/MEAN.webp", "/AI.webp", "/I2.webp", "/CC.webp", "/JS.webp", "/DS.webp", "/CC.webp",
        "/MERN.webp", "/I3.webp", "/CC.webp", "/AI.webp", "/MERN2.webp", "/ANDROID2.webp", "/PHP.webp", "/I2.webp", "/java2.webp", "/C.webp",
        "/JS.webp", "/CC.webp", "/DS.webp", "/CS.webp", "/MERN.webp", "/I2.webp", "/i5.webp", "/CC.webp",
    ]

    useEffect(() => {
        gsap.fromTo(
            marqueeRef.current,
            { scale: 1.2 },
            {
                scale: 2.7,
                ease: 'none',
                scrollTrigger: {
                    trigger: marqueeRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            }
        )
    }, [])

    return (
        <section className="absolute inset-x-0 top-0 -z-10 lg:mt-20 xl:mt-24 h-[380px] md:h-[520px] lg:h-[620px] xl:h-[680px] 2xl:h-[740px] border-b-black">
            <div className="relative h-full overflow-hidden">
                <div
                    ref={marqueeRef}
                    className="absolute inset-0 w-full h-full -z-10 will-change-transform bg-white overflow-hidden transform-border duration-100 ease-in-out"
                >
                    <ThreeDMarquee images={images} />
                </div>
            </div>
        </section>
    )
}
