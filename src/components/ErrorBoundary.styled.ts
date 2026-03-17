import styled from "styled-components";

export const Root = styled.div`
    min-height: 100vh;
    display: grid;
    place-items: center;
    background: #090f18;
    color: #eef5ff;
    font-family: "Manrope", "Segoe UI", sans-serif;
    padding: 24px;
`;

export const Card = styled.div`
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(12, 19, 31, 0.96);
    padding: 16px;
    max-width: 440px;
`;

export const Title = styled.h1`
    margin: 0 0 8px;
    font-size: 20px;
`;

export const Text = styled.p`
    margin: 0;
    opacity: 0.82;
`;
