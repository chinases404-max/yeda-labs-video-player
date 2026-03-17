import {
    initialPlayerState,
    playerStateReducer,
} from "./playerState";

describe("playerStateReducer", () => {
    it("transitions through loading, ready and playing states", () => {
        const loading = playerStateReducer(initialPlayerState, {
            type: "loadstart",
        });
        expect(loading.status).toBe("loading");

        const ready = playerStateReducer(loading, {
            type: "canplay",
        });
        expect(ready.status).toBe("ready");

        const playing = playerStateReducer(ready, {
            type: "playing",
        });
        expect(playing.status).toBe("playing");
        expect(playing.error).toBeNull();
    });

    it("handles error and reset transitions", () => {
        const errored = playerStateReducer(initialPlayerState, {
            type: "error",
            message: "boom",
        });

        expect(errored.status).toBe("error");
        expect(errored.error).toBe("boom");

        const reset = playerStateReducer(errored, {
            type: "resetError",
        });

        expect(reset.status).toBe("ready");
        expect(reset.error).toBeNull();
    });
});
