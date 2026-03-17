import {
    calculateChapterWidths,
    getChapterByTime,
    getChapterProgress,
} from "./chapterUtils";

const chapters = [
    { title: "A", start: 0, end: 10 },
    { title: "B", start: 10, end: 20 },
];

describe("chapterUtils", () => {
    it("calculates chapter widths from duration", () => {
        const result = calculateChapterWidths(chapters, 20);

        expect(result[0].width).toBe(50);
        expect(result[1].width).toBe(50);
    });

    it("gets chapter by current time", () => {
        expect(getChapterByTime(chapters, 3)?.title).toBe("A");
        expect(getChapterByTime(chapters, 15)?.title).toBe("B");
        expect(getChapterByTime(chapters, 20)?.title).toBe("B");
    });

    it("computes chapter progress boundaries", () => {
        expect(getChapterProgress(chapters[0], -1)).toBe(0);
        expect(getChapterProgress(chapters[0], 5)).toBe(50);
        expect(getChapterProgress(chapters[0], 10)).toBe(100);
    });

    it("returns zero widths when duration is invalid", () => {
        const result = calculateChapterWidths(chapters, 0);

        expect(result[0].width).toBe(0);
        expect(result[1].width).toBe(0);
    });
});
