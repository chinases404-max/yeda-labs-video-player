import { RefObject, useState } from "react";
import { Chapter, TooltipState } from "@/components/VideoPlayer/types.ts";
import { getChapterByTime } from "@/components/VideoPlayer/utils/chapterUtils.ts";
import { getTimelinePosition } from "@/components/VideoPlayer/utils/timelineMath.ts";

export function useTimeline(
    chapters: Chapter[],
    duration: number,
    timelineRef: RefObject<HTMLDivElement>
) {
    const [tooltip, setTooltip] = useState<TooltipState>({
        visible: false,
        left: 0,
        time: 0,
        chapter: "",
    });

    const handleHover = (e: React.MouseEvent) => {
        const rect = timelineRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0 || duration <= 0) return;

        const { left, time } = getTimelinePosition({
            clientX: e.clientX,
            rect,
            duration,
        });

        const chapter = getChapterByTime(chapters, time);

        setTooltip({
            visible: true,
            left,
            time,
            chapter: chapter?.title || "",
        });
    };

    return {
        tooltip,
        setTooltip,
        handleHover,
    };
}