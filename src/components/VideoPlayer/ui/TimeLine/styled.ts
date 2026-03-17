import styled from "styled-components";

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
