import { RefObject, useEffect, useState } from "react";

export function useVideoTime(
    videoRef: RefObject<HTMLVideoElement>
) {
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        let raf: number;

        const loop = () => {
            setTime(video.currentTime);
            raf = requestAnimationFrame(loop);
        };

        const onMeta = () => {
            setDuration(video.duration);
        };

        video.addEventListener("loadedmetadata", onMeta);

        raf = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(raf);
            video.removeEventListener("loadedmetadata", onMeta);
        };
    }, [videoRef]);

    return {
        time,
        duration,
    };
}