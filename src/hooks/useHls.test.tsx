import { act, renderHook } from "@testing-library/react";
import { useHls } from "./useHls";

const { mockInstances, MockHls } = vi.hoisted(() => {
    const instances: any[] = [];

    class HlsMock {
        static isSupported = vi.fn(() => true);

        static Events = {
            MANIFEST_PARSED: "MANIFEST_PARSED",
            LEVEL_SWITCHED: "LEVEL_SWITCHED",
            ERROR: "ERROR",
        };

        static ErrorTypes = {
            NETWORK_ERROR: "networkError",
            MEDIA_ERROR: "mediaError",
        };

        currentLevel = -1;
        handlers = new Map<string, (event: unknown, data: any) => void>();

        loadSource = vi.fn();
        attachMedia = vi.fn();
        on = vi.fn((event: string, callback: (event: unknown, data: any) => void) => {
            this.handlers.set(event, callback);
        });
        startLoad = vi.fn();
        recoverMediaError = vi.fn();
        destroy = vi.fn();

        constructor() {
            instances.push(this);
        }

        emit(event: string, data: any) {
            this.handlers.get(event)?.({}, data);
        }
    }

    return {
        mockInstances: instances,
        MockHls: HlsMock,
    };
});

vi.mock("hls.js", () => ({
    default: MockHls,
}));

describe("useHls", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        mockInstances.length = 0;
    });

    it("loads source and updates levels/current level", () => {
        const video = document.createElement("video");
        const ref = { current: video } as React.RefObject<HTMLVideoElement>;

        const { result } = renderHook(() => useHls(ref, "https://example.com/stream.m3u8"));

        expect(mockInstances).toHaveLength(1);
        const instance = mockInstances[0];

        expect(instance.loadSource).toHaveBeenCalledWith("https://example.com/stream.m3u8");
        expect(instance.attachMedia).toHaveBeenCalledWith(video);

        act(() => {
            instance.emit(MockHls.Events.MANIFEST_PARSED, {
                levels: [{ height: 720 }, { height: 1080 }],
            });
        });

        expect(result.current.levels).toEqual([
            { height: 720, index: 0 },
            { height: 1080, index: 1 },
        ]);

        act(() => {
            instance.emit(MockHls.Events.LEVEL_SWITCHED, { level: 1 });
        });

        expect(result.current.currentLevel).toBe(1);

        act(() => {
            result.current.setResolution(0);
        });

        expect(instance.currentLevel).toBe(0);
    });

    it("applies bounded recovery before surfacing fatal error", () => {
        const video = document.createElement("video");
        const ref = { current: video } as React.RefObject<HTMLVideoElement>;

        const { result } = renderHook(() => useHls(ref, "https://example.com/stream.m3u8"));
        const instance = mockInstances[0];

        act(() => {
            instance.emit(MockHls.Events.ERROR, {
                fatal: true,
                type: MockHls.ErrorTypes.NETWORK_ERROR,
                details: "network failure",
            });
        });

        expect(instance.startLoad).toHaveBeenCalledTimes(1);
        expect(result.current.error).toBe("Network issue detected. Reconnecting...");

        act(() => {
            instance.emit(MockHls.Events.ERROR, {
                fatal: true,
                type: MockHls.ErrorTypes.MEDIA_ERROR,
                details: "media failure",
            });
        });

        expect(instance.recoverMediaError).toHaveBeenCalledTimes(1);
        expect(result.current.error).toBe("Media issue detected. Recovering playback...");

        act(() => {
            instance.emit(MockHls.Events.ERROR, {
                fatal: true,
                type: "unknown",
                details: "fatal",
            });
        });

        expect(result.current.error).toBe("fatal");
    });
});
