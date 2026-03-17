import { RefObject, useEffect, useState } from "react";

export function useVideoTime(
    videoRef: RefObject<HTMLVideoElement>,
    updatesPerSecond = 8
) {
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        let raf: number;
        let lastUpdateAt = 0;
        const frameInterval = 1000 / Math.max(1, updatesPerSecond);

        const loop = (now: number) => {
            if (now - lastUpdateAt >= frameInterval) {
                setTime(video.currentTime);
                lastUpdateAt = now;
            }

            raf = requestAnimationFrame(loop);
        };

        const onMeta = () => {
            if (Number.isFinite(video.duration)) {
                setDuration(video.duration);
            }
        };

        const onDurationChange = () => {
            if (Number.isFinite(video.duration)) {
                setDuration(video.duration);
            }
        };

        video.addEventListener("loadedmetadata", onMeta);
        video.addEventListener("durationchange", onDurationChange);

        raf = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(raf);
            video.removeEventListener("loadedmetadata", onMeta);
            video.removeEventListener("durationchange", onDurationChange);
        };
    }, [videoRef, updatesPerSecond]);

    return {
        time,
        duration,
    };
}