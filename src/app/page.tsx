"use client";

import { useEffect, useState } from "react";

import LandingIntro from "@/components/landing/LandingIntro";
import Hero from "@/components/sections/Hero";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroDone(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative bg-[#e4ddd1]">
      <LandingIntro introDone={introDone} />
      <Hero introDone={introDone} />
    </main>
  );
}