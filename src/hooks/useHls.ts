import { RefObject, useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Level } from "@/components/VideoPlayer/types.ts";

export function useHls(
    videoRef: RefObject<HTMLVideoElement>,
    url: string
) {
    const hlsRef = useRef<Hls | null>(null);

    const [levels, setLevels] = useState<Level[]>([]);
    const [currentLevel, setCurrentLevel] = useState(-1);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (Hls.isSupported()) {
            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true,
            });

            hlsRef.current = hls;

            hls.loadSource(url);
            hls.attachMedia(video);

            hls.on(Hls.Events.MANIFEST_PARSED, (_, data) => {
                const levels = data.levels.map((l, i) => ({
                    height: l.height,
                    index: i,
                }));

                setLevels(levels);
            });

            hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
                setCurrentLevel(data.level);
            });

            return () => {
                hls.destroy();
            };
        }

        if (video.canPlayType("application/vnd.apple.mpegurl")) {
            video.src = url;
        }
    }, [videoRef, url]);

    const setResolution = (index: number) => {
        if (!hlsRef.current) return;

        hlsRef.current.currentLevel = index;
    };

    return {
        levels,
        currentLevel,
        setResolution,
    };
}