import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface SprintTimerProps {
    startDate: string;
    endDate: string;
}

export default function SprintTimer({ startDate, endDate }: SprintTimerProps) {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const end = endDate.includes('T') ? new Date(endDate) : new Date(`${endDate}T23:59:59`);

        const calculateTimeLeft = () => {
            const now = new Date();
            const difference = end.getTime() - now.getTime();

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft(); // Initial call

        return () => clearInterval(timer);
    }, [startDate, endDate]);

    const formatNumber = (num: number) => num.toString().padStart(2, "0");

    return (
        <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-8 mx-8">
                <div className="flex items-center gap-3 text-gray-400">
                    <Clock className="w-6 h-6 animate-pulse text-[var(--color-neon-red)]" />
                    <span className="font-bold tracking-[0.25em] text-base uppercase">Sprint Ends In</span>
                </div>

                <div className="flex gap-4">
                    {/* Days */}
                    <div className="flex flex-col items-center">
                        <div className="bg-[#1a1a20] border border-white/10 rounded-xl px-4 py-2 min-w-[70px] flex items-center justify-center">
                            <span className="text-3xl font-mono font-bold text-white font-display">{formatNumber(timeLeft.days)}</span>
                        </div>
                        <span className="text-[11px] text-gray-500 font-bold mt-1.5 tracking-widest uppercase">Days</span>
                    </div>

                    {/* Hours */}
                    <div className="flex flex-col items-center">
                        <div className="bg-[#1a1a20] border border-white/10 rounded-xl px-4 py-2 min-w-[70px] flex items-center justify-center">
                            <span className="text-3xl font-mono font-bold text-white font-display">{formatNumber(timeLeft.hours)}</span>
                        </div>
                        <span className="text-[11px] text-gray-500 font-bold mt-1.5 tracking-widest uppercase">Hours</span>
                    </div>

                    {/* Minutes */}
                    <div className="flex flex-col items-center">
                        <div className="bg-[#1a1a20] border border-white/10 rounded-xl px-4 py-2 min-w-[70px] flex items-center justify-center">
                            <span className="text-3xl font-mono font-bold text-white font-display">{formatNumber(timeLeft.minutes)}</span>
                        </div>
                        <span className="text-[11px] text-gray-500 font-bold mt-1.5 tracking-widest uppercase">Mins</span>
                    </div>

                    {/* Seconds */}
                    <div className="flex flex-col items-center">
                        <div className="bg-[#1a1a20] border border-white/10 rounded-xl px-4 py-2 min-w-[70px] flex items-center justify-center">
                            <span className="text-3xl font-mono font-bold text-white font-display">{formatNumber(timeLeft.seconds)}</span>
                        </div>
                        <span className="text-[11px] text-gray-500 font-bold mt-1.5 tracking-widest uppercase">Secs</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
