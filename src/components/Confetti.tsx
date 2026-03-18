'use client';

import { useEffect, useRef, useCallback } from 'react';

interface ConfettiPiece {
    x: number;
    y: number;
    w: number;
    h: number;
    color: string;
    rotation: number;
    rotationSpeed: number;
    speedX: number;
    speedY: number;
    gravity: number;
    opacity: number;
}

const COLORS = [
    '#FF9EB5', '#FFB6C8', '#C8A97E', '#89CFF0', '#C084FC',
    '#FFD700', '#FF6B9D', '#A78BFA', '#F0ABFC', '#FBBF24',
];

export function Confetti({ active }: { active: boolean }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const piecesRef = useRef<ConfettiPiece[]>([]);
    const rafRef = useRef<number>(0);

    const createPieces = useCallback(() => {
        const pieces: ConfettiPiece[] = [];
        for (let i = 0; i < 150; i++) {
            pieces.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * -window.innerHeight,
                w: Math.random() * 10 + 5,
                h: Math.random() * 6 + 3,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                speedX: (Math.random() - 0.5) * 4,
                speedY: Math.random() * 3 + 2,
                gravity: 0.05 + Math.random() * 0.05,
                opacity: 1,
            });
        }
        return pieces;
    }, []);

    useEffect(() => {
        if (!active || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        piecesRef.current = createPieces();

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            piecesRef.current.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX;
                p.speedY += p.gravity;
                p.rotation += p.rotationSpeed;
                if (p.y > canvas.height * 0.7) {
                    p.opacity -= 0.01;
                }

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });

            piecesRef.current = piecesRef.current.filter((p) => p.opacity > 0);

            if (piecesRef.current.length > 0) {
                rafRef.current = requestAnimationFrame(animate);
            }
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(rafRef.current);
    }, [active, createPieces]);

    if (!active) return null;

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-50 pointer-events-none"
            style={{ width: '100vw', height: '100vh' }}
        />
    );
}
