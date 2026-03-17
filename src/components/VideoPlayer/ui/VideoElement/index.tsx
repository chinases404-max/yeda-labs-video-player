import * as S from "./styled";

interface Props {
    videoRef: React.RefObject<HTMLVideoElement>;
    togglePlay: () => void;
    autoPlay?: boolean;
}

export default function VideoElement({
                                         videoRef,
                                         togglePlay,
                                         autoPlay = false,
                                     }: Props) {
    return (
        <S.Video
            ref={videoRef}
            autoPlay={autoPlay}
            onClick={togglePlay}
        />
    );
}