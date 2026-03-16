import { useEffect, useMemo, useRef } from "react";

import { Level } from "../../types";
import * as S from "../../styled";

interface Props {
    levels: Level[];
    currentLevel: number;
    setResolution: (index: number) => void;
    onClose: () => void;
}

export default function SettingsMenu({
                                         levels,
                                         currentLevel,
                                         setResolution,
                                         onClose,
                                     }: Props) {
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onPointerDown = (event: PointerEvent) => {
            if (!menuRef.current) return;
            if (!menuRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [onClose]);

    const sortedLevels = useMemo(
        () => [...levels].sort((a, b) => b.height - a.height),
        [levels]
    );

    return (
        <S.SettingsMenu ref={menuRef} role="menu" aria-label="Quality settings">
            <S.MenuItem
                type="button"
                role="menuitemradio"
                aria-checked={currentLevel === -1}
                $active={currentLevel === -1}
                onClick={() => {
                    setResolution(-1);
                    onClose();
                }}
            >
                Auto
            </S.MenuItem>

            {sortedLevels.map((level) => (
                <S.MenuItem
                    type="button"
                    key={level.index}
                    role="menuitemradio"
                    aria-checked={currentLevel === level.index}
                    $active={currentLevel === level.index}
                    onClick={() => {
                        setResolution(level.index);
                        onClose();
                    }}
                >
                    {level.height}p
                </S.MenuItem>
            ))}
        </S.SettingsMenu>
    );
}
