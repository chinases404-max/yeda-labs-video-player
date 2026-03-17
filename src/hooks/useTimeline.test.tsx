import { act, renderHook } from "@testing-library/react";
import { useTimeline } from "./useTimeline";

const chapters = [
    { title: "A", start: 0, end: 10 },
    { title: "B", start: 10, end: 20 },
];

function mockRect(width: number): DOMRect {
    return {
        x: 0,
        y: 0,
        width,
        height: 10,
        top: 0,
        right: width,
        bottom: 10,
        left: 0,
        toJSON: () => ({}),
    } as DOMRect;
}

describe("useTimeline", () => {
    it("updates tooltip from hover position", () => {
        const timeline = document.createElement("div");
        vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(mockRect(100));

        const timelineRef = {
            current: timeline,
        } as React.RefObject<HTMLDivElement>;

        const { result } = renderHook(() =>
            useTimeline(chapters, 20, timelineRef)
        );

        act(() => {
            result.current.handleHover({ clientX: 50 } as React.MouseEvent);
        });

        expect(result.current.tooltip.visible).toBe(true);
        expect(result.current.tooltip.time).toBe(10);
        expect(result.current.tooltip.chapter).toBe("B");
    });

    it("clamps hover time at timeline bounds", () => {
        const timeline = document.createElement("div");
        vi.spyOn(timeline, "getBoundingClientRect").mockReturnValue(mockRect(100));

        const timelineRef = {
            current: timeline,
        } as React.RefObject<HTMLDivElement>;

        const { result } = renderHook(() =>
            useTimeline(chapters, 20, timelineRef)
        );

        act(() => {
            result.current.handleHover({ clientX: -20 } as React.MouseEvent);
        });

        expect(result.current.tooltip.time).toBe(0);
    });
});
