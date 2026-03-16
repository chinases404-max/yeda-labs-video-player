import * as S from "../../styled";
import PlayButton from "../PlayButton";
import TimeDisplay from "../TimeDisplay";

interface Props {
    playing: boolean;
    togglePlay: () => void;
    time: number;
    duration: number;
    onSettings: () => void;
}

export default function Controls({
                                     playing,
                                     togglePlay,
                                     time,
                                     duration,
                                     onSettings,
                                 }: Props) {
    return (
        <S.BottomRow>
            <S.LeftControls>
                <PlayButton
                    playing={playing}
                    togglePlay={togglePlay}
                />

                <TimeDisplay
                    time={time}
                    duration={duration}
                />
            </S.LeftControls>

            <S.IconButton
                type="button"
                aria-label="Open quality settings"
                onClick={onSettings}
            >
                ⚙
            </S.IconButton>
        </S.BottomRow>
    );
}