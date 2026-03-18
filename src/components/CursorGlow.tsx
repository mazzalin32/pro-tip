'use client';

import { useEffect, useState } from 'react';

export function CursorGlow() {
    const [pos, setPos] = useState({ x: -100, y: -100 });
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const isTouchDevice = 'ontouchstart' in window;
        if (isTouchDevice) return;

        const handleMove = (e: MouseEvent) => {
            setPos({ x: e.clientX, y: e.clientY });
            setVisible(true);
        };

        const handleLeave = () => setVisible(false);
        const handleEnter = () => setVisible(true);

        window.addEventListener('mousemove', handleMove);
        document.addEventListener('mouseleave', handleLeave);
        document.addEventListener('mouseenter', handleEnter);

        return () => {
            window.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseleave', handleLeave);
            document.removeEventListener('mouseenter', handleEnter);
        };
    }, []);

    return (
        <>
            {/* Main Glow */}
            <div
                className="fixed pointer-events-none z-50 transition-opacity duration-300 mix-blend-screen"
                style={{
                    left: pos.x - 150,
                    top: pos.y - 150,
                    width: 300,
                    height: 300,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, var(--glow) 0%, transparent 70%)',
                    opacity: visible ? 0.6 : 0,
                    transform: 'translate3d(0,0,0)',
                }}
            />
            {/* Trailing Sparkles */}
            {visible && (
                <div
                    className="fixed pointer-events-none z-50 text-xl animate-sparkle"
                    style={{
                        left: pos.x + 10,
                        top: pos.y + 10,
                        textShadow: '0 0 10px var(--glow)',
                    }}
                >
                    ✨
                </div>
            )}
        </>
    );
}
