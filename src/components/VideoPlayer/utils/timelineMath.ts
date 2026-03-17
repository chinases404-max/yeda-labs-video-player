interface TimelinePositionArgs {
    clientX: number;
    rect: DOMRect;
    duration: number;
}

function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(value, max));
}

export function getTimelinePosition({
    clientX,
    rect,
    duration,
}: TimelinePositionArgs) {
    const left = clamp(clientX - rect.left, 0, rect.width);
    const ratio = rect.width > 0 ? left / rect.width : 0;
    const time = clamp(ratio * duration, 0, duration);

    return {
        left,
        ratio,
        time,
    };
}
