export function formatTime(time: number) {
    if (!Number.isFinite(time) || time < 0) {
        return "0:00";
    }

    const totalSeconds = Math.floor(time);
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    if (h > 0) {
        return `${h}:${m.toString().padStart(2, "0")}:${s
            .toString()
            .padStart(2, "0")}`;
    }

    return `${m}:${s.toString().padStart(2, "0")}`;
}