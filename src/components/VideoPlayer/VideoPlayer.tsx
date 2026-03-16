import { useMemo, useRef, useState, MouseEvent } from "react";

import { CHAPTERS, HLS_URL, VIDEO_DURATION } from "./constants";
import { calculateChapterWidths } from "./utils/chapterUtils";

import { useHls } from "@/hooks/useHls";
import { useVideoTime } from "@/hooks/useVideoTime";
import { usePlayerControls } from "@/hooks/usePlayerControls";
import { useTimeline } from "@/hooks/useTimeline";

import * as S from "./styled";
import Timeline from "@/components/VideoPlayer/ui/TimeLine";
import VideoElement from "@/components/VideoPlayer/ui/VideoElement";
import Tooltip from "@/components/VideoPlayer/ui/Tooltip";
import Controls from "@/components/VideoPlayer/ui/Controls";
import SettingsMenu from "@/components/VideoPlayer/ui/SettingsMenu";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { levels, currentLevel, setResolution } =
      useHls(videoRef, HLS_URL);

  const { time, duration } = useVideoTime(videoRef);

  const { playing, togglePlay, seek } =
      usePlayerControls(videoRef);

  const [showSettings, setShowSettings] = useState(false);

  const totalDuration = duration || VIDEO_DURATION;

  const chapters = useMemo(
      () => calculateChapterWidths(CHAPTERS, totalDuration),
      [totalDuration]
  );

  const { tooltip, setTooltip, handleHover } =
      useTimeline(CHAPTERS, totalDuration, timelineRef);

  const handleClick = (e: MouseEvent) => {
    const rect =
        timelineRef.current?.getBoundingClientRect();

    if (!rect || rect.width <= 0) return;

    const left = Math.max(
        0,
        Math.min(e.clientX - rect.left, rect.width)
    );

    const ratio = left / rect.width;

    seek(ratio * totalDuration);
  };

  return (
      <S.Container>
        <VideoElement
            videoRef={videoRef}
            togglePlay={togglePlay}
        />

        <S.Controls>
          <Timeline
              timelineRef={timelineRef}
              chapters={chapters}
              time={time}
              onClick={handleClick}
              onHover={handleHover}
              onLeave={() =>
                  setTooltip((t) => ({ ...t, visible: false }))
              }
          />

          {tooltip.visible && (
              <Tooltip tooltip={tooltip} />
          )}

          <Controls
              playing={playing}
              togglePlay={togglePlay}
              time={time}
              duration={totalDuration}
              onSettings={() =>
                  setShowSettings((s) => !s)
              }
          />

          {showSettings && (
              <SettingsMenu
                  levels={levels}
                  currentLevel={currentLevel}
                  setResolution={setResolution}
                  onClose={() => setShowSettings(false)}
              />
          )}
        </S.Controls>
      </S.Container>
  );
}
