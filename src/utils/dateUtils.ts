// Native date manipulation


// Note: Using native Date for now to avoid extra dependency unless needed, 
// but user mentioned date-fns or similar might be useful. 
// Actually I'll use native calculation to avoid installing date-fns if not already. 
// Plan didn't explicitly say install date-fns, but I can use native JS.

export const getDaysPassed = (startDate: string): number => {
    const start = new Date(startDate);
    const now = new Date();
    if (!isValidDate(start)) return 0;

    // Set to start of day for accurate day calculation
    start.setHours(0, 0, 0, 0);
    const current = new Date(now);
    current.setHours(0, 0, 0, 0);

    const diffTime = current.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays); // Minimum 0
};

export const getDaysLeft = (endDate: string): number => {
    const end = new Date(endDate);
    const now = new Date();
    if (!isValidDate(end)) return 0;

    end.setHours(23, 59, 59, 999); // End calculation at end of day
    const current = new Date(now);

    const diffTime = end.getTime() - current.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
};

export const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
};

export const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
};

const isValidDate = (d: Date) => d instanceof Date && !isNaN(d.getTime());
