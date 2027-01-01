/*
  The duckling of LuckySwan: a yellow duckling in a swan swim ring.
  The ring is drawn apart from the body, so other clothes can take its place later.
*/
const down = { fill: "#ffd95e", stroke: "#efb53c", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const white = { ...down, fill: "#fff", stroke: "#f2a3b8" } as const;
const orange = { ...down, fill: "#f7923a", stroke: "#dd7420" } as const;

/** From the front, for pop-ups, notices and the chat. A sleepy one sits down. Always put text next to it. */
export function Cygnet({ sleepy, headphones }: { sleepy?: boolean; headphones?: boolean }) {
  return (
    <svg className="cygnet" viewBox="0 0 216 220" aria-hidden="true">
      {!sleepy && (
        <g className="feet">
          <path {...orange} d="M65 212C65 202 74 199 80 199S95 202 95 212C91 216 87 214 86 213C83 217 77 217 74 213C73 214 69 216 65 212Z" />
          <path {...orange} d="M105 212C105 202 114 199 120 199S135 202 135 212C131 216 127 214 126 213C123 217 117 217 114 213C113 214 109 216 105 212Z" />
        </g>
      )}
      <g className="waddler">
        <path {...down} d="M100 118C136 118 150 150 148 172C146 194 124 203 100 203S54 194 52 172C50 150 64 118 100 118Z" />
        <path {...down} d="M140 146C156 149 164 162 161 175C149 176 137 168 134 156Z" />
        <SwanRing />
        {sleepy && <SittingFeet />}
        <path {...down} fill="none" strokeWidth="4" d="M92 32C86 22 84 16 88 10M100 30C99 18 101 12 106 6M108 32C112 24 116 20 122 19" />
        <path {...down} d="M100 30C142 30 168 58 168 92C168 126 138 140 100 140S32 126 32 92C32 58 58 30 100 30Z" />
        <Eye x={72} y={98} />
        <Eye x={128} y={98} />
        {sleepy && <Lids />}
        <ellipse cx="54" cy="114" rx="11" ry="7" fill="#ffa9b8" />
        <ellipse cx="146" cy="114" rx="11" ry="7" fill="#ffa9b8" />
        <path {...orange} fill="#c9571c" strokeWidth="2" d="M89 109Q100 127 111 109Z" />
        <path {...orange} d="M86 107C90 100 96 99 100 99S110 100 114 107C109 113 91 113 86 107Z" />
        {headphones && <Headphones />}
        <path {...down} className="hand" d="M60 146C44 149 36 162 39 175C51 176 63 168 66 156Z" />
      </g>
    </svg>
  );
}

function Headphones() {
  return (
    <g strokeLinecap="round">
      <path d="M31 92C28 6 172 6 169 92" fill="none" stroke="#a11d4b" strokeWidth="10" />
      {[18, 154].map((x) => <rect key={x} x={x} y="74" width="28" height="44" rx="13" fill="#c2255c" stroke="#a11d4b" strokeWidth="3" />)}
    </g>
  );
}

/** Two soles that point at you. */
function SittingFeet() {
  return (
    <>
      {["translate(62 192) rotate(-16)", "translate(138 192) rotate(16)"].map((place) => (
        <g key={place} transform={place}>
          <path {...orange} d="M0 22C-14 22 -20 8 -21 -8C-21 -17 -13 -19 -9 -13C-7 -22 7 -22 9 -13C13 -19 21 -17 21 -8C20 8 14 22 0 22Z" />
          <path {...orange} fill="none" strokeWidth="2.5" d="M-8 -5V3M8 -5V3" />
        </g>
      ))}
    </>
  );
}

/** Closed with a smile, so it looks happy and not cross. */
function Lids() {
  return (
    <g className="lids">
      {[72, 128].map((x) => (
        <g key={x} transform={`translate(${x} 98)`}>
          <ellipse rx="11" ry="12" fill={down.fill} />
          <path d="M-11 4Q0 -12 11 4" fill="none" stroke="#3b1a28" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

function SwanRing() {
  return (
    <>
      <path {...white} d="M30 160C14 154 6 142 8 130C18 132 34 142 40 152Z" />
      <SwanNeck d="M166 172C190 160 172 136 180 116" x={184} y={108} />
      <path {...white} d="M22 158C18 190 58 204 100 204S182 190 178 158C174 146 160 146 152 154C144 168 122 173 100 173S56 168 48 154C40 146 26 146 22 158Z" />
      <path {...white} fill="none" stroke="#fff" strokeWidth="15" d="M166 172C187 160 172 137 180 117" />
      <path {...white} fill="none" d="M54 180C70 178 82 184 88 194M62 190" />
    </>
  );
}

function SwanNeck({ d, x, y }: { d: string; x: number; y: number }) {
  return (
    <>
      <path {...white} fill="none" strokeWidth="21" d={d} />
      <circle cx={x} cy={y} r="14.5" fill={white.stroke} />
      <path {...orange} strokeWidth="2" d={`M${x + 10} ${y - 6}Q${x + 25} ${y} ${x + 27} ${y + 6}Q${x + 16} ${y + 9} ${x + 8} ${y + 6}Z`} />
      <path {...white} fill="none" stroke="#fff" strokeWidth="15" d={d} />
      <circle cx={x} cy={y} r="11.5" fill="#fff" />
      <circle cx={x + 4} cy={y - 2} r="2.4" fill="#3b1a28" />
    </>
  );
}

function Eye({ x, y }: { x: number; y: number }) {
  return (
    <g className="eye">
      <ellipse cx={x} cy={y} rx="8" ry="9" fill="#3b1a28" />
      <circle cx={x - 2.4} cy={y - 3.4} r="2.9" fill="#fff" />
      <circle cx={x + 2.6} cy={y + 3} r="1.4" fill="#fff" />
    </g>
  );
}

/** It runs to the right while the ground slides away under it. Only for waiting, always with text next to it. */
export function RunningDuckling() {
  return (
    <svg className="cygnet runner" viewBox="0 -10 214 236" aria-hidden="true">
      <path className="ground" d="M4 221H210" />
      <Leg x={86} far />
      <Leg x={94} />
      <g className="runner-body"><SideBody /></g>
    </svg>
  );
}

function Leg({ x, far }: { x: number; far?: boolean }) {
  return (
    <g transform={`translate(${x} 180)`}>
      <path className={far ? "leg far" : "leg"} {...orange} fill={far ? "#e8812c" : orange.fill} d="M-4 0V28C-8 32 -7 38 -3 39C1 41 4 40 5 38C8 41 13 41 15 38C18 40 22 39 23 36C19 30 11 28 4 27V0Z" />
    </g>
  );
}

function SideBody() {
  return (
    <>
      <path {...white} fill="#ffe3eb" d="M20 156C26 134 60 130 92 130S160 136 164 156Z" />
      <path {...down} d="M28 128C38 138 50 134 62 126C84 112 130 114 138 146C142 176 114 190 86 189C52 188 30 164 28 128Z" />
      <path {...down} className="wing" d="M98 140C78 128 56 130 42 140C46 146 52 149 58 150C70 160 90 160 100 154Z" />
      <SideRing />
      <g className="head">
        <path {...down} fill="none" strokeWidth="4" d="M94 22C84 16 76 14 70 16M102 20C94 10 88 6 80 5M110 20C106 10 102 4 96 0" />
        <path {...down} d="M106 20C144 20 168 46 168 80C168 114 140 130 106 130S42 112 42 78C42 44 70 20 106 20Z" />
        <Eye x={136} y={82} />
        <ellipse cx="118" cy="101" rx="11" ry="7" fill="#ffa9b8" />
        <path {...orange} fill="#c9571c" strokeWidth="2" d="M160 97Q168 107 176 98Z" />
        <path {...orange} d="M159 87C168 83 181 89 186 96C178 102 166 102 157 98Z" />
      </g>
    </>
  );
}

/** A round swim ring with the head of a swan, a little darker below so it looks full of air. The far side is drawn first in SideBody, behind the duckling. */
function SideRing() {
  const ring = "M10 164C10 149 24 143 38 151C58 161 106 163 130 153C142 148 150 146 154 138C157 130 154 122 160 114C166 106 180 104 188 111C195 117 195 127 189 133C183 139 178 142 178 150C178 181 136 194 92 194C46 194 10 186 10 164Z";
  return (
    <>
      <path {...white} d="M18 160C6 154 -1 142 2 130C14 131 28 140 36 152Z" />
      <path d={ring} fill="#fff" />
      <path fill="#ffdbe5" d="M12 174C26 187 58 185 92 185C134 185 164 174 178 154C176 182 136 194 92 194C50 194 17 187 12 174Z" />
      <path {...white} fill="none" d={ring} />
      <path {...orange} strokeWidth="2" d="M190 114C197 115 203 119 205 124C200 128 194 128 189 127Z" />
      <circle cx="179" cy="118" r="3.4" fill="#3b1a28" />
      <ellipse cx="172" cy="126" rx="4.5" ry="3" fill="#ffb7cb" />
    </>
  );
}

/** From the side, on the water or with legs added below. The lake pictures in features have these shapes too, in <g id="chick">. */
export function DucklingFromSide() {
  return <g transform="translate(-6 -19) scale(.42)"><SideBody /></g>;
}
