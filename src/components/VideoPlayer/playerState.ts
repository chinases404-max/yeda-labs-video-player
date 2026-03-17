export type PlayerStatus = "idle" | "loading" | "ready" | "playing" | "error";

export interface PlayerState {
    status: PlayerStatus;
    error: string | null;
}

export type PlayerAction =
    | { type: "loadstart" }
    | { type: "waiting" }
    | { type: "canplay" }
    | { type: "playing" }
    | { type: "error"; message: string }
    | { type: "resetError" };

export const initialPlayerState: PlayerState = {
    status: "idle",
    error: null,
};

export function playerStateReducer(
    state: PlayerState,
    action: PlayerAction
): PlayerState {
    switch (action.type) {
        case "loadstart":
        case "waiting":
            return {
                ...state,
                status: "loading",
            };

        case "canplay":
            return {
                ...state,
                status: "ready",
            };

        case "playing":
            return {
                status: "playing",
                error: null,
            };

        case "error":
            return {
                status: "error",
                error: action.message,
            };

        case "resetError":
            return {
                ...state,
                error: null,
                status: state.status === "error" ? "ready" : state.status,
            };

        default:
            return state;
    }
}
