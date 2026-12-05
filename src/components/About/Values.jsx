import React, { useEffect, useState, useRef } from 'react';
import { TbPinned } from "react-icons/tb";
import BlurText from '../BlurText';
import { motion } from 'framer-motion';
import { baseURl } from '../../../baseURL';

function OurValues() {
    const staticValues = [
        {
            id: 1,
            header: 'Innovation',
            content: 'We believe in pushing boundaries and exploring new ways to solve complex problems.',
        },
        {
            id: 2,
            header: 'Integrity',
            content: "We're dedicated to transparency, honesty, and ethics in all our interactions.",
        },
        {
            id: 3,
            header: 'Customer-centricity',
            content: "Our clients are at the heart of everything we do, and we're committed to delivering tailored solutions that meet their unique needs.",
        },
        {
            id: 4,
            header: 'Collaboration',
            content: 'We foster a culture of teamwork, knowledge-sharing, and mutual support.',
        },
    ];

    const [values, setValues] = useState(staticValues);
    const cardsRef = useRef([]);
    const [maxHeight, setMaxHeight] = useState(0);

    const bgColors = [
        'bg-green-100',
        'bg-yellow-100',
        'bg-blue-100',
        'bg-red-100',
        'bg-purple-100',
        'bg-pink-100',
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${baseURl}/org/our-values/modes/OFFLINE`);
                if (!response.ok) throw new Error('Failed to fetch');

                const jsonData = await response.json();

                if (Array.isArray(jsonData) && jsonData.length > 0) {
                    setValues(jsonData);
                }
            } catch (error) {
                console.error('Error fetching values:', error);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        if (cardsRef.current.length) {
            const heights = cardsRef.current.map(card => card?.offsetHeight || 0);
            setMaxHeight(Math.max(...heights));
        }
    }, [values]);

    return (
        <div className="flex flex-col justify-center items-center py-5 lg:py-7 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
            <div className="flex justify-center items-center max-w-screen mb-5 text-center">
                <BlurText
                    text="Our Values"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="font-INB text-2xl sm:text-3xl md:text-5xl text-center text-blue-950"
                />
            </div>

            <div className="relative w-full max-w-[1600px] 2xl:max-w-[1760px] mx-auto flex justify-center items-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 w-full pb-2">
                    {values.map((value, index) => {
                        const bgColor = bgColors[index % bgColors.length];

                        return (
                            <motion.div
                                key={value.id}
                                ref={el => (cardsRef.current[index] = el)}
                                style={{ height: maxHeight || 'auto' }}
                                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: false, amount: 0.15 }}
                                transition={{ delay: index * 0.08, duration: 0.4 }}
                                whileHover={{ scale: 1.03, y: -4 }}
                                className={`w-full h-auto ${bgColor} rounded-3xl shadow-md p-5 flex flex-col cursor-pointer`}
                            >
                                <div className="text-xl mb-4"><TbPinned /></div>
                                <div className="text-xl font-INB mb-2">{value.header}</div>
                                <p className="text-base font-in text-gray-700 flex-grow">{value.content}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default OurValues;
