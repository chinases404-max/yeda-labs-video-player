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

    &:focus-visible {
        outline: 2px solid rgba(121, 204, 255, 0.95);
        outline-offset: 2px;
    }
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

export const StatusBadge = styled.div`
    position: absolute;
    top: 14px;
    left: 14px;
    padding: 6px 10px;
    border-radius: 999px;
    background: rgba(9, 17, 28, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #f2f8ff;
    font-size: 12px;
    font-weight: 700;
    z-index: 4;
`;

export const ErrorOverlay = styled.div`
    position: absolute;
    inset: 0;
    z-index: 5;
    display: grid;
    place-items: center;
    padding: 24px;
    background: rgba(7, 12, 18, 0.78);
`;

export const ErrorCard = styled.div`
    max-width: 520px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(12, 19, 31, 0.96);
    padding: 16px;
    color: #e7efff;
`;

export const ErrorTitle = styled.h3`
    margin: 0;
    font-size: 16px;
`;

export const ErrorText = styled.p`
    margin: 8px 0 0;
    font-size: 13px;
    line-height: 1.4;
    opacity: 0.86;
`;

export const ShortcutHint = styled.div`
    margin-top: 10px;
    font-size: 12px;
    color: rgba(235, 244, 255, 0.76);
`;
