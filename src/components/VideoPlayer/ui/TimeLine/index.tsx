import { ChapterWithWidth } from "../../types";
import { getChapterProgress } from "../../utils/chapterUtils";
import * as S from "../../styled";

interface Props {
    timelineRef: React.RefObject<HTMLDivElement>;
    chapters: ChapterWithWidth[];
    time: number;
    onClick: (e: React.MouseEvent) => void;
    onHover: (e: React.MouseEvent) => void;
    onLeave: () => void;
}

export default function Timeline({
                                     timelineRef,
                                     chapters,
                                     time,
                                     onClick,
                                     onHover,
                                     onLeave,
                                 }: Props) {
    return (
        <S.TimelineWrapper>
            <S.Timeline
                ref={timelineRef}
                onClick={onClick}
                onMouseMove={onHover}
                onMouseLeave={onLeave}
            >
                {chapters.map((ch) => (
                    <S.ChapterSegment
                        key={ch.title}
                        $width={ch.width}
                        $progress={getChapterProgress(ch, time)}
                    />
                ))}
            </S.Timeline>
        </S.TimelineWrapper>
    );
}