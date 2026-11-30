import * as React from "react";
import { USER_DANCER_BODY_SRC } from "./user_dancer_body";
import { LEFT_ARM_SRC, RIGHT_ARM_SRC } from "./diva_arms_data";

type ArmRefs = { l: (SVGGElement | null)[]; r: (SVGGElement | null)[] };

export interface CleanDivaFigureProps {
  id: string;
  arms: number;
  color: string;
  light: string;
  mark?: string;
  refs: ArmRefs;
}

// Shoulder pivot positions in the 375 x 1024 SVG viewport:
// Measured from the dancer's actual shoulder joints:
export const DIVA_PIVOTS = {
  lx: 82,
  ly: 245,
  rx: 310,
  ry: 245,
};

export default function CleanDivaFigure(props: CleanDivaFigureProps) {
  const { id, arms, refs } = props;
  const echoes = React.useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i <= arms; i++) arr.push(i);
    return arr;
  }, [arms]);

  // Scaled dimensions & positions for the arms:
  // Left arm asset: 548 x 692, spanY=685, dancer arm spanY=242 => sL = 0.353
  // Bottom shoulder attachment in left asset is at x=50, y=670
  // In dancer viewport, left shoulder is at (82, 245).
  // x = 82 - 50 * 0.353 = 64.35
  // y = 245 - 670 * 0.353 = 8.49
  const sL = 0.353;
  const leftArmW = 548 * sL;
  const leftArmH = 692 * sL;
  const leftArmX = 64.35;
  const leftArmY = 8.5;

  // Right arm asset: right_hand_transparent.svg (569 x 678, spanY=641, dancer arm spanY=242 => sR = 0.377)
  // Bottom shoulder attachment in right asset is at x=445, y=630
  // In dancer viewport, right shoulder is at (310, 245).
  // x = 310 - 445 * 0.377 = 142.2
  // y = 245 - 630 * 0.377 = 7.5
  const sR = 0.377;
  const rightArmW = 569 * sR;
  const rightArmH = 678 * sR;
  const rightArmX = 142.2;
  const rightArmY = 7.5;

  return (
    <svg
      id={id + "-clean-diva"}
      viewBox="0 0 375 1024"
      className="sdf-diva-svg"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: "visible" }}
    >
      {/* Echo Arms Fan (Rendered behind the diva body) */}
      <g className="sdf-echo-arms" style={{ pointerEvents: "none" }}>
        {/* Left echo arms */}
        {echoes.map((i) => (
          <g
            key={"l" + i}
            ref={(el) => (refs.l[i] = el)}
            transform={`rotate(0 ${DIVA_PIVOTS.lx} ${DIVA_PIVOTS.ly})`}
          >
            <image
              href={LEFT_ARM_SRC}
              xlinkHref={LEFT_ARM_SRC}
              x={leftArmX}
              y={leftArmY}
              width={leftArmW}
              height={leftArmH}
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        ))}

        {/* Right echo arms */}
        {echoes.map((i) => (
          <g
            key={"r" + i}
            ref={(el) => (refs.r[i] = el)}
            transform={`rotate(0 ${DIVA_PIVOTS.rx} ${DIVA_PIVOTS.ry})`}
          >
            <image
              href={RIGHT_ARM_SRC}
              xlinkHref={RIGHT_ARM_SRC}
              x={rightArmX}
              y={rightArmY}
              width={rightArmW}
              height={rightArmH}
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        ))}
      </g>

      {/* Main Diva Body in the Foreground */}
      <image
        href={USER_DANCER_BODY_SRC}
        xlinkHref={USER_DANCER_BODY_SRC}
        x="0"
        y="0"
        width="375"
        height="1024"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}
