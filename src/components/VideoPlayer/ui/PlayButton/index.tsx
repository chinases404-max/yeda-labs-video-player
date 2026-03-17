import { IconButton } from "../Controls/styled";

interface Props {
    playing: boolean;
    togglePlay: () => void;
}

export default function PlayButton({
                                       playing,
                                       togglePlay,
                                   }: Props) {
    return (
        <IconButton
            type="button"
            aria-label={playing ? "Pause video" : "Play video"}
            onClick={togglePlay}
        >
            {playing ? "❚❚" : "▶"}
        </IconButton>
    );
}