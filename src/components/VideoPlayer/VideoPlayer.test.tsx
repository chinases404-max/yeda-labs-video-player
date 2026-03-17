import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import VideoPlayer from "./VideoPlayer";

const chapters = [
    { title: "A", start: 0, end: 10 },
    { title: "B", start: 10, end: 20 },
];

describe("VideoPlayer", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("opens quality settings and closes on Escape", async () => {
        render(
            <VideoPlayer
                src="https://example.com/test.m3u8"
                chapters={chapters}
                duration={20}
            />
        );

        fireEvent.click(screen.getByLabelText("Open quality settings"));
        expect(screen.getByRole("menu")).toBeInTheDocument();

        fireEvent.keyDown(window, { key: "Escape", code: "Escape" });

        await waitFor(() => {
            expect(screen.queryByRole("menu")).not.toBeInTheDocument();
        });
    });

    it("supports keyboard controls only when player is focused", async () => {
        const { container } = render(
            <VideoPlayer
                src="https://example.com/test.m3u8"
                chapters={chapters}
                duration={20}
            />
        );

        const player = screen.getByLabelText("Video player");
        const video = container.querySelector("video") as HTMLVideoElement;

        expect(video).toBeInTheDocument();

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

        Object.defineProperty(video, "muted", {
            configurable: true,
            writable: true,
            value: false,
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

        if (!("requestFullscreen" in HTMLElement.prototype)) {
            Object.defineProperty(HTMLElement.prototype, "requestFullscreen", {
                configurable: true,
                value: async () => undefined,
            });
        }

        const fullscreenSpy = vi
            .spyOn(HTMLElement.prototype, "requestFullscreen")
            .mockImplementation(async () => undefined);

        fireEvent.keyDown(window, { code: "Space" });
        expect(playSpy).not.toHaveBeenCalled();

        fireEvent.pointerDown(player);
        fireEvent.keyDown(player, { code: "Space" });

        await waitFor(() => {
            expect(playSpy).toHaveBeenCalled();
        });

        fireEvent.keyDown(player, { code: "ArrowRight" });
        expect(video.currentTime).toBe(5);

        fireEvent.keyDown(player, { code: "ArrowLeft" });
        expect(video.currentTime).toBe(0);

        fireEvent.keyDown(player, { code: "KeyM" });
        expect(video.muted).toBe(true);

        fireEvent.keyDown(player, { code: "KeyF" });
        expect(fullscreenSpy).toHaveBeenCalled();

        fireEvent.keyDown(player, { code: "Space" });
        expect(pauseSpy).toHaveBeenCalled();
    });

    it("shows loading badge and media error overlay", async () => {
        const { container } = render(
            <VideoPlayer
                src="https://example.com/test.m3u8"
                chapters={chapters}
                duration={20}
            />
        );

        const video = container.querySelector("video") as HTMLVideoElement;

        fireEvent(video, new Event("loadstart"));
        expect(screen.getByText("Loading...")).toBeInTheDocument();

        Object.defineProperty(video, "error", {
            configurable: true,
            value: { code: 3 },
        });

        fireEvent(video, new Event("error"));

        await waitFor(() => {
            expect(screen.getByText("Playback error")).toBeInTheDocument();
            expect(screen.getByText("Media error code: 3")).toBeInTheDocument();
        });
    });
});
