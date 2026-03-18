'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music } from 'lucide-react';

interface AmbientPreset {
    title: string;
    artist: string;
    freqs: number[];
    filterFreq: number;
    tempo: number;
}

const PRESETS: AmbientPreset[] = [
    { title: 'Gentle Morning', artist: 'Ambient', freqs: [130.81, 164.81, 196.00, 261.63], filterFreq: 800, tempo: 0.1 },
    { title: 'Moonlit Dreams', artist: 'Ambient', freqs: [146.83, 174.61, 220.00, 293.66], filterFreq: 600, tempo: 0.08 },
    { title: 'Warm Embrace', artist: 'Ambient', freqs: [123.47, 155.56, 185.00, 246.94], filterFreq: 700, tempo: 0.12 },
    { title: 'Starlit Sky', artist: 'Ambient', freqs: [164.81, 196.00, 246.94, 329.63], filterFreq: 900, tempo: 0.06 },
    { title: 'Soft Petals', artist: 'Ambient', freqs: [138.59, 174.61, 207.65, 277.18], filterFreq: 750, tempo: 0.09 },
];

export function MusicPlayer() {
    const [currentTrack, setCurrentTrack] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const audioCtxRef = useRef<AudioContext | null>(null);
    const gainRef = useRef<GainNode | null>(null);
    const oscillatorsRef = useRef<OscillatorNode[]>([]);
    const lfoRef = useRef<OscillatorNode | null>(null);
    const filterRef = useRef<BiquadFilterNode | null>(null);
    const mutedRef = useRef(isMuted);

    useEffect(() => { mutedRef.current = isMuted; }, [isMuted]);

    const stopAudio = useCallback(() => {
        oscillatorsRef.current.forEach(osc => {
            try { osc.stop(); } catch { /* already stopped */ }
        });
        oscillatorsRef.current = [];
        if (lfoRef.current) {
            try { lfoRef.current.stop(); } catch { /* already stopped */ }
            lfoRef.current = null;
        }
    }, []);

    const startAudio = useCallback((presetIndex: number) => {
        if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioContext();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume();

        stopAudio();

        const preset = PRESETS[presetIndex];

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(mutedRef.current ? 0 : 0.15, ctx.currentTime);
        masterGain.connect(ctx.destination);
        gainRef.current = masterGain;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(preset.filterFreq, ctx.currentTime);
        filter.Q.setValueAtTime(1, ctx.currentTime);
        filter.connect(masterGain);
        filterRef.current = filter;

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(preset.tempo, ctx.currentTime);
        lfo.type = 'sine';
        lfoGain.gain.setValueAtTime(0.03, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(masterGain.gain);
        lfo.start();
        lfoRef.current = lfo;

        const oscs: OscillatorNode[] = [];
        preset.freqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            osc.type = i % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            osc.detune.setValueAtTime((i - 1.5) * 8, ctx.currentTime);

            const oscGain = ctx.createGain();
            oscGain.gain.setValueAtTime(0, ctx.currentTime);
            oscGain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 2 + i * 0.5);

            osc.connect(oscGain);
            oscGain.connect(filter);
            osc.start();
            oscs.push(osc);
        });
        oscillatorsRef.current = oscs;
    }, [stopAudio]);

    useEffect(() => {
        return () => {
            stopAudio();
            if (audioCtxRef.current) audioCtxRef.current.close();
        };
    }, [stopAudio]);

    const togglePlay = () => {
        if (isPlaying) {
            stopAudio();
            setIsPlaying(false);
        } else {
            startAudio(currentTrack);
            setIsPlaying(true);
        }
    };

    const toggleMute = () => {
        const newMuted = !isMuted;
        setIsMuted(newMuted);
        if (gainRef.current && audioCtxRef.current) {
            gainRef.current.gain.linearRampToValueAtTime(
                newMuted ? 0 : 0.15,
                audioCtxRef.current.currentTime + 0.3
            );
        }
    };

    const switchTrack = (newIndex: number) => {
        setCurrentTrack(newIndex);
        if (isPlaying) {
            stopAudio();
            setTimeout(() => startAudio(newIndex), 100);
        }
    };

    const prevTrack = () => switchTrack(currentTrack === 0 ? PRESETS.length - 1 : currentTrack - 1);
    const nextTrack = () => switchTrack(currentTrack === PRESETS.length - 1 ? 0 : currentTrack + 1);

    const track = PRESETS[currentTrack];

    return (
        <div className="fixed bottom-6 left-6 z-40">
            <AnimatePresence mode="wait">
                {isExpanded ? (
                    <motion.div
                        key="expanded"
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="glass rounded-2xl p-4 w-72 shadow-xl"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0 ${isPlaying ? 'animate-vinyl' : ''}`}>
                                <Music size={16} className="text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-foreground truncate">{track.title}</p>
                                <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                            </div>
                            <button onClick={() => setIsExpanded(false)} className="text-muted-foreground hover:text-foreground text-xs p-1">✕</button>
                        </div>

                        <div className="flex items-end gap-0.5 h-4 mb-3 px-1">
                            {[...Array(20)].map((_, i) => (
                                <div key={i} className="flex-1 rounded-full bg-gradient-to-t from-primary/40 to-accent/40 transition-all duration-300"
                                    style={{ height: isPlaying ? `${Math.random() * 80 + 20}%` : '15%' }} />
                            ))}
                        </div>

                        <div className="flex items-center justify-between">
                            <button onClick={toggleMute} className="p-2 rounded-lg hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-foreground">
                                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                            </button>
                            <div className="flex items-center gap-1">
                                <button onClick={prevTrack} className="p-2 rounded-lg hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-foreground">
                                    <SkipBack size={14} />
                                </button>
                                <button onClick={togglePlay} className="p-3 rounded-full bg-foreground text-background hover:scale-105 transition-transform">
                                    {isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
                                </button>
                                <button onClick={nextTrack} className="p-2 rounded-lg hover:bg-foreground/5 transition-colors text-muted-foreground hover:text-foreground">
                                    <SkipForward size={14} />
                                </button>
                            </div>
                            <span className="text-xs text-muted-foreground/60 w-6 text-center">{currentTrack + 1}/{PRESETS.length}</span>
                        </div>
                    </motion.div>
                ) : (
                    <motion.button
                        key="collapsed"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setIsExpanded(true)}
                        className={`p-4 rounded-full glass shadow-lg hover:scale-110 transition-transform ${isPlaying ? 'animate-glow' : ''}`}
                    >
                        <Music size={20} className="text-foreground" />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
