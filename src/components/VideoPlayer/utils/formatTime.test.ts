import { formatTime } from "./formatTime";

describe("formatTime", () => {
    it("formats seconds into mm:ss", () => {
        expect(formatTime(0)).toBe("0:00");
        expect(formatTime(65)).toBe("1:05");
        expect(formatTime(348)).toBe("5:48");
    });
});
