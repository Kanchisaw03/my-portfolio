import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * BackgroundSystem - Multi-plane depth system for spatial atmosphere
 * 
 * Three Z-depth planes:
 * - Back Plane: Soft gradient, static, lowest depth
 * - Mid Plane: Floral forms, micro-parallax, medium depth  
 * - Front Plane: Near-transparent, receives card shadows
 * 
 * Design goal: User should feel INSIDE an environment, not looking at wallpaper.
 */

export function BackgroundSystem() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className="fixed inset-0 overflow-hidden pointer-events-none"
            style={{ zIndex: -1 }}
        >
            {/* ═══════════════════════════════════════════════════════════════
                LAYER 1: BACK PLANE (Static, lowest depth)
                Soft blush → cream gradient, very low contrast
            ═══════════════════════════════════════════════════════════════ */}
            <div
                className="absolute inset-0"
                style={{
                    background: `
                        linear-gradient(180deg, 
                            #FDF4F5 0%, 
                            #FAE9EC 35%,
                            #FFF8F6 65%,
                            #FDF4F5 100%
                        )
                    `,
                }}
            />

            {/* ═══════════════════════════════════════════════════════════════
                LAYER 2: MID PLANE (Floral depth field + lavender tint)
                Abstract petal-like forms, 3-5% opacity, slow parallax
            ═══════════════════════════════════════════════════════════════ */}

            {/* Lavender environmental wash */}
            <div
                className="absolute inset-0"
                style={{
                    background: `
                        radial-gradient(ellipse 120% 80% at 25% 30%, 
                            rgba(232, 224, 240, 0.15) 0%, 
                            transparent 60%
                        ),
                        radial-gradient(ellipse 100% 70% at 75% 70%, 
                            rgba(232, 224, 240, 0.12) 0%, 
                            transparent 55%
                        )
                    `,
                }}
            />

            {/* Abstract floral form 1 - Top left, asymmetric */}
            <motion.div
                className="absolute"
                style={{
                    top: '-15%',
                    left: '-10%',
                    width: '60vw',
                    height: '60vh',
                    y: scrollY * 0.02, // Very slow parallax
                }}
            >
                <svg
                    viewBox="0 0 400 400"
                    className="w-full h-full"
                    style={{ filter: 'blur(80px)' }}
                >
                    <ellipse
                        cx="200" cy="180" rx="150" ry="200"
                        fill="#F5D5E0"
                        opacity="0.04"
                        transform="rotate(-15 200 200)"
                    />
                    <ellipse
                        cx="140" cy="220" rx="120" ry="160"
                        fill="#E8E0F0"
                        opacity="0.035"
                        transform="rotate(10 200 200)"
                    />
                </svg>
            </motion.div>

            {/* Abstract floral form 2 - Bottom right, larger */}
            <motion.div
                className="absolute"
                style={{
                    bottom: '-20%',
                    right: '-15%',
                    width: '70vw',
                    height: '65vh',
                    y: scrollY * 0.015,
                }}
            >
                <svg
                    viewBox="0 0 400 400"
                    className="w-full h-full"
                    style={{ filter: 'blur(100px)' }}
                >
                    <ellipse
                        cx="200" cy="200" rx="180" ry="220"
                        fill="#E8E0F0"
                        opacity="0.045"
                        transform="rotate(25 200 200)"
                    />
                    <ellipse
                        cx="280" cy="160" rx="130" ry="180"
                        fill="#F5D5E0"
                        opacity="0.035"
                        transform="rotate(-20 200 200)"
                    />
                </svg>
            </motion.div>

            {/* Abstract floral form 3 - Center subtle accent */}
            <motion.div
                className="absolute top-1/2 left-1/2"
                style={{
                    width: '50vw',
                    height: '40vh',
                    x: '-50%',
                    y: `calc(-50% + ${scrollY * 0.01}px)`,
                }}
            >
                <svg
                    viewBox="0 0 400 300"
                    className="w-full h-full"
                    style={{ filter: 'blur(120px)' }}
                >
                    <ellipse
                        cx="200" cy="150" rx="200" ry="120"
                        fill="#E8B4B8"
                        opacity="0.025"
                    />
                </svg>
            </motion.div>

            {/* ═══════════════════════════════════════════════════════════════
                LAYER 3: FRONT PLANE (Shadow receiver, near-transparent)
                Helps embed UI elements into space
            ═══════════════════════════════════════════════════════════════ */}
            <div
                className="absolute inset-0"
                style={{
                    background: `
                        radial-gradient(ellipse 80% 60% at 50% 50%, 
                            transparent 0%, 
                            rgba(253, 244, 245, 0.3) 100%
                        )
                    `,
                }}
            />

            {/* ═══════════════════════════════════════════════════════════════
                LAYER 4: MICRO-NOISE TEXTURE
                Ultra-fine, 2-3% opacity, breaks gradient perfection
            ═══════════════════════════════════════════════════════════════ */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                    opacity: 0.02,
                    mixBlendMode: 'overlay',
                }}
            />

            {/* ═══════════════════════════════════════════════════════════════
                LAYER 5: ATMOSPHERIC LIFE (Very subtle)
                1-2 massive light blobs, opacity under 4%, ultra slow drift
            ═══════════════════════════════════════════════════════════════ */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    top: '20%',
                    left: '30%',
                    width: '40vw',
                    height: '40vw',
                    background: 'radial-gradient(circle, rgba(255,250,248,0.25) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                }}
                animate={{
                    x: [0, 15, 0],
                    y: [0, 10, 0],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            <motion.div
                className="absolute rounded-full"
                style={{
                    bottom: '25%',
                    right: '20%',
                    width: '35vw',
                    height: '35vw',
                    background: 'radial-gradient(circle, rgba(232,224,240,0.2) 0%, transparent 65%)',
                    filter: 'blur(70px)',
                }}
                animate={{
                    x: [0, -12, 0],
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
        </div>
    );
}
