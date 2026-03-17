import { act, renderHook } from "@testing-library/react";
import { usePlayerControls } from "./usePlayerControls";

describe("usePlayerControls", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("tracks play and pause events", () => {
        const video = document.createElement("video");
        const ref = { current: video } as React.RefObject<HTMLVideoElement>;

        const { result } = renderHook(() => usePlayerControls(ref));

        expect(result.current.playing).toBe(false);

        act(() => {
            video.dispatchEvent(new Event("play"));
        });

        expect(result.current.playing).toBe(true);

        act(() => {
            video.dispatchEvent(new Event("pause"));
        });

        expect(result.current.playing).toBe(false);
    });

    it("toggles playback and clamps seek", async () => {
        const video = document.createElement("video");
        const ref = { current: video } as React.RefObject<HTMLVideoElement>;

        let paused = true;
        Object.defineProperty(video, "paused", {
            configurable: true,
            get: () => paused,
        });

        Object.defineProperty(video, "duration", {
            configurable: true,
            value: 20,
        });

        Object.defineProperty(video, "currentTime", {
            configurable: true,
            writable: true,
            value: 0,
        });

        const playSpy = vi
            .spyOn(video, "play")
            .mockImplementation(async () => {
                paused = false;
                video.dispatchEvent(new Event("play"));
            });

        const pauseSpy = vi.spyOn(video, "pause").mockImplementation(() => {
            paused = true;
            video.dispatchEvent(new Event("pause"));
        });

        const { result } = renderHook(() => usePlayerControls(ref));

        await act(async () => {
            await result.current.togglePlay();
        });

        expect(playSpy).toHaveBeenCalled();
        expect(result.current.playing).toBe(true);

        act(() => {
            result.current.seek(999);
        });

        expect(video.currentTime).toBe(20);

        await act(async () => {
            await result.current.togglePlay();
        });

        expect(pauseSpy).toHaveBeenCalled();
        expect(result.current.playing).toBe(false);

        act(() => {
            result.current.seek(-10);
        });

        expect(video.currentTime).toBe(0);
    });
});
