"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Matter from "matter-js";

interface Skill {
    name: string;
    color: string;
    category: string;
}

interface PhysicsCanvasProps {
    skills: Skill[];
}

interface LabelState {
    id: number;
    name: string;
    color: string;
    x: number;
    y: number;
    radius: number;
    hovered: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
    Frontend: "#DFDEA1",
    Backend:  "#9A8C8C",
    "Machine Learning": "#B6BC0C",
    Tools:    "#DEDEDE",
};

function hexToRgba(hex: string, alpha: number) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

export default function PhysicsCanvas({ skills }: PhysicsCanvasProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef    = useRef<HTMLCanvasElement>(null);
    const engineRef    = useRef<Matter.Engine | null>(null);
    const runnerRef    = useRef<Matter.Runner | null>(null);
    const rafRef       = useRef<number>(0);
    const labelsRef    = useRef<LabelState[]>([]);
    const hoveredRef   = useRef<number | null>(null);

    // We use a ref-based label array and force-update the overlay via requestAnimationFrame
    const overlayRef = useRef<HTMLDivElement>(null);

    const cleanup = useCallback(() => {
        cancelAnimationFrame(rafRef.current);
        if (runnerRef.current && engineRef.current) {
            Matter.Runner.stop(runnerRef.current);
            Matter.World.clear(engineRef.current.world, false);
            Matter.Engine.clear(engineRef.current);
        }
        labelsRef.current = [];
        engineRef.current = null;
        runnerRef.current = null;
    }, []);

    const init = useCallback(() => {
        const container = containerRef.current;
        const canvas    = canvasRef.current;
        if (!container || !canvas) return;

        cleanup();

        const W = container.clientWidth;
        const H = container.clientHeight;
        canvas.width  = W;
        canvas.height = H;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // ── Engine ──────────────────────────────────────────────────────────
        const engine = Matter.Engine.create({
            gravity: { x: 0, y: 1.8, scale: 0.001 },
        });
        engineRef.current = engine;

        const runner = Matter.Runner.create();
        runnerRef.current = runner;
        Matter.Runner.run(runner, engine);

        // ── Walls ────────────────────────────────────────────────────────────
        const wallOpts = {
            isStatic: true, label: "wall",
            render: { visible: false },
            friction: 0.5, restitution: 0.3,
        } as Matter.IChamferableBodyDefinition;

        const walls = [
            // floor
            Matter.Bodies.rectangle(W / 2, H + 25, W * 2, 50, wallOpts),
            // left
            Matter.Bodies.rectangle(-25, H / 2, 50, H * 2, wallOpts),
            // right
            Matter.Bodies.rectangle(W + 25, H / 2, 50, H * 2, wallOpts),
        ];
        Matter.World.add(engine.world, walls);

        // ── Skill bodies ─────────────────────────────────────────────────────
        const minR = 28;
        const maxR = 50;
        const bodies: Matter.Body[] = [];

        skills.forEach((skill, i) => {
            const radius = Math.round(
                minR + (skill.name.length / 12) * (maxR - minR)
            );

            const body = Matter.Bodies.circle(
                Math.random() * (W - radius * 2) + radius, // random X in bounds
                -60 - Math.random() * 400,                 // above viewport, staggered
                radius,
                {
                    restitution: 0.42,
                    friction:    0.28,
                    frictionAir: 0.018,
                    density:     0.003,
                    label:       skill.name,
                    render:      { visible: false },
                }
            );

            // Stagger spawn: add bodies one by one into world after a delay
            setTimeout(() => {
                if (engineRef.current) {
                    Matter.World.add(engineRef.current.world, body);
                }
            }, i * 120);

            bodies.push(body);

            labelsRef.current.push({
                id:      i,
                name:    skill.name,
                color:   CATEGORY_COLORS[skill.category] ?? "#DEDEDE",
                x:       W / 2,
                y:       -80,
                radius,
                hovered: false,
            });
        });

        // ── Continuous jitter ────────────────────────────────────────────────
        const JITTER_INTERVAL = 2200; // ms between nudges
        const jitterTimer = setInterval(() => {
            bodies.forEach((b) => {
                if (!engineRef.current) return;
                const sleeping = (b as unknown as { isSleeping: boolean }).isSleeping;
                if (sleeping || !b.isStatic) {
                    Matter.Body.applyForce(b, b.position, {
                        x: (Math.random() - 0.5) * 0.00018,
                        y: (Math.random() - 0.5) * 0.00006,
                    });
                }
            });
        }, JITTER_INTERVAL);

        // ── Render loop (canvas + overlay) ───────────────────────────────────
        const drawGlowCircle = (
            cx: number, cy: number, r: number,
            fillColor: string, hovered: boolean
        ) => {
            // Outer glow
            const glowR = hovered ? r * 1.55 : r * 1.25;
            const grd = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, glowR);
            grd.addColorStop(0, hexToRgba(fillColor, hovered ? 0.35 : 0.18));
            grd.addColorStop(1, hexToRgba(fillColor, 0));
            ctx.beginPath();
            ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();

            // Sphere gradient (light from top-left)
            const srd = ctx.createRadialGradient(
                cx - r * 0.3, cy - r * 0.3, r * 0.05,
                cx, cy, r
            );
            srd.addColorStop(0, hexToRgba(fillColor, hovered ? 1.0 : 0.92));
            srd.addColorStop(0.55, hexToRgba(fillColor, hovered ? 0.80 : 0.70));
            srd.addColorStop(1,    hexToRgba(fillColor, hovered ? 0.55 : 0.40));
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fillStyle = srd;
            ctx.fill();

            // Specular highlight
            ctx.beginPath();
            ctx.arc(cx - r * 0.28, cy - r * 0.28, r * 0.22, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${hovered ? 0.55 : 0.35})`;
            ctx.fill();

            // Ring border
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.strokeStyle = hexToRgba(fillColor, hovered ? 0.9 : 0.5);
            ctx.lineWidth   = hovered ? 2 : 1;
            ctx.stroke();
        };

        const loop = () => {
            ctx.clearRect(0, 0, W, H);

            bodies.forEach((b, idx) => {
                if (!Matter.Composite.allBodies(engine.world).includes(b)) return;
                const { x, y } = b.position;
                const label = labelsRef.current[idx];
                if (!label) return;

                const isHovered = hoveredRef.current === idx;
                label.x = x;
                label.y = y;
                label.hovered = isHovered;

                drawGlowCircle(x, y, label.radius, label.color, isHovered);
            });

            // Update overlay DOM via direct style manipulation (no React re-render cost)
            if (overlayRef.current) {
                const children = overlayRef.current.children;
                labelsRef.current.forEach((lbl, i) => {
                    const el = children[i] as HTMLElement | undefined;
                    if (!el) return;
                    const scale = lbl.hovered ? 1.15 : 1;
                    el.style.transform = `translate(-50%, -50%) scale(${scale})`;
                    el.style.left = `${lbl.x}px`;
                    el.style.top  = `${lbl.y}px`;
                    el.style.opacity = lbl.y < -40 ? "0" : "1";
                });
            }

            rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);

        // Cleanup on unmount
        return () => {
            clearInterval(jitterTimer);
        };
    }, [skills, cleanup]);

    // ── Mouse hover detection (canvas coords) ────────────────────────────────
    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        let found: number | null = null;
        labelsRef.current.forEach((lbl, i) => {
            const dx = lbl.x - mx;
            const dy = lbl.y - my;
            if (Math.sqrt(dx * dx + dy * dy) < lbl.radius) found = i;
        });
        hoveredRef.current = found;
        canvas.style.cursor = found !== null ? "pointer" : "default";
    }, []);

    const handleMouseLeave = useCallback(() => {
        hoveredRef.current = null;
        if (canvasRef.current) canvasRef.current.style.cursor = "default";
    }, []);

    // ── Resize observer ──────────────────────────────────────────────────────
    useEffect(() => {
        init();

        const ro = new ResizeObserver(() => { init(); });
        if (containerRef.current) ro.observe(containerRef.current);

        return () => {
            ro.disconnect();
            cleanup();
        };
    }, [init, cleanup]);

    return (
        <div ref={containerRef} className="relative w-full h-full overflow-hidden">
            {/* Physics canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            />

            {/* Label overlay — positions updated via imperative DOM writes each RAF */}
            <div ref={overlayRef} className="absolute inset-0 pointer-events-none">
                {skills.map((skill, i) => {
                    const color = CATEGORY_COLORS[skill.category] ?? "#DEDEDE";
                    return (
                        <div
                            key={skill.name}
                            className="absolute whitespace-nowrap transition-[opacity] duration-300"
                            style={{
                                left: "50%",
                                top:  "-80px",
                                transform: "translate(-50%, -50%)",
                                opacity: 0,
                            }}
                        >
                            <span
                                className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em]"
                                style={{ color, textShadow: `0 0 8px ${color}88` }}
                            >
                                {skill.name}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Subtle bottom fade for depth */}
            <div className="absolute inset-x-0 bottom-0 h-20 pointer-events-none bg-gradient-to-t from-[#2A1F1F] to-transparent" />

            {/* Footer hint */}
            <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-1.5 pointer-events-none">
                <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#DFDEA1]/25 to-transparent" />
                <p className="text-[9px] uppercase tracking-[0.5em] text-[#DFDEA1]/35 font-bold">
                    Live Physics Simulation
                </p>
            </div>
        </div>
    );
}
