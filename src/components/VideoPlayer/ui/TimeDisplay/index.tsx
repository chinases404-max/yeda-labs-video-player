import { formatTime } from "../../utils/formatTime";
import * as S from "../../styled";

interface Props {
    time: number;
    duration: number;
}

export default function TimeDisplay({
                                        time,
                                        duration,
                                    }: Props) {
    return (
        <S.TimeText>
            {formatTime(time)} / {formatTime(duration)}
        </S.TimeText>
    );
}