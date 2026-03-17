import { act, renderHook } from "@testing-library/react";
import { useVideoTime } from "./useVideoTime";

describe("useVideoTime", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("updates duration from metadata and throttles time updates", () => {
        const video = document.createElement("video");
        const ref = { current: video } as React.RefObject<HTMLVideoElement>;

        Object.defineProperty(video, "duration", {
            configurable: true,
            writable: true,
            value: 120,
        });

        Object.defineProperty(video, "currentTime", {
            configurable: true,
            writable: true,
            value: 0,
        });

        let rafCallback: FrameRequestCallback | null = null;

        vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
            rafCallback = cb;
            return 1;
        });

        vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});

        const { result } = renderHook(() => useVideoTime(ref, 8));

        act(() => {
            video.dispatchEvent(new Event("loadedmetadata"));
        });

        expect(result.current.duration).toBe(120);

        act(() => {
            video.currentTime = 2;
            rafCallback?.(50);
        });

        expect(result.current.time).toBe(0);

        act(() => {
            video.currentTime = 3;
            rafCallback?.(140);
        });

        expect(result.current.time).toBe(3);
    });
});
