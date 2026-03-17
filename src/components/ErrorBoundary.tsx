import { Component, ErrorInfo, ReactNode } from "react";
import * as S from "./ErrorBoundary.styled";

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
}

export default class ErrorBoundary extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    public state: ErrorBoundaryState = {
        hasError: false,
    };

    public static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Video player crashed:", error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <S.Root role="alert">
                    <S.Card>
                        <S.Title>Something went wrong</S.Title>
                        <S.Text>Please refresh the page and try again.</S.Text>
                    </S.Card>
                </S.Root>
            );
        }

        return this.props.children;
    }
}