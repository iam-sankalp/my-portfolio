"use client";

import { AnimatePresence, motion } from "framer-motion";

interface LandingIntroProps {
    introDone: boolean;
}

export default function LandingIntro({
    introDone,
}: LandingIntroProps) {
    return (
        <AnimatePresence>
            {!introDone && (
                <motion.section
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: 0.35,
                        ease: "easeOut",
                    }}
                    className="
            fixed
            inset-0
            z-50
            bg-[#e4ddd1]
            flex
            items-center
            justify-center
            pointer-events-none
          "
                >
                    <motion.h1
                        initial={{
                            y: 0,
                        }}
                        animate={{
                            y: "-30vh",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.76, 0, 0.24, 1],
                        }}
                        className="
              w-full
              text-center
              uppercase
              font-bold
              leading-none
              tracking-[-0.06em]
              text-[21vw]
              text-[#ffff23]
              select-none
            "
                    >
                        SANKALP
                    </motion.h1>
                </motion.section>
            )}
        </AnimatePresence>
    );
}