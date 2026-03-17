import { RefObject, useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import { Level } from "@/components/VideoPlayer/types.ts";

export function useHls(
    videoRef: RefObject<HTMLVideoElement>,
    url: string
) {
    const hlsRef = useRef<Hls | null>(null);
    const networkRecoveryAttemptsRef = useRef(0);
    const mediaRecoveryAttemptsRef = useRef(0);

    const [levels, setLevels] = useState<Level[]>([]);
    const [currentLevel, setCurrentLevel] = useState(-1);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (Hls.isSupported()) {
            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: true,
            });

            setError(null);
            networkRecoveryAttemptsRef.current = 0;
            mediaRecoveryAttemptsRef.current = 0;

            hlsRef.current = hls;

            hls.loadSource(url);
            hls.attachMedia(video);

            hls.on(Hls.Events.MANIFEST_PARSED, (_, data) => {
                const parsedLevels = data.levels.map((l, i) => ({
                    height: l.height,
                    index: i,
                }));

                setLevels(parsedLevels);
                setError(null);
            });

            hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
                setCurrentLevel(data.level);
            });

            hls.on(Hls.Events.ERROR, (_, data) => {
                if (!data.fatal) return;

                if (
                    data.type === Hls.ErrorTypes.NETWORK_ERROR &&
                    networkRecoveryAttemptsRef.current < 2
                ) {
                    networkRecoveryAttemptsRef.current += 1;
                    hls.startLoad();
                    setError("Network issue, reconnecting...");
                    return;
                }

                if (
                    data.type === Hls.ErrorTypes.MEDIA_ERROR &&
                    mediaRecoveryAttemptsRef.current < 2
                ) {
                    mediaRecoveryAttemptsRef.current += 1;
                    hls.recoverMediaError();
                    setError("Media issue, recovering...");
                    return;
                }

                setError(data.details || "Fatal HLS playback error");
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
        error,
    };
}