import { TooltipState } from "../../types";
import { formatTime } from "../../utils/formatTime";
import * as S from "../../styled";

interface Props {
    tooltip: TooltipState;
}

export default function Tooltip({ tooltip }: Props) {
    return (
        <S.Tooltip $left={tooltip.left}>
            <S.TooltipChapter>{tooltip.chapter}</S.TooltipChapter>
            <S.TooltipTime>{formatTime(tooltip.time)}</S.TooltipTime>
        </S.Tooltip>
    );
}