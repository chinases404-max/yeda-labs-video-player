import styled from "styled-components";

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
