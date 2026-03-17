import * as S from "./styled";
import PlayButton from "../PlayButton";
import TimeDisplay from "../TimeDisplay";

interface Props {
    playing: boolean;
    togglePlay: () => void;
    time: number;
    duration: number;
    muted: boolean;
    onMute: () => void;
    onFullscreen: () => void;
    onSettings: () => void;
}

export default function Controls({
                                     playing,
                                     togglePlay,
                                     time,
                                     duration,
                                     muted,
                                     onMute,
                                     onFullscreen,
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

            <S.RightControls>
                <S.IconButton
                    type="button"
                    aria-label={muted ? "Unmute" : "Mute"}
                    onClick={onMute}
                >
                    {muted ? "🔇" : "🔊"}
                </S.IconButton>

                <S.IconButton
                    type="button"
                    aria-label="Toggle fullscreen"
                    onClick={onFullscreen}
                >
                    ⛶
                </S.IconButton>

                <S.IconButton
                    type="button"
                    aria-label="Open quality settings"
                    onClick={onSettings}
                >
                    ⚙
                </S.IconButton>
            </S.RightControls>
        </S.BottomRow>
    );
}