"use client";

import { cn } from "@/lib/utils";
import {
    AnimatePresence,
    MotionValue,
    motion,
    useMotionValue,
    useSpring,
    useTransform,
} from "framer-motion";
import { useRef, useState } from "react";

export type DockItem = {
    title: string;
    icon: React.ReactNode;
    href: string;
    onClick?: () => void;
};

export function FloatingDock({
    items,
    desktopClassName,
    mobileClassName,
}: {
    items: DockItem[];
    desktopClassName?: string;
    mobileClassName?: string;
}) {
    return (
        <>
            <FloatingDockDesktop items={items} className={desktopClassName} />
            <FloatingDockMobile items={items} className={mobileClassName} />
        </>
    );
}

/* ─── Mobile ─── */
function FloatingDockMobile({
    items,
    className,
}: {
    items: DockItem[];
    className?: string;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div className={cn("fixed bottom-6 right-6 z-50 md:hidden", className)}>
            <AnimatePresence>
                {open && (
                    <motion.div
                        layoutId="nav"
                        className="absolute bottom-full right-0 mb-3 flex flex-col gap-2"
                    >
                        {items.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{
                                    opacity: 0,
                                    y: 10,
                                    transition: { delay: idx * 0.05 },
                                }}
                                transition={{ delay: (items.length - 1 - idx) * 0.05 }}
                            >
                                <button
                                    onClick={() => {
                                        item.onClick?.();
                                        setOpen(false);
                                    }}
                                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#776767]/80 backdrop-blur-md border border-[#D9D9D9]/15 shadow-lg shadow-black/20"
                                >
                                    <div className="h-5 w-5 text-[#DFDEA1]">{item.icon}</div>
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setOpen(!open)}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#776767]/80 backdrop-blur-md border border-[#D9D9D9]/15 shadow-lg shadow-black/20"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#DFDEA1]"
                >
                    {open ? (
                        <>
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </>
                    ) : (
                        <>
                            <line x1="4" y1="8" x2="20" y2="8" />
                            <line x1="4" y1="16" x2="20" y2="16" />
                        </>
                    )}
                </svg>
            </button>
        </div>
    );
}

/* ─── Desktop ─── */
function FloatingDockDesktop({
    items,
    className,
}: {
    items: DockItem[];
    className?: string;
}) {
    const mouseX = useMotionValue(Infinity);

    return (
        <motion.div
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className={cn(
                "fixed bottom-8 left-1/2 z-50 hidden -translate-x-1/2 md:flex",
                "h-16 items-end gap-4 rounded-full px-4 pb-3",
                "bg-[#776767]/70 backdrop-blur-xl",
                "border border-[#D9D9D9]/15",
                "shadow-[0_0_30px_rgba(107,96,96,0.5)]",
                className
            )}
        >
            {items.map((item) => (
                <IconContainer mouseX={mouseX} key={item.title} {...item} />
            ))}
        </motion.div>
    );
}

/* ─── Icon Container with magnification ─── */
function IconContainer({
    mouseX,
    title,
    icon,
    href,
    onClick,
}: {
    mouseX: MotionValue;
    title: string;
    icon: React.ReactNode;
    href: string;
    onClick?: () => void;
}) {
    const ref = useRef<HTMLDivElement>(null);

    const distance = useTransform(mouseX, (val) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    const widthTransform = useTransform(distance, [-150, 0, 150], [40, 64, 40]);
    const heightTransform = useTransform(distance, [-150, 0, 150], [40, 64, 40]);
    const iconSizeTransform = useTransform(
        distance,
        [-150, 0, 150],
        [20, 32, 20]
    );

    const width = useSpring(widthTransform, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });
    const height = useSpring(heightTransform, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });
    const iconSize = useSpring(iconSizeTransform, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });

    const [hovered, setHovered] = useState(false);

    return (
        <button onClick={onClick}>
            <motion.div
                ref={ref}
                style={{ width, height }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative flex aspect-square items-center justify-center rounded-full bg-[#6B6060]/60 border border-[#D9D9D9]/15 hover:shadow-[0_0_14px_rgba(182,188,12,0.15)] transition-shadow"
            >
                {/* Tooltip */}
                <AnimatePresence>
                    {hovered && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, x: "-50%" }}
                            animate={{ opacity: 1, y: 0, x: "-50%" }}
                            exit={{ opacity: 0, y: 2, x: "-50%" }}
                            className="absolute -top-9 left-1/2 whitespace-pre rounded-md border border-[#D9D9D9]/15 bg-[#776767]/90 px-2.5 py-1 text-xs backdrop-blur-md shadow-lg"
                            style={{ color: "#DFDEA1" }}
                        >
                            {title}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Icon */}
                <motion.div
                    style={{ width: iconSize, height: iconSize }}
                    className="flex items-center justify-center text-[#DFDEA1]"
                >
                    {icon}
                </motion.div>
            </motion.div>
        </button>
    );
}
