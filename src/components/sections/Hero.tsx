"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500"],
    display: "swap",
});

interface HeroProps {
    introDone: boolean;
}

export default function Hero({ introDone }: HeroProps) {
    return (
        <section className="relative h-screen bg-[#e4ddd1] overflow-hidden">
            <div className="mx-auto flex h-full w-full max-w-8xl flex-col items-center relative">

                {/* SAME TITLE POSITION AS INTRO */}
                <div className="w-screen relative left-1/2 -translate-x-1/2 grid place-items-center mt-3 z-10 px-4">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: introDone ? 1 : 0,
                        }}
                        transition={{
                            delay: 0.15,
                            duration: 0.25,
                        }}
                        className="
                            text-center
                            uppercase
                            font-bold
                            tracking-[-0.03em]
                            leading-none
                            text-[20vw]
                            text-[#ffff23]
                            select-none
                            whitespace-nowrap
                        "
                    >
                        SANKALP
                    </motion.h1>

                    {/* SPLIT MENU (Behind portrait, matching reference) */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: introDone ? 1 : 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className={`w-full max-w-7xl hidden md:flex justify-between px-4 lg:px-8 mt-2 lg:mt-4 text-[10px] lg:text-xs font-bold tracking-[0.1em] text-[#111] uppercase ${dmSans.className}`}
                    >
                        {/* Left Menu */}
                        <div className="flex items-center gap-4 lg:gap-6">
                            <a href="#home" className="hover:opacity-60 transition-opacity">HOME</a>
                            <span className="opacity-30">|</span>
                            <a href="#about" className="hover:opacity-60 transition-opacity">ABOUT ME</a>
                            <span className="opacity-30">|</span>
                            <a href="#projects" className="hover:opacity-60 transition-opacity">PROJECTS</a>
                        </div>

                        {/* Right Menu */}
                        <div className="flex items-center gap-4 lg:gap-6">
                            <a href="#benefits" className="hover:opacity-60 transition-opacity">WHAT YOU GET</a>
                            <span className="opacity-30">|</span>
                            <a href="#services" className="hover:opacity-60 transition-opacity">SERVICES</a>
                            <span className="opacity-30">|</span>
                            <a href="#clients" className="hover:opacity-60 transition-opacity">CLIENTS</a>
                            <span className="opacity-30">|</span>
                            <a href="#faq" className="hover:opacity-60 transition-opacity">FAQ</a>
                        </div>
                    </motion.div>
                </div>

                {/* PORTRAIT */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 80,
                    }}
                    animate={{
                        opacity: introDone ? 1 : 0,
                        y: introDone ? 0 : 80,
                    }}
                    transition={{
                        delay: 0.2,
                        duration: 0.6,
                    }}
                    className="
                        relative
                        z-20
                        -mt-[18vw]
                        flex-1
                        flex
                        flex-col
                        justify-end
                        w-full
                        max-w-[600px]
                        md:max-w-[750px]
                        lg:max-w-[950px]
                        min-h-0
                    "
                >
                    <Image
                        src="/portrait.png"
                        alt="Sankalp"
                        width={900}
                        height={1300}
                        priority
                        className="w-full h-full object-contain object-bottom drop-shadow-2xl"
                    />
                </motion.div>

                {/* DESCRIPTION (Right Bottom) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 20 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="
                        hidden
                        md:block
                        absolute
                        bottom-6
                        right-6
                        lg:bottom-12
                        lg:right-12
                        z-30
                    "
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="
                            w-80
                            lg:w-[420px]
                            p-6
                            bg-white/20
                            backdrop-blur-md
                            border
                            border-white/40
                            rounded-2xl
                            shadow-sm
                        "
                    >
                        <p className={`text-xs lg:text-[13px] text-[#111] font-medium leading-relaxed ${dmSans.className}`}>
                            Full Stack Web Developer with 4+ years of experience in designing, developing, deploying, and maintaining scalable web applications. Strong expertise in WordPress, PHP, JavaScript, React, and production server management. Hands-on experience managing cloud infrastructure on DigitalOcean and building deployment pipelines using GitHub Actions. Currently expanding expertise in AWS Cloud services including EC2, S3, Route53, Lambda, and CloudWatch. Passionate about building secure, scalable, and high-performance applications while continuously learning modern cloud and DevOps practices.
                        </p>
                    </motion.div>
                </motion.div>

                {/* FOREGROUND HEADLINE & CTAS */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 30 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="absolute bottom-[10%] md:bottom-[12%] lg:bottom-[10%] z-30 flex flex-col items-center text-center w-full px-4 pointer-events-auto"
                >
                    <h2 className="text-4xl md:text-6xl lg:text-[5rem] font-extrabold text-white leading-[1.05] tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                        Apps, Built<br />
                        Differently.
                    </h2>

                    <div className="flex gap-4 mt-6 lg:mt-8">
                        <a href="#contact" className={`bg-[#ffff23] text-black px-8 py-3.5 rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-md ${dmSans.className}`}>
                            Book a Call
                        </a>
                        <a href="#about" className={`bg-[#ffff23] text-black px-8 py-3.5 rounded-full font-bold text-sm hover:scale-105 transition-transform shadow-md ${dmSans.className}`}>
                            About Me
                        </a>
                    </div>
                </motion.div>

                {/* BOTTOM LEFT TEXT */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: introDone ? 1 : 0, x: introDone ? 0 : -20 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className={`hidden md:block absolute bottom-6 left-6 lg:bottom-12 lg:left-12 z-30 text-xs lg:text-[13px] text-[#111] font-medium leading-relaxed ${dmSans.className}`}
                >
                    The Full Stack Expert.<br />
                    That's Sankalp.
                </motion.div>

                {/* LEFT FLOATING STAT CARDS */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: introDone ? 1 : 0, x: introDone ? 0 : -20 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="hidden lg:flex absolute left-8 xl:left-12 bottom-28 lg:bottom-32 flex-col gap-6 z-30"
                >
                    {/* Card 1 */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-white/20 backdrop-blur-md border border-white/40 p-4 rounded-xl shadow-sm flex items-center gap-4 w-48"
                    >
                        <div className="text-[#ffff23] text-4xl font-black drop-shadow-md">40+</div>
                        <div className={`text-[#111] text-xs font-bold leading-tight ${dmSans.className}`}>Projects<br />Shipped</div>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-white/20 backdrop-blur-md border border-white/40 p-4 rounded-xl shadow-sm flex items-center gap-4 w-48 ml-8"
                    >
                        <div className="text-[#ffff23] text-4xl font-black drop-shadow-md">4+</div>
                        <div className={`text-[#111] text-xs font-bold leading-tight ${dmSans.className}`}>Years of<br />Experience</div>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}