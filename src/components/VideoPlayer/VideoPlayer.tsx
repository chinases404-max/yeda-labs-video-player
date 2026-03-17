import {
    MouseEvent,
    KeyboardEvent as ReactKeyboardEvent,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useReducer,
    useState,
} from "react";

import { CHAPTERS, HLS_URL, VIDEO_DURATION } from "./constants";
import * as S from "./VideoPlayer.styled";
import { VideoPlayerProps } from "./types";
import { calculateChapterWidths } from "./utils/chapterUtils";
import { getTimelinePosition } from "./utils/timelineMath";
import { initialPlayerState, playerStateReducer } from "./playerState";

import { useHls } from "@/hooks/useHls";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { useTimeline } from "@/hooks/useTimeline";
import { useVideoTime } from "@/hooks/useVideoTime";

import Controls from "@/components/VideoPlayer/ui/Controls";
import SettingsMenu from "@/components/VideoPlayer/ui/SettingsMenu";
import Timeline from "@/components/VideoPlayer/ui/TimeLine";
import Tooltip from "@/components/VideoPlayer/ui/Tooltip";
import VideoElement from "@/components/VideoPlayer/ui/VideoElement";

export default function VideoPlayer({
    src = HLS_URL,
    chapters = CHAPTERS,
    duration: fallbackDuration = VIDEO_DURATION,
    autoPlay = false,
}: VideoPlayerProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const timelineRef = useRef<HTMLDivElement>(null);
    const timeRef = useRef(0);

    const { levels, currentLevel, setResolution, error: hlsError } =
        useHls(videoRef, src);

    const { time, duration } = useVideoTime(videoRef, 8);

    const { playing, togglePlay, seek } =
        usePlayerControls(videoRef);

    const [showSettings, setShowSettings] = useState(false);
    const [playerState, dispatchPlayerState] = useReducer(
        playerStateReducer,
        initialPlayerState
    );
    const [isMuted, setIsMuted] = useState(false);

    const totalDuration = duration || fallbackDuration;
    const errorMessage = hlsError || playerState.error;

    useEffect(() => {
        timeRef.current = time;
    }, [time]);

    const chaptersWithWidth = useMemo(
        () => calculateChapterWidths(chapters, totalDuration),
        [chapters, totalDuration]
    );

    const { tooltip, setTooltip, handleHover } =
        useTimeline(chapters, totalDuration, timelineRef);

    const closeSettings = useCallback(() => {
        setShowSettings(false);
    }, []);

    const hideTooltip = useCallback(() => {
        setTooltip((t) => ({ ...t, visible: false }));
    }, [setTooltip]);

    const toggleMute = useCallback(() => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = !video.muted;
        setIsMuted(video.muted);
    }, []);

    const toggleFullscreen = useCallback(() => {
        if (document.fullscreenElement) {
            void document.exitFullscreen?.();
            return;
        }

        void containerRef.current?.requestFullscreen?.();
    }, []);

    const handleClick = (e: MouseEvent) => {
        const rect =
            timelineRef.current?.getBoundingClientRect();

        if (!rect || rect.width <= 0 || totalDuration <= 0) return;

        const { time: seekTime } = getTimelinePosition({
            clientX: e.clientX,
            rect,
            duration: totalDuration,
        });

        seek(seekTime);
    };

    const handleKeyDown = useCallback(
        (event: ReactKeyboardEvent<HTMLDivElement>) => {
            const target = event.target as HTMLElement | null;

            if (
                target?.isContentEditable ||
                target?.tagName === "INPUT" ||
                target?.tagName === "TEXTAREA" ||
                target?.tagName === "SELECT"
            ) {
                return;
            }

            const video = videoRef.current;
            if (!video) return;

            if (event.code === "Space") {
                event.preventDefault();
                void togglePlay();
                return;
            }

            if (event.code === "ArrowLeft") {
                event.preventDefault();
                seek(timeRef.current - 5);
                return;
            }

            if (event.code === "ArrowRight") {
                event.preventDefault();
                seek(timeRef.current + 5);
                return;
            }

            if (event.code === "KeyM") {
                event.preventDefault();
                video.muted = !video.muted;
                setIsMuted(video.muted);
                return;
            }

            if (event.code === "KeyF") {
                event.preventDefault();
                toggleFullscreen();
            }
        },
        [seek, toggleFullscreen, togglePlay]
    );

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const onLoadStart = () => dispatchPlayerState({ type: "loadstart" });
        const onWaiting = () => dispatchPlayerState({ type: "waiting" });
        const onCanPlay = () => dispatchPlayerState({ type: "canplay" });
        const onPlaying = () => {
            dispatchPlayerState({ type: "playing" });
        };
        const onSeeked = () => dispatchPlayerState({ type: "canplay" });
        const onError = () => {
            if (video.error) {
                dispatchPlayerState({
                    type: "error",
                    message: `Media error code: ${video.error.code}`,
                });
            } else {
                dispatchPlayerState({
                    type: "error",
                    message: "Video playback failed",
                });
            }
        };

        const onVolumeChange = () => {
            setIsMuted(video.muted);
        };

        video.addEventListener("loadstart", onLoadStart);
        video.addEventListener("waiting", onWaiting);
        video.addEventListener("canplay", onCanPlay);
        video.addEventListener("playing", onPlaying);
        video.addEventListener("seeked", onSeeked);
        video.addEventListener("error", onError);
        video.addEventListener("volumechange", onVolumeChange);

        return () => {
            video.removeEventListener("loadstart", onLoadStart);
            video.removeEventListener("waiting", onWaiting);
            video.removeEventListener("canplay", onCanPlay);
            video.removeEventListener("playing", onPlaying);
            video.removeEventListener("seeked", onSeeked);
            video.removeEventListener("error", onError);
            video.removeEventListener("volumechange", onVolumeChange);
        };
    }, [videoRef]);

    return (
        <S.Container
            ref={containerRef}
            tabIndex={0}
            aria-label="Video player"
            onKeyDown={handleKeyDown}
            onPointerDown={() => containerRef.current?.focus()}
        >
            <VideoElement
                videoRef={videoRef}
                togglePlay={togglePlay}
                autoPlay={autoPlay}
            />

            {playerState.status === "loading" && !errorMessage && (
                <S.StatusBadge>Loading...</S.StatusBadge>
            )}

            {errorMessage && (
                <S.ErrorOverlay>
                    <S.ErrorCard>
                        <S.ErrorTitle>Playback error</S.ErrorTitle>
                        <S.ErrorText>{errorMessage}</S.ErrorText>
                        <S.ShortcutHint>
                            Shortcuts: Space play/pause, Left/Right seek, M mute, F fullscreen
                        </S.ShortcutHint>
                    </S.ErrorCard>
                </S.ErrorOverlay>
            )}

            <S.Controls>
                <Timeline
                    timelineRef={timelineRef}
                    chapters={chaptersWithWidth}
                    time={time}
                    onClick={handleClick}
                    onHover={handleHover}
                    onLeave={hideTooltip}
                />

                {tooltip.visible && (
                    <Tooltip tooltip={tooltip} />
                )}

                <Controls
                    playing={playing}
                    togglePlay={togglePlay}
                    time={time}
                    duration={totalDuration}
                    muted={isMuted}
                    onMute={toggleMute}
                    onFullscreen={toggleFullscreen}
                    onSettings={() =>
                        setShowSettings((s) => !s)
                    }
                />

                {showSettings && (
                    <SettingsMenu
                        levels={levels}
                        currentLevel={currentLevel}
                        setResolution={setResolution}
                        onClose={closeSettings}
                    />
                )}
            </S.Controls>
        </S.Container>
    );
}
