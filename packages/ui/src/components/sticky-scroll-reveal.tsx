"use client";
import React, { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, motion } from "motion/react";
import { cn } from "@zohan/ui/lib/utils";

interface StickyScrollItem {
  title: string;
  description: string;
  content?: React.ReactNode;
}

interface StickyScrollProps {
  content: StickyScrollItem[];
  contentClassName?: string;
}

export const StickyScroll = ({ content, contentClassName }: StickyScrollProps) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end end"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (cardLength <= 1) {
      setActiveCard(0);
      return;
    }
    const segment = Math.floor(latest * cardLength);
    const clamped = Math.min(cardLength - 1, Math.max(0, segment));
    setActiveCard(clamped);
  });

  const backgroundColors = ["#f8fafc", "#ffffff", "#f1f5f9"];
  const linearGradients = [
    "linear-gradient(to bottom right, #e0f2fe, #dcfce7)",
    "linear-gradient(to bottom right, #fce7f3, #e0e7ff)",
    "linear-gradient(to bottom right, #fed7aa, #fef3c7)",
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(linearGradients[0]);
  useEffect(() => {
    setBackgroundGradient(linearGradients[activeCard % linearGradients.length]);
  }, [activeCard]);

  return (
    <motion.div
      animate={{ backgroundColor: backgroundColors[activeCard % backgroundColors.length] }}
      className={cn(
        "relative flex justify-center space-x-10 overflow-y-auto rounded-md p-10",
        "h-[85vh]" // <— key: explicit height
      )}
      ref={ref}
      style={{
        maskImage: "linear-gradient(to bottom right, black 60%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom right, black 60%, transparent 100%)",
      }}
    >
      <div className="relative flex items-start px-4">
        <div className="max-w-2xl">
          {content.map((item, index) => (
            <div key={item.title + index} className="my-16">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                className="text-2xl font-bold text-gray-900"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                className="text-lg mt-6 max-w-sm text-gray-600"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
          <div className="h-[40vh]" />
        </div>
      </div>
    </motion.div>
  );
};
