import * as S from "../../styled";

interface Props {
    videoRef: React.RefObject<HTMLVideoElement>;
    togglePlay: () => void;
}

export default function VideoElement({
                                         videoRef,
                                         togglePlay,
                                     }: Props) {
    return (
        <S.Video
            ref={videoRef}
            onClick={togglePlay}
        />
    );
}