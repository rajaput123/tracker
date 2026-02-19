import React, { useState, useEffect } from "react";
import TeamPerformanceCard from "./TeamPerformanceCard";
import QualityMetricsCard from "./QualityMetricsCard";
import ModuleStatusCard from "./ModuleStatusCard";
import DevStreamCard from "./DevStreamCard";
import TimelineCard from "./TimelineCard";
import WebPerformancePage from "./WebPerformancePage";
import MobilePerformancePage from "./MobilePerformancePage";

interface DashboardCarouselProps {
    config: {
        target: number;
        completed: number;
        apisCompleted: number;
        apisTotal: number;
        startDate: string;
        endDate: string;
        leaderboard: Array<{ name: string; modules: number }>;
    };
    modules: any[];
    contributors: {
        frontend: Array<{
            name: string;
            applicationName?: string;
            modules: number[];
            modulesCompleted: number;
            platform?: 'web' | 'mobile';
            onTimeDelivery: number;
            performanceScore: number;
        }>;
        backend: Array<{
            name: string;
            applicationName?: string;
            modules: number[];
            modulesCompleted: number;
            platform?: 'web' | 'mobile';
            apis: number;
            onTimeDelivery: number;
            performanceScore: number;
        }>;
    };
    onPageChange?: (currentIndex: number) => void;
}

export default function DashboardCarousel({ config, modules, contributors, onPageChange }: DashboardCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const carouselRef = React.useRef<HTMLDivElement>(null);

    const handleNext = () => {
        setCurrentIndex((prev) => prev + 1);
    };

    // Full carousel with Web and Mobile performance pages
    const components = [
        <TeamPerformanceCard className="w-full h-full shrink-0" config={config} />,
        <QualityMetricsCard className="w-full h-full shrink-0" modules={modules} config={config} />,
        <ModuleStatusCard className="w-full h-full shrink-0" modules={modules} />,
        <DevStreamCard className="w-full h-full shrink-0" modules={modules} />,
        <TimelineCard className="w-full h-full shrink-0" config={config} />,
        <WebPerformancePage className="w-full h-full shrink-0" contributors={contributors} />,
        <MobilePerformancePage className="w-full h-full shrink-0" contributors={contributors} />,
    ];

    // Notify parent of page changes
    useEffect(() => {
        if (onPageChange) {
            const actualIndex = currentIndex % components.length;
            onPageChange(actualIndex);
        }
    }, [currentIndex, onPageChange, components.length]);

    // Duplicate for infinite scroll effect
    const extendedComponents = [...components, ...components];

    // Auto-rotation only when not paused
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            handleNext();
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, [currentIndex, isPaused]);

    // Pause on hover/touch, resume when mouse leaves or touch ends
    useEffect(() => {
        const carouselElement = carouselRef.current;
        if (!carouselElement) return;

        const handleMouseEnter = () => {
            setIsPaused(true);
        };

        const handleMouseLeave = () => {
            setIsPaused(false);
        };

        const handleTouchStart = () => {
            setIsPaused(true);
        };

        const handleTouchEnd = () => {
            // Small delay before resuming to prevent immediate restart
            setTimeout(() => {
                setIsPaused(false);
            }, 100);
        };

        carouselElement.addEventListener('mouseenter', handleMouseEnter);
        carouselElement.addEventListener('mouseleave', handleMouseLeave);
        carouselElement.addEventListener('touchstart', handleTouchStart);
        carouselElement.addEventListener('touchend', handleTouchEnd);

        return () => {
            carouselElement.removeEventListener('mouseenter', handleMouseEnter);
            carouselElement.removeEventListener('mouseleave', handleMouseLeave);
            carouselElement.removeEventListener('touchstart', handleTouchStart);
            carouselElement.removeEventListener('touchend', handleTouchEnd);
        };
    }, []);

    const handleTransitionEnd = () => {
        if (currentIndex >= components.length) {
            setIsTransitioning(false);
            setCurrentIndex(currentIndex % components.length);
        }
    };

    useEffect(() => {
        if (!isTransitioning) {
            const timer = setTimeout(() => {
                setIsTransitioning(true);
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [isTransitioning]);


    return (
        <div
            ref={carouselRef}
            className="w-full h-full overflow-hidden relative flex flex-col justify-center"
        >
            <div
                className="flex h-full items-center"
                style={{
                    transform: `translateX(-${currentIndex * 100}%)`,
                    transition: isTransitioning ? 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)' : 'none'
                }}
                onTransitionEnd={handleTransitionEnd}
            >
                {extendedComponents.map((component, index) => (
                    <div
                        key={index}
                        className="w-full shrink-0 h-full p-4"
                    >
                        {component}
                    </div>
                ))}
            </div>

            {/* Progress Indicators */}
            <div className="absolute bottom-4 left-0 w-full flex justify-center gap-6 z-50 pointer-events-none">
                {components.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-2 rounded-full transition-all duration-300 ${(currentIndex % components.length) === idx
                            ? "w-16 bg-[var(--color-neon-cyan)]"
                            : "w-4 bg-gray-600"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
