export interface Chapter {
    title: string;
    start: number;
    end: number;
}

export interface ChapterWithWidth extends Chapter {
    width: number;
}

export interface Level {
    height: number;
    index: number;
}

export interface TooltipState {
    visible: boolean;
    left: number;
    time: number;
    chapter: string;
}

export interface VideoPlayerProps {
    src: string;
    chapters: Chapter[];
    duration?: number;
    autoPlay?: boolean;
}
