import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import SprintTimer from "./SprintTimer";

interface HeaderProps {
  config: {
    startDate: string;
    endDate: string;
  };
}

export default function Header({ config }: HeaderProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (date: Date) => {
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour12: false, hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="flex items-center justify-between bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-4 mt-4 mx-4 relative min-h-20">
      {/* Title Section */}
      <div className="flex items-center gap-4">
        <Trophy className="w-8 h-8 text-[#00f0ff]" />
        <h1 className="text-3xl font-extrabold font-display tracking-wider bg-gradient-to-r from-[#00f0ff] via-[#ff00ff] to-[#ffae00] text-transparent bg-clip-text">
          SPRINT DASHBOARD 2026
        </h1>
      </div>

      {/* Timer Section - Centered if possible, but flex-1 to push date to right */}
      <div className="flex-1 flex justify-center transform scale-110">
        <SprintTimer startDate={config.startDate} endDate={config.endDate} />
      </div>

      {/* Date/Time Section */}
      <div className="flex items-center gap-8">
        <div className="text-right">
          <div className="text-[12px] text-gray-500 font-bold tracking-widest uppercase mb-1">Date</div>
          <div className="text-2xl font-bold font-sans tracking-wide text-white">{formatDate(time)}</div>
        </div>

        <div className="text-right">
          <div className="text-[12px] text-gray-500 font-bold tracking-widest uppercase mb-1">Time</div>
          <div className="text-2xl font-bold font-sans tracking-wide text-white">{formatTime(time)}</div>
        </div>

        <div className="flex items-center gap-3 bg-[#ff2a2a] px-6 py-2.5 rounded-full animate-pulse ml-4">
          <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
          <span className="font-bold text-sm tracking-[0.2em]">LIVE</span>
        </div>
      </div>
    </div>
  );
}
