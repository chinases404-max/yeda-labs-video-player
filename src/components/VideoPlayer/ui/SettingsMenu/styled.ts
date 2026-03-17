import styled from "styled-components";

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
