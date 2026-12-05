import React from 'react'
import { FlipWords } from './flipwords'
import { motion } from 'framer-motion'

export default function HeroText() {
    return (
        <section className="flex flex-col items-center justify-center h-[240px] sm:h-[320px] md:h-[460px] lg:h-[540px] xl:h-[600px] 2xl:h-[660px] px-6 md:px-16">
            {/* Hero Text */}
            <div className="z-10 text-center md:text-left max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
                <motion.h1
                    className="text-2xl md:text-5xl xl:text-6xl 2xl:text-7xl font-INB text-[#0EA5E9] drop-shadow-lg"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Welcome to our
                </motion.h1>

                <motion.p
                    className="text-2xl md:text-5xl xl:text-6xl 2xl:text-7xl font-INB text-blue-950"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    Internship Programs <br />
                    <motion.span
                        className="text-xl md:text-3xl xl:text-4xl text-blue-950"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1, duration: 0.6 }}
                    >
                        That are
                    </motion.span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4, duration: 0.6 }}
                >
                    <FlipWords
                        words={['Secure', 'Modern', 'Scalable']}
                        className="text-2xl md:text-4xl lg:text-5xl xl:text-7xl 2xl:text-8xl font-bold text-[#0EA5E9]"
                    />
                </motion.div>
            </div>
        </section>
    );
}
