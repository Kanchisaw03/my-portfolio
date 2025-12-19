import { motion } from 'framer-motion';

export function FloralRing() {
    // Generate floral decorations around the ring
    const florals = Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30) * (Math.PI / 180);
        const radius = 140;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const size = 18 + Math.random() * 10;
        const delay = i * 0.08;

        return { x, y, size, delay, rotation: angle * (180 / Math.PI) };
    });

    return (
        <div className="relative w-80 h-80 flex items-center justify-center">
            {/* Outer ambient glow - very soft */}
            <div
                className="absolute w-96 h-96 rounded-full blur-3xl opacity-60"
                style={{
                    background: 'radial-gradient(circle, rgba(245, 213, 224, 0.4) 0%, rgba(232, 224, 240, 0.2) 50%, transparent 70%)',
                }}
            />

            {/* Main outer ring with smooth gradient */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
                className="absolute w-72 h-72 rounded-full"
                style={{
                    background: `
            radial-gradient(circle at 30% 30%, rgba(255, 245, 238, 0.6) 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(232, 224, 240, 0.5) 0%, transparent 50%),
            linear-gradient(135deg, 
              rgba(245, 213, 224, 0.4) 0%, 
              rgba(250, 221, 225, 0.35) 25%, 
              rgba(232, 224, 240, 0.35) 50%, 
              rgba(255, 245, 238, 0.4) 75%, 
              rgba(245, 213, 224, 0.4) 100%
            )
          `,
                    boxShadow: `
            0 0 60px rgba(245, 213, 224, 0.3),
            0 0 100px rgba(232, 224, 240, 0.2),
            inset 0 0 60px rgba(255, 255, 255, 0.5)
          `,
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                }}
            />

            {/* Middle ring with soft blend */}
            <div
                className="absolute w-60 h-60 rounded-full"
                style={{
                    background: `
            radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.7) 0%, transparent 60%),
            linear-gradient(180deg, 
              rgba(250, 221, 225, 0.3) 0%, 
              rgba(255, 248, 248, 0.4) 50%, 
              rgba(232, 224, 240, 0.3) 100%
            )
          `,
                    boxShadow: 'inset 0 0 40px rgba(245, 213, 224, 0.15)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                }}
            />

            {/* Inner ring - softest, most centered */}
            <div
                className="absolute w-48 h-48 rounded-full"
                style={{
                    background: `
            radial-gradient(circle at 50% 50%, 
              rgba(255, 255, 255, 0.9) 0%, 
              rgba(255, 248, 248, 0.8) 40%, 
              rgba(250, 221, 225, 0.4) 70%, 
              rgba(245, 213, 224, 0.3) 100%
            )
          `,
                    boxShadow: 'inset 0 0 30px rgba(255, 255, 255, 0.6)',
                }}
            />

            {/* Floral decorations */}
            {florals.map((floral, i) => (
                <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: floral.delay, duration: 0.5, ease: 'easeOut' }}
                    className="absolute"
                    style={{
                        left: `calc(50% + ${floral.x}px - ${floral.size / 2}px)`,
                        top: `calc(50% + ${floral.y}px - ${floral.size / 2}px)`,
                    }}
                >
                    <svg
                        width={floral.size}
                        height={floral.size}
                        viewBox="0 0 24 24"
                        style={{ transform: `rotate(${floral.rotation}deg)` }}
                    >
                        {/* Gradient definitions for soft petals */}
                        <defs>
                            <radialGradient id={`petal-${i}`} cx="50%" cy="30%" r="70%">
                                <stop offset="0%" stopColor="#FFF5EE" stopOpacity="0.9" />
                                <stop offset="50%" stopColor="#F5D5E0" stopOpacity="0.7" />
                                <stop offset="100%" stopColor="#E8B4B8" stopOpacity="0.5" />
                            </radialGradient>
                            <radialGradient id={`center-${i}`} cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#FADDE1" stopOpacity="1" />
                                <stop offset="100%" stopColor="#E8B4B8" stopOpacity="0.8" />
                            </radialGradient>
                        </defs>
                        {/* Five-petal flower with smooth gradients */}
                        {[0, 72, 144, 216, 288].map((angle, j) => (
                            <ellipse
                                key={j}
                                cx="12"
                                cy="6"
                                rx="4"
                                ry="5"
                                fill={`url(#petal-${i})`}
                                transform={`rotate(${angle} 12 12)`}
                            />
                        ))}
                        <circle cx="12" cy="12" r="3" fill={`url(#center-${i})`} />
                    </svg>
                </motion.div>
            ))}

            {/* Center content area */}
            <div
                className="relative z-10 w-36 h-36 rounded-full flex items-center justify-center"
                style={{
                    background: `
            radial-gradient(circle at 50% 50%, 
              rgba(255, 255, 255, 0.95) 0%, 
              rgba(255, 248, 248, 0.9) 50%, 
              rgba(250, 221, 225, 0.7) 100%
            )
          `,
                    boxShadow: `
            0 8px 32px rgba(212, 165, 165, 0.15),
            inset 0 0 20px rgba(255, 255, 255, 0.8)
          `,
                    backdropFilter: 'blur(8px)',
                }}
            >
                <span className="text-lab-text/60 text-sm font-medium text-center leading-tight">
                    The Soft<br />Lab
                </span>
            </div>
        </div>
    );
}
