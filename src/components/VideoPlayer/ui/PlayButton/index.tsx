import * as S from "../../styled";

interface Props {
    playing: boolean;
    togglePlay: () => void;
}

export default function PlayButton({
                                       playing,
                                       togglePlay,
                                   }: Props) {
    return (
        <S.IconButton
            type="button"
            aria-label={playing ? "Pause video" : "Play video"}
            onClick={togglePlay}
        >
            {playing ? "❚❚" : "▶"}
        </S.IconButton>
    );
}