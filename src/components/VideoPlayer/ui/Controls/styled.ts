import styled from "styled-components";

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

export const RightControls = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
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
