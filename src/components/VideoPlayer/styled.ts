import styled from "styled-components";

export const Container = styled.div`
    position: relative;
    width: min(1040px, 100%);
    aspect-ratio: 16 / 9;
    border-radius: 24px;
    overflow: hidden;
    background:
        radial-gradient(circle at 85% 15%, rgba(47, 122, 255, 0.24), transparent 36%),
        radial-gradient(circle at 16% 84%, rgba(38, 214, 164, 0.2), transparent 42%),
        #0b1018;
    box-shadow:
        0 32px 80px rgba(0, 0, 0, 0.55),
        inset 0 0 0 1px rgba(255, 255, 255, 0.06);
    font-family: "Manrope", "Segoe UI", sans-serif;
`;

export const Video = styled.video`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
`;

export const Controls = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 54px 20px 18px;
    background: linear-gradient(
        180deg,
        rgba(8, 11, 17, 0) 0%,
        rgba(8, 11, 17, 0.85) 45%,
        rgba(8, 11, 17, 0.96) 100%
    );

    @media (max-width: 700px) {
        padding: 40px 12px 12px;
        gap: 10px;
    }
`;

export const TimelineWrapper = styled.div`
    position: relative;
`;

export const Timeline = styled.div`
    position: relative;
    display: flex;
    gap: 4px;
    height: 7px;
    cursor: pointer;
    transition: transform 0.18s ease;

    &:hover {
        transform: translateY(-1px);
    }

    &::before {
        content: "";
        position: absolute;
        inset: -7px 0;
    }
`;

export const ChapterSegment = styled.div<{
    $width: number;
    $progress: number;
}>`
    flex: 0 0 ${(p) => p.$width}%;
    height: 100%;
    border-radius: 999px;
    overflow: hidden;
    position: relative;
    background: rgba(255, 255, 255, 0.28);

    &::after {
        content: "";
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: ${(p) => p.$progress}%;
        border-radius: inherit;
        background: linear-gradient(90deg, #25d0a8, #4da3ff);
    }
`;

export const Tooltip = styled.div<{ $left: number }>`
    position: absolute;
    left: ${(p) => p.$left}px;
    bottom: 20px;
    transform: translateX(-50%);
    min-width: 186px;
    max-width: 300px;
    border-radius: 12px;
    padding: 10px 12px;
    color: #f7fbff;
    background: rgba(10, 18, 28, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36);
    pointer-events: none;
`;

export const TooltipChapter = styled.div`
    font-size: 12px;
    line-height: 1.35;
    font-weight: 700;
    letter-spacing: 0.01em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const TooltipTime = styled.div`
    margin-top: 2px;
    font-size: 12px;
    color: rgba(231, 241, 255, 0.82);
`;

export const BottomRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
`;

export const LeftControls = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const TimeText = styled.span`
    color: #ecf4ff;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.01em;
`;

export const IconButton = styled.button`
    width: 34px;
    height: 34px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(13, 22, 34, 0.74);
    color: #f5f9ff;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
        transform 0.18s ease,
        border-color 0.18s ease,
        background 0.18s ease;

    &:hover {
        transform: translateY(-1px);
        border-color: rgba(121, 204, 255, 0.6);
        background: rgba(20, 31, 45, 0.88);
    }

    &:focus-visible {
        outline: 2px solid rgba(121, 204, 255, 0.95);
        outline-offset: 2px;
    }
`;

export const SettingsMenu = styled.div`
    position: absolute;
    right: 18px;
    bottom: 62px;
    min-width: 170px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(8, 16, 26, 0.94);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
    padding: 7px;
    z-index: 4;
`;

export const MenuItem = styled.button<{ $active?: boolean }>`
    width: 100%;
    display: block;
    text-align: left;
    border: 0;
    border-radius: 10px;
    padding: 9px 12px;
    color: ${(p) => (p.$active ? "#f8fcff" : "rgba(235, 242, 255, 0.82)")};
    background: ${(p) => (p.$active ? "rgba(66, 149, 255, 0.3)" : "transparent")};
    font-size: 13px;
    font-weight: ${(p) => (p.$active ? 700 : 600)};
    cursor: pointer;
    transition: background 0.18s ease;

    &:hover {
        background: rgba(83, 166, 255, 0.22);
    }
`;
