import { Chapter } from "../types";

export function getChapterProgress(
    chapter: Chapter,
    currentTime: number
) {
    if (currentTime >= chapter.end) return 100;
    if (currentTime <= chapter.start) return 0;

    return (
        ((currentTime - chapter.start) /
            (chapter.end - chapter.start)) *
        100
    );
}

export function getChapterByTime(
    chapters: Chapter[],
    time: number
) {
    return chapters.find(
        (c) => time >= c.start && time < c.end
    );
}

export function calculateChapterWidths(
    chapters: Chapter[],
    duration: number
) {
    return chapters.map((c) => ({
        ...c,
        width: ((c.end - c.start) / duration) * 100,
    }));
}