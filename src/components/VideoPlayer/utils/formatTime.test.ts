import { formatTime } from "./formatTime";

describe("formatTime", () => {
    it("formats seconds into mm:ss", () => {
        expect(formatTime(0)).toBe("0:00");
        expect(formatTime(65)).toBe("1:05");
        expect(formatTime(348)).toBe("5:48");
    });

    it("formats long durations into h:mm:ss", () => {
        expect(formatTime(3600)).toBe("1:00:00");
        expect(formatTime(3930)).toBe("1:05:30");
    });

    it("falls back for invalid time values", () => {
        expect(formatTime(Number.NaN)).toBe("0:00");
        expect(formatTime(-3)).toBe("0:00");
    });
});
