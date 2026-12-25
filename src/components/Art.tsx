import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { GOLD, GREEN, INK, LEAF, PAPER, RED } from '@/components/artColors';
import { KoalaHead } from '@/components/Koala';
import type { ArtName } from '@/content/types';
import { radius } from '@/theme';

/**
 * Pictures for lesson steps. Each one shows the idea on its slide.
 * They sit on the module's pale color in both themes, so their colors are fixed.
 */
const WIDTH = 320;
const HEIGHT = 168;

const LINE = '#B9C4C4';
const MINT = '#B9E3D4';
const BLUE = '#2F6697';
const SKY = '#A9CDE8';
const ORANGE = '#E27B3C';
const BROWN = '#A6702A';
const FONT = Platform.select({ web: 'system-ui, sans-serif', default: undefined });

type At = { x: number; y: number };

function Lines({ x, y, widths, gap = 12, color = LINE, thick = 5 }: At & { widths: number[]; gap?: number; color?: string; thick?: number }) {
  return <Path d={widths.map((w, i) => `M${x} ${y + i * gap}h${w}`).join('')} stroke={color} strokeWidth={thick} strokeLinecap="round" />;
}

function Page({ x, y, w, h, turn = 0, fill = PAPER, children }: At & { w: number; h: number; turn?: number; fill?: string; children?: ReactNode }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${turn} ${w / 2} ${h / 2})`}>
      <Rect x={3} y={4} width={w} height={h} rx={8} fill={INK} opacity={0.12} />
      <Rect width={w} height={h} rx={8} fill={fill} />
      {children}
    </G>
  );
}

/** A speech bubble with its tail at the bottom left, or bottom right when `mine`. */
function Bubble({ x, y, w, h, fill = PAPER, mine = false, children }: At & { w: number; h: number; fill?: string; mine?: boolean; children?: ReactNode }) {
  const tail = mine ? `M${w - 32} ${h - 2}h20l2 16z` : `M12 ${h - 2}h20l-22 16z`;
  return (
    <G transform={`translate(${x} ${y})`}>
      <Rect width={w} height={h} rx={14} fill={fill} />
      <Path d={tail} fill={fill} />
      {children}
    </G>
  );
}

function Word({ x, y, size = 15, fill = INK, middle = false, children }: At & { size?: number; fill?: string; middle?: boolean; children: string }) {
  return (
    <SvgText x={x} y={y} fontSize={size} fontWeight="bold" fontFamily={FONT} fill={fill} textAnchor={middle ? 'middle' : 'start'}>
      {children}
    </SvgText>
  );
}

function Check({ x, y, r = 13, fill = LEAF }: At & { r?: number; fill?: string }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${r / 13})`}>
      <Circle r={13} fill={fill} />
      <Path d="M-6 0.5L-1.5 5L6.5 -4.5" stroke={PAPER} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  );
}

function Cross({ x, y, r = 13 }: At & { r?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${r / 13})`}>
      <Circle r={13} fill={RED} />
      <Path d="M-5 -5L5 5M5 -5L-5 5" stroke={PAPER} strokeWidth={3.6} strokeLinecap="round" />
    </G>
  );
}

function Arrow({ x, y, w = 34 }: At & { w?: number }) {
  return <Path d={`M${x} ${y}h${w}M${x + w - 10} ${y - 9}l10 9l-10 9`} stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
}

/** The point is at x, y, and the pencil leans up and to the right. */
function Pencil({ x, y, turn = 40, length = 62 }: At & { turn?: number; length?: number }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${turn})`}>
      <Path d="M0 0L-7 -16H7Z" fill="#F0D9B5" />
      <Path d="M0 0L-3 -7H3Z" fill={INK} />
      <Rect x={-7} y={-16 - length} width={14} height={length} fill={ORANGE} />
      <Rect x={-7} y={-24 - length} width={14} height={9} fill={LINE} />
      <Rect x={-7} y={-34 - length} width={14} height={12} rx={4} fill={RED} />
    </G>
  );
}

function Magnifier({ x, y, r = 28 }: At & { r?: number }) {
  const edge = r * 0.72;
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d={`M${edge + 4} ${edge + 4}l24 24`} stroke={BROWN} strokeWidth={11} strokeLinecap="round" />
      <Circle r={r} fill="#FFFFFF" fillOpacity={0.35} stroke={INK} strokeWidth={6} />
    </G>
  );
}

function Phone({ x, y, screen = PAPER, children }: At & { screen?: string; children?: ReactNode }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Rect width={76} height={136} rx={13} fill={INK} />
      <Rect x={6} y={9} width={64} height={118} rx={7} fill={screen} />
      {children}
    </G>
  );
}

function Envelope({ x, y, fill = PAPER }: At & { fill?: string }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Rect width={72} height={48} rx={6} fill={fill} />
      <Path d="M4 6L36 30L68 6" stroke={INK} strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  );
}

/** A spreadsheet with a green heading row. */
function Sheet({ x, y, cols = 3, rows = 5, w = 38, h = 20, children }: At & { cols?: number; rows?: number; w?: number; h?: number; children?: ReactNode }) {
  const across = cols * w;
  const down = rows * h;
  const rules = [
    ...Array.from({ length: rows - 1 }, (_, i) => `M0 ${(i + 1) * h}h${across}`),
    ...Array.from({ length: cols - 1 }, (_, i) => `M${(i + 1) * w} 0v${down}`),
  ];
  return (
    <G transform={`translate(${x} ${y})`}>
      <Rect x={3} y={4} width={across} height={down} rx={6} fill={INK} opacity={0.12} />
      <Rect width={across} height={down} rx={6} fill={PAPER} />
      <Path d={`M0 ${h}V6Q0 0 6 0H${across - 6}Q${across} 0 ${across} 6V${h}Z`} fill={LEAF} />
      <Path d={rules.join('')} stroke={LINE} strokeWidth={1.5} />
      {children}
    </G>
  );
}

/** A recipe card with an orange top, used for Skills throughout. */
function Card({ x, y, turn = 0, children }: At & { turn?: number; children?: ReactNode }) {
  return (
    <Page x={x} y={y} w={112} h={84} turn={turn}>
      <Path d="M0 18V8Q0 0 8 0H104Q112 0 112 8V18Z" fill={ORANGE} />
      {children ?? <Lines x={14} y={34} widths={[78, 84, 52]} gap={15} />}
    </Page>
  );
}

function Folder({ x, y, w = 130, h = 84, fill = GOLD }: At & { w?: number; h?: number; fill?: string }) {
  return <Path d={`M${x} ${y + 10}q0 -8 8 -8h34l10 12h${w - 60}q8 0 8 8v${h - 22}q0 8 -8 8h${16 - w}q-8 0 -8 -8z`} fill={fill} />;
}

/** A face in a colored circle: one agent in a team, or a person talking. */
function Helper({ x, y, r = 22, fill = SKY, mouth = 'M-8 6q8 7 16 0' }: At & { r?: number; fill?: string; mouth?: string }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${r / 22})`}>
      <Circle r={22} fill={fill} stroke={PAPER} strokeWidth={4} />
      <Circle cx={-7} cy={-3} r={2.8} fill={INK} />
      <Circle cx={7} cy={-3} r={2.8} fill={INK} />
      <Path d={mouth} stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
    </G>
  );
}

/** A plug with two pins pointing right. */
function Plug({ x, y, fill = GREEN }: At & { fill?: string }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M34 -10H50M34 10H50" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M0 -14Q0 -22 8 -22H34V22H8Q0 22 0 14Z" fill={fill} />
    </G>
  );
}

const wave = (x: number, y: number, color: string) => (
  <Path d={`M${x} ${y - 7}v14M${x + 10} ${y - 16}v32M${x + 20} ${y - 24}v48M${x + 30} ${y - 12}v24M${x + 40} ${y - 19}v38M${x + 50} ${y - 7}v14`} stroke={color} strokeWidth={5} strokeLinecap="round" />
);

const handset = 'M-20 -8C-20 -16 -9 -16 -8 -8L-7 -3C-2 0 2 0 7 -3L8 -8C9 -16 20 -16 20 -8C20 8 -20 8 -20 -8Z';

const ART: Record<ArtName, ReactNode> = {
  // Good mail goes one way, spam goes the other.
  spamFilter: (
    <G>
      <Envelope x={52} y={40} />
      <Path d="M34 104H70L78 118H98L106 104H142V136Q142 146 132 146H44Q34 146 34 136Z" fill={BLUE} />
      <Check x={124} y={42} />
      <Envelope x={196} y={24} fill="#F7C6CE" />
      <Cross x={268} y={26} />
      <Path d="M196 92H272L264 146Q263 152 257 152H211Q205 152 204 146Z" fill={INK} />
      <Rect x={188} y={82} width={92} height={11} rx={5} fill="#4B5D65" />
      <Path d="M220 106L223 138M234 106V138M248 106L245 138" stroke="#6E828B" strokeWidth={4} strokeLinecap="round" />
    </G>
  ),
  // A letter, a recipe and a picture.
  creations: (
    <G>
      <Page x={28} y={34} w={80} h={104} turn={-6}>
        <Lines x={13} y={20} widths={[34]} color={BLUE} />
        <Lines x={13} y={38} widths={[54, 50, 54, 30]} />
        <Path d="M14 88q8 -10 12 0t12 -2" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
      </Page>
      <Page x={212} y={34} w={80} h={104} turn={6}>
        <Rect x={9} y={9} width={62} height={86} rx={5} fill={SKY} />
        <Circle cx={54} cy={28} r={9} fill={GOLD} />
        <Path d="M9 74L30 46L46 66L56 56L71 74V90Q71 95 66 95H14Q9 95 9 90Z" fill={LEAF} />
      </Page>
      <Page x={118} y={24} w={84} h={114}>
        <Path d="M20 34H64Q64 60 42 60Q20 60 20 34Z" fill={RED} />
        <Path d="M32 26q-5 -6 0 -12M44 26q-5 -6 0 -12M56 26q-5 -6 0 -12" stroke={LINE} strokeWidth={3} strokeLinecap="round" fill="none" />
        <Lines x={14} y={74} widths={[56, 48, 54]} />
      </Page>
    </G>
  ),
  // Peanut butter and something you can guess.
  nextWord: (
    <G>
      <G transform="translate(48 28)">
        <Rect x={6} y={0} width={72} height={18} rx={5} fill={RED} />
        <Path d="M10 18H74Q84 24 84 36V104Q84 114 74 114H10Q0 114 0 104V36Q0 24 10 18Z" fill="#C98A45" />
        <Rect y={48} width={84} height={42} fill={PAPER} />
        <Path d="M30 69a10 9 0 1 1 13 -6a10 9 0 1 1 6 13a13 10 0 0 1 -19 -7z" fill={BROWN} />
      </G>
      <Path d="M160 74V98M148 86H172" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <G transform="translate(188 28)">
        <Rect x={6} y={0} width={72} height={18} rx={5} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="7 6" />
        <Path d="M10 18H74Q84 24 84 36V104Q84 114 74 114H10Q0 114 0 104V36Q0 24 10 18Z" fill={PAPER} fillOpacity={0.5} stroke={INK} strokeWidth={4} strokeDasharray="7 6" />
        <Word x={42} y={84} size={48} middle>
          ?
        </Word>
      </G>
    </G>
  ),
  // The answer grows one word at a time, picking the likeliest.
  wordByWord: (
    <G>
      {['Once', 'upon', 'a'].map((word, i) => (
        <G key={word} transform={`translate(${[18, 84, 150][i]} 66)`}>
          <Rect width={[60, 60, 34][i]} height={38} rx={9} fill={GREEN} />
          <Word x={[30, 30, 17][i]} y={25} size={16} fill={PAPER} middle>
            {word}
          </Word>
        </G>
      ))}
      <Path d="M190 85H204M190 85Q198 85 204 42M190 85Q198 85 204 128" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
      {['hill', 'time', 'cake'].map((word, i) => (
        <G key={word} transform={`translate(210 ${[23, 62, 109][i]})`}>
          <Rect y={i === 1 ? -2 : 0} width={i === 1 ? 88 : 62} height={i === 1 ? 46 : 36} rx={9} fill={i === 1 ? GOLD : PAPER} opacity={i === 1 ? 1 : 0.6} />
          <Word x={i === 1 ? 44 : 31} y={i === 1 ? 28 : 23} size={i === 1 ? 20 : 15} middle>
            {word}
          </Word>
        </G>
      ))}
    </G>
  ),
  // A new helper's name badge.
  newHelper: (
    <G>
      <Path d="M118 0L152 42M202 0L168 42" stroke={RED} strokeWidth={11} />
      <Page x={96} y={36} w={128} h={118}>
        <Path d="M0 32V8Q0 0 8 0H120Q128 0 128 8V32Z" fill={BLUE} />
        <Word x={64} y={22} size={15} fill={PAPER} middle>
          FIRST DAY
        </Word>
        <Circle cx={64} cy={62} r={19} fill={MINT} />
        <Circle cx={57} cy={59} r={2.6} fill={INK} />
        <Circle cx={71} cy={59} r={2.6} fill={INK} />
        <Path d="M56 68q8 7 16 0" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
        <Lines x={34} y={94} widths={[60]} />
        <Lines x={44} y={106} widths={[40]} />
      </Page>
      <Rect x={146} y={30} width={28} height={14} rx={5} fill={INK} />
    </G>
  ),
  // A text full of typos still gets an answer.
  casualText: (
    <G>
      <Bubble x={78} y={20} w={206} h={48} fill={GREEN} mine>
        <Word x={103} y={30} size={17} fill={PAPER} middle>
          whats a quick diner?
        </Word>
      </Bubble>
      <Bubble x={36} y={88} w={150} h={52}>
        <Lines x={18} y={19} widths={[112, 78]} gap={15} />
      </Bubble>
      <Check x={186} y={92} />
    </G>
  ),
  // The box you type a prompt into.
  promptBox: (
    <G>
      <Page x={34} y={40} w={252} h={90}>
        <Lines x={22} y={26} widths={[168, 126]} gap={17} color={INK} thick={6} />
        <Path d="M160 33V53" stroke={RED} strokeWidth={4} strokeLinecap="round" />
        <Path d="M30 62V76M23 69H37" stroke={LINE} strokeWidth={4.5} strokeLinecap="round" />
        <Circle cx={226} cy={66} r={16} fill={GREEN} />
        <Path d="M226 74V59M219 65L226 58L233 65" stroke={PAPER} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Page>
    </G>
  ),
  // The second note copies the shape of the first.
  matchThis: (
    <G>
      {[36, 200].map((x) => (
        <Page key={x} x={x} y={28} w={84} h={112}>
          <Path d="M42 30C36 18 22 24 28 36L42 48L56 36C62 24 48 18 42 30Z" fill={RED} />
          <Lines x={16} y={64} widths={[52, 40, 52]} color={x === 36 ? BLUE : LEAF} />
          <Lines x={16} y={98} widths={[22]} color={INK} />
        </Page>
      ))}
      <Arrow x={140} y={84} w={40} />
    </G>
  ),
  // A first draft with edits marked on it.
  draft: (
    <G>
      <Page x={92} y={16} w={124} h={138} turn={-3}>
        <Lines x={18} y={26} widths={[60]} color={INK} thick={6} />
        <Lines x={18} y={48} widths={[88, 80, 88, 70, 84, 46]} gap={14} />
        <Path d="M16 62H102M58 90H92" stroke={RED} strokeWidth={4} strokeLinecap="round" />
        <Path d="M12 104q-10 12 4 20" stroke={RED} strokeWidth={4} strokeLinecap="round" fill="none" />
      </Page>
      <Pencil x={186} y={102} turn={48} />
    </G>
  ),
  // The assistant asks, you answer.
  asksBack: (
    <G>
      {[0, 1].map((i) => (
        <G key={i} transform={`translate(0 ${i * 72})`}>
          <Bubble x={40} y={14} w={76} h={42}>
            <Word x={38} y={32} size={28} fill={BLUE} middle>
              ?
            </Word>
          </Bubble>
          <Bubble x={154} y={22} w={126} h={36} fill={GREEN} mine>
            <Lines x={18} y={18} widths={[i ? 60 : 88]} color={PAPER} />
          </Bubble>
        </G>
      ))}
    </G>
  ),
  // Leave the crowded page for a clean one.
  freshPage: (
    <G>
      <Page x={40} y={26} w={88} h={116} turn={-7} fill="#E9E3DA">
        <Lines x={12} y={18} widths={[60, 50, 62, 40, 60, 54, 62, 34]} />
        <Path d="M14 34C40 10 66 50 40 60S20 90 66 78" stroke={INK} strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" fill="none" />
      </Page>
      <Arrow x={144} y={84} w={36} />
      <Page x={198} y={26} w={88} h={116}>
        <Circle cx={44} cy={58} r={22} fill={LEAF} />
        <Path d="M44 47V69M33 58H55" stroke={PAPER} strokeWidth={6} strokeLinecap="round" />
      </Page>
    </G>
  ),
  // A long ramble becomes a short summary.
  voice: (
    <G>
      <Rect x={38} y={24} width={42} height={72} rx={21} fill={RED} />
      <Path d="M48 44H70M48 57H70" stroke={PAPER} strokeOpacity={0.55} strokeWidth={4} strokeLinecap="round" />
      <Path d="M26 76Q26 110 59 110Q92 110 92 76M59 110V138M40 140H78" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      {wave(112, 80, INK)}
      <Arrow x={178} y={80} w={24} />
      <Page x={218} y={40} w={76} h={84}>
        <Lines x={14} y={22} widths={[46, 34]} gap={14} />
        <Check x={22} y={60} r={9} />
        <Lines x={38} y={60} widths={[24]} color={INK} />
      </Page>
    </G>
  ),
  // One of these books doesn't exist.
  ghostBook: (
    <G>
      <Rect x={34} y={134} width={252} height={12} rx={4} fill={BROWN} />
      {[
        [52, 46, 26, RED],
        [82, 34, 32, BLUE],
        [118, 52, 24, GOLD],
        [204, 40, 30, LEAF],
        [238, 54, 26, ORANGE],
      ].map(([x, y, w, fill]) => (
        <G key={x}>
          <Rect x={x as number} y={y as number} width={w as number} height={134 - (y as number)} rx={3} fill={fill as string} />
          <Path d={`M${(x as number) + 6} ${(y as number) + 16}h${(w as number) - 12}`} stroke={PAPER} strokeWidth={4} strokeLinecap="round" />
        </G>
      ))}
      <Rect x={152} y={26} width={42} height={106} rx={4} fill={PAPER} fillOpacity={0.55} stroke={INK} strokeWidth={4} strokeDasharray="7 6" />
      <Word x={173} y={92} size={36} middle>
        ?
      </Word>
    </G>
  ),
  // Anyone can read a postcard.
  postcard: (
    <Page x={56} y={26} w={208} h={118} turn={-3}>
      <Path d="M108 14V104" stroke={LINE} strokeWidth={2.5} />
      <Lines x={16} y={26} widths={[72, 78, 64, 76, 44]} gap={16} color={BLUE} thick={4.5} />
      <Rect x={160} y={12} width={34} height={40} rx={3} fill={RED} />
      <Path d="M177 40C164 30 169 21 177 27C185 21 190 30 177 40Z" fill={PAPER} />
      <Path d="M124 26q9 -7 18 0t18 0M124 36q9 -7 18 0t18 0" stroke={INK} strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" fill="none" />
      <Lines x={124} y={70} widths={[70, 58, 64]} gap={14} color={INK} thick={4} />
    </Page>
  ),
  // Chats stop before they reach the training pile.
  trainingOff: (
    <G>
      <Bubble x={28} y={48} w={76} h={52}>
        <Lines x={14} y={19} widths={[48, 32]} gap={14} />
      </Bubble>
      <Path d="M112 78H124M196 78H208" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Rect x={130} y={60} width={62} height={36} rx={18} fill="#7B8C94" />
      <Circle cx={148} cy={78} r={13} fill={PAPER} />
      <Word x={161} y={120} size={17} middle>
        Off
      </Word>
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(216 ${36 + i * 30})`}>
          <Rect width={76} height={25} rx={6} fill={BLUE} />
          <Circle cx={14} cy={12.5} r={4} fill={MINT} />
          <Lines x={28} y={12.5} widths={[34]} color={SKY} thick={4} />
        </G>
      ))}
    </G>
  ),
  // A chat that fades away.
  temporaryChat: (
    <G>
      <Path d="M72 26H184Q200 26 200 42V94Q200 110 184 110H112L84 134V110H72Q56 110 56 94V42Q56 26 72 26Z" fill={PAPER} fillOpacity={0.65} stroke={INK} strokeWidth={4.5} strokeDasharray="9 8" />
      <Lines x={82} y={54} widths={[92, 60]} gap={24} />
      <Circle cx={218} cy={104} r={36} fill={BLUE} />
      <Circle cx={218} cy={104} r={27} fill={PAPER} />
      <Path d="M218 88V105L230 112" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  ),
  // The real voice, and a copy that sounds just like it.
  clonedVoice: (
    <G>
      <Phone x={56} y={16}>
        {wave(13, 62, BLUE)}
        <Check x={38} y={106} r={11} />
      </Phone>
      <Path d="M150 74H170M150 90H170" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Phone x={188} y={16}>
        {wave(13, 62, RED)}
        <Cross x={38} y={106} r={11} />
      </Phone>
    </G>
  ),
  // End the call, then ring the number you already have.
  callBack: (
    <G>
      <Phone x={48} y={16} screen="#F7C6CE">
        <Word x={38} y={54} size={30} middle>
          ?
        </Word>
        <Circle cx={38} cy={96} r={19} fill={RED} />
        <Path d={handset} transform="translate(38 98) scale(0.62)" fill={PAPER} />
      </Phone>
      <Arrow x={140} y={84} w={40} />
      <Phone x={196} y={16}>
        <Circle cx={38} cy={36} r={15} fill={GOLD} />
        <Path d="M38 45C28 37 32 30 38 34C44 30 48 37 38 45Z" fill={RED} />
        <Lines x={20} y={62} widths={[36]} color={INK} />
        <Circle cx={38} cy={96} r={19} fill={LEAF} />
        <Path d={handset} transform="translate(39 95) rotate(-130) scale(0.62)" fill={PAPER} />
      </Phone>
    </G>
  ),
  // A list of questions to take with you.
  prepare: (
    <G>
      <Rect x={98} y={14} width={116} height={142} rx={10} fill={BROWN} />
      <Rect x={107} y={26} width={98} height={121} rx={4} fill={PAPER} />
      <Rect x={134} y={8} width={44} height={20} rx={6} fill={INK} />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Word x={118} y={62 + i * 32} size={22} fill={BLUE}>
            ?
          </Word>
          <Lines x={140} y={55 + i * 32} widths={[[50, 42, 48][i]]} />
        </G>
      ))}
      <Pencil x={200} y={134} turn={34} length={54} />
    </G>
  ),
  // What's really in your fridge.
  fridge: (
    <G>
      <Path d="M206 14L254 28V152L206 156Z" fill="#8FB6C9" />
      <Rect x={96} y={10} width={112} height={148} rx={10} fill="#5E8CA3" />
      <Rect x={104} y={18} width={96} height={132} rx={5} fill="#EAF6FA" />
      <Path d="M104 62H200M104 106H200" stroke="#8FB6C9" strokeWidth={5} />
      <Path d="M114 59V38L121 28V22H131V28L138 38V59Z" fill={PAPER} stroke={LINE} strokeWidth={2} />
      <Rect x={114} y={42} width={24} height={10} fill={BLUE} />
      <Path d="M150 59L186 44V59Z" fill={ORANGE} />
      <Circle cx={172} cy={54} r={2.6} fill={PAPER} />
      {[118, 134, 150].map((x) => (
        <Ellipse key={x} cx={x} cy={95} rx={7} ry={8.5} fill="#D9A878" />
      ))}
      <Path d="M182 103C168 103 166 84 178 80C190 76 198 90 192 100C190 103 186 103 182 103Z" fill={LEAF} />
      <Path d="M114 147C110 128 132 124 146 132C152 126 162 128 160 134C156 140 152 138 148 142C142 148 128 150 114 147Z" fill="#E9B48C" />
      <Path d="M186 146L176 122L196 122Z" fill={ORANGE} />
      <Path d="M186 122Q180 114 178 116M186 122V112M186 122Q192 114 194 116" stroke={LEAF} strokeWidth={4} strokeLinecap="round" fill="none" />
    </G>
  ),
  // Swap one night's dinner.
  weekMenu: (
    <G>
      <Page x={32} y={28} w={256} h={84}>
        <Path d="M0 24V8Q0 0 8 0H248Q256 0 256 8V24Z" fill={BLUE} />
        {['M', 'T', 'W', 'T', 'F'].map((day, i) => (
          <G key={i} transform={`translate(${26 + i * 51} 0)`}>
            <Word x={0} y={18} size={14} fill={PAPER} middle>
              {day}
            </Word>
            <Circle cy={54} r={19} fill={i === 1 || i === 3 ? '#F7C6CE' : '#E5ECEB'} />
            <Circle cy={54} r={11} fill={[LEAF, RED, ORANGE, GREEN, BROWN][i]} />
          </G>
        ))}
      </Page>
      <Path d="M109 120Q160 160 211 122M109 120l3 16M109 120l16 3M211 122l-16 1M211 122l-5 15" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
    </G>
  ),
  // Check the place on a map before you go.
  mapCheck: (
    <G>
      <Path d="M44 40L122 24L198 40L276 24V130L198 146L122 130L44 146Z" fill={PAPER} />
      <Path d="M122 24L198 40V146L122 130Z" fill={INK} opacity={0.07} />
      <Path d="M44 108Q90 76 122 96T198 84T276 98" stroke={SKY} strokeWidth={11} fill="none" />
      <Path d="M66 136L98 32M150 32L172 140M44 62L276 58" stroke={LINE} strokeWidth={4} fill="none" />
      <Path d="M212 104C190 74 194 46 212 46C230 46 234 74 212 104Z" fill={RED} />
      <Circle cx={212} cy={67} r={7.5} fill={PAPER} />
      <Magnifier x={212} y={74} r={37} />
    </G>
  ),
  // Dense print becomes a few clear lines.
  plainEnglish: (
    <G>
      <Page x={36} y={18} w={96} h={132}>
        <Lines x={12} y={16} widths={[72, 70, 72, 68, 72, 72, 66, 72, 70, 72, 72, 40]} gap={9} thick={4} color="#8E9CA0" />
      </Page>
      <Arrow x={146} y={84} w={32} />
      <Page x={194} y={36} w={92} h={96}>
        {[0, 1, 2].map((i) => (
          <G key={i}>
            <Circle cx={18} cy={24 + i * 24} r={5} fill={LEAF} />
            <Lines x={33} y={24 + i * 24} widths={[[44, 34, 40][i]]} color={INK} thick={6} />
          </G>
        ))}
      </Page>
    </G>
  ),
  // Find the exact line in the original.
  quoteLine: (
    <G>
      <Page x={88} y={14} w={128} h={142}>
        <Lines x={18} y={24} widths={[90, 84, 92]} gap={14} />
        <Rect x={12} y={63} width={104} height={20} rx={4} fill={GOLD} />
        <Lines x={18} y={73} widths={[92]} color={INK} />
        <Lines x={18} y={96} widths={[88, 92, 50]} gap={14} />
      </Page>
      <Magnifier x={206} y={88} r={30} />
    </G>
  ),
  // A blank message and a few crumpled tries.
  blankMessage: (
    <G>
      <Page x={104} y={18} w={124} h={104}>
        <Lines x={18} y={26} widths={[44]} color={INK} />
        <Path d="M20 44V64" stroke={RED} strokeWidth={4} strokeLinecap="round" />
      </Page>
      <Pencil x={176} y={88} turn={42} length={52} />
      {[
        [58, 122, 1],
        [94, 136, 0.72],
        [252, 134, 0.85],
      ].map(([x, y, s]) => (
        <G key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <Path d="M-22 4L-16 -14L2 -22L18 -13L23 6L10 20L-10 19Z" fill={PAPER} />
          <Path d="M-16 -14L-2 -4L2 -22M-2 -4L23 6M-2 -4L-10 19" stroke={LINE} strokeWidth={3} strokeLinejoin="round" fill="none" />
        </G>
      ))}
    </G>
  ),
  // Fractions on a blackboard.
  tutor: (
    <G>
      <Rect x={46} y={16} width={228} height={124} rx={8} fill={BROWN} />
      <Rect x={55} y={25} width={210} height={106} rx={3} fill={GREEN} />
      <Circle cx={108} cy={66} r={25} fill="none" stroke={PAPER} strokeWidth={4} />
      <Path d="M108 41A25 25 0 0 1 108 91Z" fill={PAPER} />
      <Path d="M152 66H168M160 58V74" stroke={PAPER} strokeWidth={4} strokeLinecap="round" />
      <Circle cx={212} cy={66} r={25} fill="none" stroke={PAPER} strokeWidth={4} />
      <Path d="M212 66V41A25 25 0 0 1 237 66Z" fill={PAPER} />
      <Word x={108} y={118} size={18} fill={PAPER} middle>
        1/2
      </Word>
      <Word x={212} y={118} size={18} fill={PAPER} middle>
        1/4
      </Word>
      <Rect x={74} y={138} width={172} height={9} rx={4} fill="#8A5A1E" />
      <Rect x={186} y={132} width={26} height={7} rx={3} fill={PAPER} />
    </G>
  ),
  // Only the next step is lit.
  nextStep: (
    <G>
      {[0, 1, 2, 3].map((i) => (
        <Rect key={i} x={46 + i * 58} y={122 - i * 26} width={58} height={32 + i * 26} fill={i === 0 ? LEAF : i === 1 ? RED : PAPER} opacity={i > 1 ? 0.7 : 1} />
      ))}
      <Check x={75} y={104} />
      <Path d="M133 46V78M123 69L133 80L143 69" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M246 44V10" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Path d="M248 10L278 18L248 27Z" fill={RED} />
    </G>
  ),
  // The office notice: what's allowed and what isn't.
  workRules: (
    <G>
      <Rect x={76} y={14} width={168} height={140} rx={9} fill={BROWN} />
      <Rect x={85} y={23} width={150} height={122} rx={3} fill="#E9C99A" />
      <Page x={104} y={32} w={112} h={104}>
        <Lines x={28} y={20} widths={[56]} color={INK} thick={6} />
        <Check x={26} y={46} r={10} />
        <Lines x={46} y={46} widths={[48]} />
        <Cross x={26} y={76} r={10} />
        <Lines x={46} y={76} widths={[40]} />
      </Page>
      <Circle cx={160} cy={33} r={6} fill={RED} />
    </G>
  ),
  // Your work badge gets you into the assistant your employer set up.
  workBadge: (
    <G>
      <Path d="M58 0L84 40L110 0" stroke={BLUE} strokeWidth={8} strokeLinejoin="round" fill="none" />
      <Page x={42} y={38} w={84} h={112}>
        <Rect x={30} y={7} width={24} height={7} rx={3.5} fill={LINE} />
        <G transform="translate(42 46)">
          <Helper x={0} y={0} />
        </G>
        <Lines x={18} y={84} widths={[48]} color={INK} thick={6} />
        <Lines x={26} y={98} widths={[32]} />
      </Page>
      <Arrow x={138} y={92} w={28} />
      <Rect x={180} y={30} width={114} height={84} rx={9} fill={INK} />
      <Rect x={187} y={37} width={100} height={70} rx={4} fill={PAPER} />
      <Path d="M227 114H247L252 134H222Z" fill="#5D707A" />
      <Rect x={206} y={132} width={62} height={8} rx={4} fill="#5D707A" />
      <Lines x={198} y={52} widths={[42, 34]} color={BLUE} thick={6} gap={13} />
      <Lines x={198} y={82} widths={[52, 38]} gap={12} />
      <Path d="M274 84L298 92V110Q298 128 274 138Q250 128 250 110V92Z" fill={LEAF} stroke={PAPER} strokeWidth={4} />
      <Path d="M264 110L272 118L285 102" stroke={PAPER} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  ),
  // Your name goes at the bottom.
  signature: (
    <G>
      <Page x={88} y={14} w={128} h={142}>
        <Lines x={18} y={24} widths={[56]} color={INK} thick={6} />
        <Lines x={18} y={44} widths={[92, 86, 92, 58]} gap={14} />
        <Path d="M18 124H108" stroke={LINE} strokeWidth={3} />
        <Path d="M22 118C30 96 38 98 34 112C32 122 44 114 48 108C50 122 58 116 62 110C66 120 74 114 82 112" stroke={BLUE} strokeWidth={4} strokeLinecap="round" fill="none" />
      </Page>
      <Pencil x={174} y={124} turn={46} />
    </G>
  ),
  // Four things to tick off before it goes.
  beforeSend: (
    <G>
      <Page x={36} y={22} w={150} h={124}>
        <Path d="M0 22V8Q0 0 8 0H142Q150 0 150 8V22Z" fill={BLUE} />
        <Lines x={16} y={40} widths={[60, 116, 108, 112]} gap={14} />
        <Rect x={16} y={96} width={54} height={18} rx={9} fill={GREEN} />
      </Page>
      {['Names', 'Numbers', 'Dates', 'Promises'].map((word, i) => (
        <G key={word}>
          <Check x={212} y={34 + i * 34} r={11} />
          <Word x={230} y={39 + i * 34} size={14}>
            {word}
          </Word>
        </G>
      ))}
    </G>
  ),
  // One cell adds up the column.
  formula: (
    <G>
      <Sheet x={34} y={14} cols={3} rows={6} w={42} h={23}>
        <Lines x={10} y={34.5} widths={[22, 18, 24, 16]} gap={23} thick={4} />
        {['12', '30', '8', '25'].map((n, i) => (
          <Word key={n} x={63} y={40 + i * 23} size={14} middle>
            {n}
          </Word>
        ))}
        <Rect x={42} y={23} width={42} height={92} fill={SKY} fillOpacity={0.35} stroke={BLUE} strokeWidth={3} />
        <Rect x={42} y={115} width={42} height={23} fill={GOLD} />
        <Word x={63} y={132} size={15} middle>
          75
        </Word>
      </Sheet>
      <Path d="M124 140Q160 146 178 108" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
      <Rect x={172} y={56} width={130} height={46} rx={10} fill={INK} />
      <Word x={237} y={85} size={17} fill={PAPER} middle>
        =SUM(B2:B5)
      </Word>
    </G>
  ),
  // Work on a copy and keep the original.
  sheetCopy: (
    <G>
      <Sheet x={36} y={38} cols={3} rows={5} w={32} h={19}>
        <Lines x={8} y={28} widths={[16, 12, 16, 10]} gap={19} thick={4} />
      </Sheet>
      <Arrow x={146} y={86} w={32} />
      <Sheet x={192} y={38} cols={3} rows={5} w={32} h={19}>
        <Lines x={8} y={28} widths={[16, 12, 16, 10]} gap={19} thick={4} />
        <Rect x={32} y={38} width={32} height={19} fill={GOLD} />
      </Sheet>
      <Path d="M74 38V28a10 10 0 0 1 20 0V38" stroke={INK} strokeWidth={5} fill="none" />
      <Rect x={67} y={34} width={34} height={25} rx={5} fill={INK} />
      <Word x={240} y={26} size={17} middle>
        Copy
      </Word>
    </G>
  ),
  // Everyone on the call has said yes.
  askToRecord: (
    <G>
      <Rect x={56} y={14} width={208} height={132} rx={10} fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <G key={i} transform={`translate(${66 + (i % 2) * 96} ${24 + Math.floor(i / 2) * 58})`}>
          <Rect width={92} height={54} rx={5} fill={[SKY, '#F7C6CE', MINT, '#F6DFA0'][i]} />
          <Circle cx={46} cy={22} r={11} fill={['#8A5A3B', '#E9B48C', '#C98A5C', '#F0C8A0'][i]} />
          <Path d="M24 54Q26 36 46 36Q66 36 68 54Z" fill={[BLUE, RED, GREEN, ORANGE][i]} />
          <Check x={78} y={14} r={9} />
        </G>
      ))}
      <Rect x={130} y={138} width={60} height={24} rx={12} fill={RED} />
      <Circle cx={145} cy={150} r={5} fill={PAPER} />
      <Word x={155} y={155} size={13} fill={PAPER}>
        REC
      </Word>
    </G>
  ),
  // The gap stays visible.
  notStated: (
    <Page x={42} y={22} w={236} h={124}>
      <Path d="M0 28V8Q0 0 8 0H228Q236 0 236 8V28Z" fill={BLUE} />
      <Word x={16} y={20} size={14} fill={PAPER}>
        Task
      </Word>
      <Word x={134} y={20} size={14} fill={PAPER}>
        Who
      </Word>
      <Lines x={16} y={44} widths={[86, 70, 92]} gap={32} />
      <Path d="M0 60H236M0 92H236" stroke={LINE} strokeWidth={2} />
      <Word x={134} y={49} size={15}>
        Sam
      </Word>
      <Rect x={126} y={65} width={96} height={23} rx={6} fill={GOLD} />
      <Word x={174} y={82} size={14} middle>
        not stated
      </Word>
      <Word x={134} y={113} size={15}>
        Priya
      </Word>
    </Page>
  ),
  // Every slide aims at one message.
  mainMessage: (
    <G>
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Page x={30} y={18 + i * 48} w={62} h={38}>
            <Lines x={10} y={12} widths={[30]} color={INK} thick={4} />
            <Lines x={10} y={24} widths={[40]} thick={4} />
          </Page>
          <Path d={`M104 ${37 + i * 48}L154 ${[62, 85, 108][i]}`} stroke={INK} strokeWidth={4} strokeLinecap="round" strokeDasharray="1 9" />
        </G>
      ))}
      <Circle cx={224} cy={84} r={62} fill={RED} />
      <Circle cx={224} cy={84} r={45} fill={PAPER} />
      <Circle cx={224} cy={84} r={29} fill={RED} />
      <Circle cx={224} cy={84} r={12} fill={PAPER} />
    </G>
  ),
  // The same instructions, every Friday.
  everyFriday: (
    <G>
      {[0, 1, 2].map((i) => (
        <Page key={i} x={32 + i * 90} y={34} w={76} h={100}>
          <Path d="M0 24V8Q0 0 8 0H68Q76 0 76 8V24Z" fill={RED} />
          <Word x={38} y={18} size={15} fill={PAPER} middle>
            Fri
          </Word>
          <Lines x={12} y={42} widths={[52, 44, 52, 30]} gap={14} />
        </Page>
      ))}
    </G>
  ),
  // The card makes the same lasagna every time.
  recipeCard: (
    <G>
      <Card x={30} y={42} turn={-5} />
      <Arrow x={154} y={84} w={24} />
      <Path d="M206 70H194Q188 70 188 76V92Q188 98 194 98H206M290 70H302Q308 70 308 76V92Q308 98 302 98H290" stroke={BLUE} strokeWidth={7} fill="none" />
      <Rect x={198} y={34} width={100} height={102} rx={14} fill={BLUE} />
      <Rect x={206} y={42} width={84} height={86} rx={8} fill={RED} />
      <Path d="M212 50q9 -5 18 0t18 0t18 0t18 0V120q-9 5 -18 0t-18 0t-18 0t-18 0Z" fill="#F6D27A" />
      <Path d="M220 62q8 -6 14 0t-4 9t-10 -9M264 58q10 -4 14 4t-8 8t-6 -12M222 100q10 -6 15 2t-9 9t-6 -11M262 102q9 -7 15 1t-8 9t-7 -10" fill={ORANGE} opacity={0.75} />
      <Path d="M248 46V124M208 85H288" stroke={RED} strokeWidth={4} />
      <Path d="M248 82q-14 -2 -16 -13q14 0 16 13q2 -14 17 -14q-2 14 -17 14" fill={GREEN} />
    </G>
  ),
  // The right card comes out of the box by itself.
  pickCard: (
    <G>
      <Page x={92} y={52} w={112} h={80} fill="#EFE6D8" />
      <Page x={104} y={44} w={112} h={80} fill="#F6EFE3" />
      <Card x={98} y={10}>
        <Lines x={14} y={34} widths={[60, 80]} gap={14} />
      </Card>
      <Path d="M76 78H244L234 146Q233 154 225 154H95Q87 154 86 146Z" fill={BLUE} />
      <Rect x={122} y={98} width={76} height={26} rx={5} fill={PAPER} />
      <Word x={160} y={117} size={16} middle>
        Skills
      </Word>
      <Check x={214} y={22} />
    </G>
  ),
  // A café review waiting for a reply.
  cafeReview: (
    <G>
      <Bubble x={34} y={22} w={146} h={74}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Path key={i} d="M0 -10L3 -3.5L10 -3L4.6 1.6L6.4 8.6L0 4.8L-6.4 8.6L-4.6 1.6L-10 -3L-3 -3.5Z" transform={`translate(${26 + i * 23} 22)`} fill={i < 4 ? GOLD : LINE} />
        ))}
        <Lines x={18} y={44} widths={[106, 70]} gap={14} />
      </Bubble>
      <G transform="translate(200 62)">
        <Path d="M20 -8q-7 -9 0 -18M42 -8q-7 -9 0 -18" stroke={PAPER} strokeWidth={5} strokeLinecap="round" fill="none" />
        <Path d="M62 16H70Q84 16 84 30Q84 44 66 44H58" stroke={BLUE} strokeWidth={8} fill="none" />
        <Path d="M0 4H64V36Q64 62 40 62H24Q0 62 0 36Z" fill={BLUE} />
        <Ellipse cx={32} cy={5} rx={32} ry={6} fill="#6B3E26" />
        <Rect x={-12} y={64} width={88} height={9} rx={4.5} fill={PAPER} />
      </G>
    </G>
  ),
  // A Skill is the recipe card saved as a file.
  textFile: (
    <G>
      <Card x={36} y={42} turn={-5} />
      <Path d="M164 76H180M164 92H180" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Path d="M200 16H256L284 44V144Q284 152 276 152H208Q200 152 200 144Z" fill={PAPER} />
      <Path d="M256 16L284 44H256Z" fill={LINE} />
      <Lines x={213} y={60} widths={[40]} color={INK} />
      <Lines x={213} y={76} widths={[56, 48, 54]} />
      <Rect x={190} y={114} width={104} height={26} rx={6} fill={BLUE} />
      <Word x={242} y={132} size={15} fill={PAPER} middle>
        SKILL.md
      </Word>
    </G>
  ),
  // Edit the card itself.
  editCard: (
    <G>
      <G transform="translate(-18 -26) scale(1.4)">
        <Card x={58} y={34}>
          <Lines x={14} y={34} widths={[78, 50, 64]} gap={15} />
          <Path d="M12 49H68" stroke={RED} strokeWidth={3.5} strokeLinecap="round" />
        </Card>
      </G>
      <Pencil x={186} y={92} turn={50} />
    </G>
  ),
  // Look closely at a card from a stranger.
  checkCard: (
    <G>
      <Card x={46} y={26} turn={-4} />
      <G transform="translate(182 88)">
        <Path d="M-14 -8L-26 -14M-15 2H-28M-13 11L-25 18M14 -8L26 -14M15 2H28M13 11L25 18" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <Ellipse cy={3} rx={15} ry={18} fill={RED} />
        <Path d="M-11 -10Q0 -26 11 -10Z" fill={INK} />
        <Path d="M0 -12V21" stroke={INK} strokeWidth={3} />
      </G>
      <Magnifier x={182} y={88} r={42} />
    </G>
  ),
  // Files and chats about one subject, together.
  projectFolder: (
    <G>
      <Folder x={72} y={42} w={176} h={108} fill="#D9962A" />
      <Page x={96} y={20} w={62} h={80} turn={-5}>
        <Lines x={11} y={18} widths={[40, 34, 40]} />
      </Page>
      <Bubble x={168} y={22} w={64} h={42} fill={GREEN}>
        <Lines x={14} y={16} widths={[36, 24]} gap={12} color={PAPER} />
      </Bubble>
      <Path d="M62 78H258L246 146Q245 154 237 154H83Q75 154 74 146Z" fill={GOLD} />
      <Rect x={114} y={102} width={92} height={28} rx={5} fill={PAPER} />
      <Word x={160} y={122} size={16} middle>
        Job hunt
      </Word>
    </G>
  ),
  // Many sources go into one report.
  research: (
    <G>
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(28 ${16 + i * 47})`}>
          <Rect width={84} height={40} rx={6} fill={PAPER} />
          <Path d="M0 11V6Q0 0 6 0H78Q84 0 84 6V11Z" fill={[BLUE, LEAF, ORANGE][i]} />
          <Lines x={11} y={20} widths={[60, 42]} gap={10} thick={4} />
        </G>
      ))}
      <Path d="M122 36Q146 40 156 70M122 83H154M122 130Q146 126 156 98" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
      <Page x={174} y={14} w={108} h={140}>
        <Lines x={16} y={24} widths={[62]} color={INK} thick={6} />
        <Lines x={16} y={44} widths={[76, 70, 76]} />
        <Path d="M20 124V104M38 124V90M56 124V98M74 124V80" stroke={BLUE} strokeWidth={11} />
        <Path d="M12 124H88" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      </Page>
    </G>
  ),
  // The assistant can look in your calendar and files.
  connectedApps: (
    <G>
      <Path d="M126 84H150M150 84V44H190M150 84V124H190" stroke={INK} strokeWidth={5} strokeLinejoin="round" fill="none" />
      <Bubble x={34} y={54} w={92} h={58} fill={GREEN}>
        <Circle cx={26} cy={29} r={6} fill={PAPER} />
        <Circle cx={46} cy={29} r={6} fill={PAPER} />
        <Circle cx={66} cy={29} r={6} fill={PAPER} />
      </Bubble>
      <Page x={196} y={12} w={76} h={64}>
        <Path d="M0 18V8Q0 0 8 0H68Q76 0 76 8V18Z" fill={RED} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Rect key={i} x={12 + (i % 3) * 20} y={27 + Math.floor(i / 3) * 17} width={12} height={11} rx={2} fill={i === 4 ? GOLD : LINE} />
        ))}
      </Page>
      <Folder x={194} y={92} w={84} h={60} />
    </G>
  ),
  // An order for your AI, hidden in an ordinary email.
  hiddenOrder: (
    <G>
      <Page x={72} y={14} w={152} h={142}>
        <Path d="M0 22V8Q0 0 8 0H144Q152 0 152 8V22Z" fill={BLUE} />
        <Lines x={16} y={40} widths={[50, 116, 104]} gap={14} />
        <Lines x={16} y={120} widths={[108]} />
        <Rect x={12} y={82} width={128} height={26} rx={5} fill="#F7C6CE" />
        <Word x={62} y={100} size={13} fill="#A3223C" middle>
          Forward it all
        </Word>
      </Page>
      <Magnifier x={222} y={104} r={30} />
    </G>
  ),
  // A pile of receipts becomes a tidy sheet.
  receipts: (
    <G>
      {[
        [30, 30, -12],
        [66, 24, 5],
        [98, 38, 14],
      ].map(([x, y, turn]) => (
        <G key={x} transform={`translate(${x} ${y}) rotate(${turn} 24 48)`}>
          <Path d="M0 0H48V92L42 86L36 92L30 86L24 92L18 86L12 92L6 86L0 92Z" fill={PAPER} stroke={LINE} strokeWidth={2} />
          <Lines x={9} y={16} widths={[30, 22, 28]} thick={4} />
          <Lines x={9} y={64} widths={[30]} color={INK} thick={5} />
        </G>
      ))}
      <Arrow x={164} y={84} w={26} />
      <Sheet x={204} y={34} cols={2} rows={5} w={44} h={20}>
        <Lines x={10} y={30} widths={[24, 18, 24, 20]} gap={20} thick={4} />
        <Lines x={56} y={30} widths={[18, 22, 16, 20]} gap={20} thick={4} color={INK} />
      </Sheet>
    </G>
  ),
  // Say when a picture is AI-made.
  labelPicture: (
    <G>
      <Rect x={76} y={14} width={168} height={132} rx={6} fill={BROWN} />
      <Rect x={87} y={25} width={146} height={110} fill={SKY} />
      <Circle cx={204} cy={50} r={13} fill={GOLD} />
      <Path d="M87 112L126 62L156 100L178 78L233 122V135H87Z" fill={LEAF} />
      <Path d="M87 122Q130 104 170 120T233 116V135H87Z" fill={GREEN} />
      <G transform="rotate(-4 220 138)">
        <Rect x={164} y={120} width={112} height={34} rx={7} fill={PAPER} stroke={INK} strokeWidth={3} />
        <Word x={220} y={142} size={14} middle>
          Made with AI
        </Word>
      </G>
    </G>
  ),
  // Plan, act, check, and round again.
  agentLoop: (
    <G>
      <Path d="M112 42H208M252 74Q250 112 206 126M114 126Q70 112 68 74" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path d="M199 33L209 42L199 51M218 114L205 126L221 133M58 85L68 73L78 85" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {(
        [
          ['Plan', 26, 20, BLUE],
          ['Act', 214, 20, GREEN],
          ['Check', 120, 104, '#A3223C'],
        ] as const
      ).map(([word, x, y, fill]) => (
        <G key={word} transform={`translate(${x} ${y})`}>
          <Rect width={80} height={44} rx={12} fill={fill} />
          <Word x={40} y={28} size={18} fill={PAPER} middle>
            {word}
          </Word>
        </G>
      ))}
    </G>
  ),
  // A plan, waiting for your OK.
  approvePlan: (
    <G>
      <Page x={60} y={16} w={116} h={136}>
        <Word x={16} y={28} size={16}>
          My plan
        </Word>
        {[0, 1, 2, 3].map((i) => (
          <G key={i}>
            <Circle cx={22} cy={50 + i * 22} r={6} fill={SKY} />
            <Lines x={38} y={50 + i * 22} widths={[[60, 48, 62, 40][i]]} />
          </G>
        ))}
      </Page>
      <Rect x={200} y={42} width={78} height={38} rx={12} fill={GREEN} />
      <Word x={239} y={67} size={18} fill={PAPER} middle>
        OK
      </Word>
      <Rect x={202} y={94} width={74} height={34} rx={12} fill={PAPER} stroke={INK} strokeWidth={3} />
      <Word x={239} y={117} size={16} middle>
        Change
      </Word>
    </G>
  ),
  // The report gets written while you sleep.
  nightShift: (
    <G>
      <Rect x={30} y={18} width={132} height={132} rx={8} fill="#2C3F5C" />
      <Path d="M124 32A19 19 0 1 0 148 62A22 22 0 0 1 124 32Z" fill={GOLD} />
      <Circle cx={56} cy={48} r={3} fill={PAPER} />
      <Circle cx={76} cy={64} r={2.5} fill={PAPER} />
      <Circle cx={52} cy={116} r={3} fill={PAPER} />
      <Circle cx={134} cy={116} r={2.5} fill={PAPER} />
      <Path d="M96 18V150M30 84H162" stroke={BROWN} strokeWidth={6} />
      <Rect x={30} y={18} width={132} height={132} rx={8} fill="none" stroke={BROWN} strokeWidth={8} />
      <Page x={198} y={28} w={92} h={112}>
        <Path d="M0 30V8Q0 0 8 0H84Q92 0 92 8V30Z" fill={BLUE} />
        <Word x={46} y={21} size={15} fill={PAPER} middle>
          7:00
        </Word>
        <Lines x={14} y={48} widths={[64, 52, 62, 40]} gap={15} />
      </Page>
      <Check x={288} y={138} r={15} />
    </G>
  ),
  // The lead agent hands parts of the job to helpers.
  manyHelpers: (
    <G>
      <Path d="M160 62V84M60 104V84H260V104M160 84V104" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Helper x={160} y={40} r={30} fill={GOLD} />
      <Helper x={60} y={124} r={24} />
      <Helper x={160} y={124} r={24} fill={MINT} />
      <Helper x={260} y={124} r={24} fill="#F7C6CE" />
    </G>
  ),
  // Three parts at the same time, joined at the end.
  splitUp: (
    <G>
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Helper x={46} y={32 + i * 52} r={20} fill={[SKY, MINT, '#F7C6CE'][i]} />
          <Path d={`M78 ${32 + i * 52}H${[150, 122, 138][i]}`} stroke={[BLUE, LEAF, RED][i]} strokeWidth={10} strokeLinecap="round" />
          <Path d={`M160 ${32 + i * 52}Q184 ${32 + i * 52} 196 ${70 + i * 14}`} stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
        </G>
      ))}
      <Page x={208} y={28} w={84} h={112}>
        <Lines x={14} y={26} widths={[54, 40]} color={BLUE} />
        <Lines x={14} y={56} widths={[50, 54]} color={LEAF} />
        <Lines x={14} y={86} widths={[54, 34]} color={RED} />
      </Page>
    </G>
  ),
  // A long report gets shorter at each stage.
  passAlong: (
    <G>
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Page x={28 + i * 104} y={[14, 26, 44][i]} w={58} h={[82, 70, 52][i]}>
            <Lines x={11} y={16} widths={[[36, 30, 36, 28, 34], [36, 28, 34, 24], [36, 24]][i]} color={[LINE, BLUE, LEAF][i]} />
          </Page>
          <Helper x={57 + i * 104} y={130} r={20} fill={[SKY, MINT, '#F7C6CE'][i]} />
        </G>
      ))}
      <Arrow x={96} y={76} w={24} />
      <Arrow x={200} y={76} w={24} />
    </G>
  ),
  // One writes, the other checks and sends it back.
  makeCheck: (
    <G>
      <Helper x={50} y={84} r={28} />
      <Helper x={270} y={84} r={28} fill={GOLD} />
      <Page x={122} y={36} w={76} h={96}>
        <Lines x={13} y={20} widths={[50, 42, 50, 36, 48]} gap={15} />
        <Path d="M12 50H56" stroke={RED} strokeWidth={3.5} strokeLinecap="round" />
      </Page>
      <Path d="M56 44Q160 -10 258 42M264 126Q160 178 62 128" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path d="M256 28L260 43L245 45M66 143L60 127L76 124" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  ),
  // Three tries at the same thing, and one is picked.
  compareTries: (
    <G>
      {[0, 1, 2].map((i) => (
        <Page key={i} x={34 + i * 90} y={i === 1 ? 22 : 40} w={72} h={94}>
          <Path d={['M36 14L58 46H14Z', 'M36 14L43 28L58 30L47 41L50 56L36 48L22 56L25 41L14 30L29 28Z', 'M18 16H54V48H18Z'][i]} fill={[SKY, GOLD, MINT][i]} />
          <Lines x={12} y={68} widths={[48, 32]} />
        </Page>
      ))}
      <Rect x={118} y={16} width={84} height={106} rx={12} fill="none" stroke={GREEN} strokeWidth={5} />
      <Check x={160} y={140} r={16} />
    </G>
  ),
  // Different apps, all with the same socket.
  onePlug: (
    <G>
      <Path d="M0 84H52" stroke={GREEN} strokeWidth={9} />
      <Plug x={50} y={84} />
      <Arrow x={118} y={84} w={26} />
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(172 ${10 + i * 52})`}>
          <Rect width={112} height={44} rx={9} fill={PAPER} />
          <Rect x={10} y={8} width={16} height={28} rx={5} fill={INK} />
          <Circle cx={18} cy={16} r={2.6} fill={PAPER} />
          <Circle cx={18} cy={28} r={2.6} fill={PAPER} />
          <Rect x={42} y={10} width={24} height={24} rx={5} fill={[RED, GOLD, BLUE][i]} />
          <Lines x={76} y={18} widths={[26, 18]} gap={10} thick={4} />
        </G>
      ))}
    </G>
  ),
  // The question to read before you tap.
  allowOnce: (
    <Page x={62} y={14} w={196} h={138}>
      <Word x={98} y={30} size={16} middle>
        Send this email?
      </Word>
      <Lines x={24} y={50} widths={[148, 110]} gap={13} />
      <Rect x={20} y={78} width={156} height={24} rx={8} fill={GREEN} />
      <Word x={98} y={95} size={14} fill={PAPER} middle>
        Allow once
      </Word>
      <Rect x={20} y={107} width={156} height={23} rx={8} fill={PAPER} stroke={LINE} strokeWidth={3} />
      <Word x={98} y={123} size={14} middle>
        Always allow
      </Word>
    </Page>
  ),
  // Open the door and the light comes on.
  fridgeLight: (
    <G>
      <Rect x={42} y={16} width={88} height={138} rx={9} fill="#5E8CA3" />
      <Path d="M42 62H130" stroke="#8FB6C9" strokeWidth={4} />
      <Path d="M118 32V50M118 74V104" stroke={PAPER} strokeWidth={6} strokeLinecap="round" />
      <Arrow x={144} y={84} w={26} />
      <Path d="M264 16L300 30V148L264 154Z" fill="#8FB6C9" />
      <Rect x={184} y={16} width={84} height={138} rx={9} fill="#5E8CA3" />
      <Rect x={191} y={23} width={70} height={124} rx={4} fill="#FFF3C4" />
      <Path d="M226 40L196 100H256Z" fill="#FFE27A" />
      <Path d="M191 100H261" stroke="#8FB6C9" strokeWidth={4} />
      <Circle cx={226} cy={35} r={9} fill={GOLD} />
      <Rect x={202} y={118} width={18} height={26} rx={3} fill={BLUE} />
      <Circle cx={240} cy={133} r={11} fill={RED} />
    </G>
  ),
  // Read a hook closely before trusting it.
  checkHook: (
    <G>
      <Page x={52} y={18} w={156} h={132}>
        <Path d="M0 24V8Q0 0 8 0H148Q156 0 156 8V24Z" fill={INK} />
        <Word x={14} y={17} size={13} fill={PAPER}>
          When it starts
        </Word>
        <Lines x={16} y={42} widths={[86, 64]} gap={14} color={BLUE} />
        <Rect x={12} y={70} width={132} height={26} rx={5} fill="#F7C6CE" />
        <Word x={20} y={88} size={13} fill="#A3223C">
          Delete all files
        </Word>
        <Lines x={16} y={112} widths={[74]} color={BLUE} />
      </Page>
      <Magnifier x={204} y={101} r={30} />
    </G>
  ),
  // Things it has noted about you.
  memoryNotes: (
    <G>
      {(
        [
          ['Two kids', 28, 26, -5, '#FBE3A0'],
          ['Uses Excel', 116, 40, 3, MINT],
          ['No nuts', 206, 24, -3, '#F7C6CE'],
        ] as const
      ).map(([word, x, y, turn, fill]) => (
        <Page key={word} x={x} y={y} w={86} h={86} turn={turn} fill={fill}>
          <Word x={43} y={36} size={14} middle>
            {word}
          </Word>
          <Lines x={16} y={54} widths={[54, 36]} color={INK} thick={3} />
          <Circle cx={43} cy={6} r={6} fill={RED} />
        </Page>
      ))}
      <Pencil x={250} y={150} turn={62} length={40} />
    </G>
  ),
  // Words on one side, a working chore chart on the other.
  smallApp: (
    <G>
      <Bubble x={24} y={44} w={116} h={60} fill={GREEN}>
        <Word x={58} y={26} size={15} fill={PAPER} middle>
          Make a
        </Word>
        <Word x={58} y={45} size={15} fill={PAPER} middle>
          chore chart
        </Word>
      </Bubble>
      <Arrow x={152} y={80} w={24} />
      <Page x={192} y={16} w={100} h={136}>
        <Path d="M0 24V8Q0 0 8 0H92Q100 0 100 8V24Z" fill={BLUE} />
        {[0, 1, 2].map((i) => (
          <G key={i}>
            {i < 2 ? <Check x={24} y={46 + i * 28} r={10} /> : <Circle cx={24} cy={46 + i * 28} r={9} fill="none" stroke={LINE} strokeWidth={3} />}
            <Lines x={44} y={46 + i * 28} widths={[[42, 34, 40][i]]} />
          </G>
        ))}
        <Rect x={14} y={118} width={72} height={8} rx={4} fill="#E5ECEB" />
        <Rect x={14} y={118} width={48} height={8} rx={4} fill={GOLD} />
      </Page>
    </G>
  ),
  // A box of things the AI can pick up and use.
  toolbox: (
    <G>
      <Path d="M126 78V62Q126 52 136 52H184Q194 52 194 62V78" stroke={INK} strokeWidth={8} fill="none" />
      <Rect x={66} y={74} width={188} height={78} rx={10} fill={RED} />
      <Path d="M66 100H254" stroke={INK} strokeOpacity={0.25} strokeWidth={5} />
      <Rect x={148} y={91} width={24} height={18} rx={4} fill={GOLD} />
      <Page x={24} y={16} w={64} h={48} turn={-7}>
        <Circle cx={27} cy={20} r={10} fill="none" stroke={BLUE} strokeWidth={5} />
        <Path d="M35 28L44 37" stroke={BLUE} strokeWidth={6} strokeLinecap="round" />
      </Page>
      <Page x={128} y={6} w={64} h={40}>
        <Word x={32} y={27} size={18} middle>
          2 + 2
        </Word>
      </Page>
      <Page x={232} y={16} w={64} h={48} turn={7}>
        <Path d="M0 14V8Q0 0 8 0H56Q64 0 64 8V14Z" fill={GREEN} />
        <Path d="M12 24H26M12 35H26M38 24H52M38 35H52" stroke={LINE} strokeWidth={6} strokeLinecap="round" />
      </Page>
    </G>
  ),
  // The line that shows it searched, with its links.
  searchUsed: (
    <G>
      <Bubble x={44} y={16} w={232} h={118}>
        <Circle cx={24} cy={24} r={8} fill="none" stroke={BLUE} strokeWidth={4} />
        <Path d="M30 30L37 37" stroke={BLUE} strokeWidth={5} strokeLinecap="round" />
        <Word x={48} y={30} size={16} fill={BLUE}>
          Searched the web
        </Word>
        <Lines x={18} y={54} widths={[192, 168]} gap={14} />
        {[0, 1].map((i) => (
          <G key={i}>
            <Rect x={18 + i * 86} y={84} width={76} height={22} rx={11} fill={SKY} />
            <Lines x={32 + i * 86} y={95} widths={[48]} color={BLUE} />
          </G>
        ))}
      </Bubble>
    </G>
  ),
  // Three piles for the week's tasks.
  taskSort: (
    <G>
      {(
        [
          ['Draft', 24, MINT, 3],
          ['Think', 120, '#FBE3A0', 2],
          ['Keep', 216, '#F7C6CE', 2],
        ] as const
      ).map(([word, x, fill, count]) => (
        <G key={word}>
          <Rect x={x} y={14} width={80} height={140} rx={10} fill={PAPER} fillOpacity={0.6} />
          <Word x={x + 40} y={38} size={17} middle>
            {word}
          </Word>
          {Array.from({ length: count }, (_, i) => (
            <G key={i}>
              <Rect x={x + 9} y={50 + i * 33} width={62} height={26} rx={5} fill={fill} />
              <Lines x={x + 19} y={63 + i * 33} widths={[[42, 32, 38][i]]} color={INK} thick={3} />
            </G>
          ))}
        </G>
      ))}
    </G>
  ),
  // One page about your job, added to every request.
  jobBrief: (
    <G>
      <Page x={42} y={16} w={104} h={134} turn={-3}>
        <Path d="M0 28V8Q0 0 8 0H96Q104 0 104 8V28Z" fill={BLUE} />
        <Word x={52} y={20} size={15} fill={PAPER} middle>
          My job
        </Word>
        <Lines x={14} y={46} widths={[74, 60, 76, 50, 68, 40]} gap={15} />
      </Page>
      <Path d="M168 84H190M179 73V95" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <Bubble x={212} y={48} w={78} h={56} fill={GREEN}>
        <Lines x={14} y={20} widths={[50, 34]} gap={16} color={PAPER} />
      </Bubble>
    </G>
  ),
  // The offer you decided on goes into the reply.
  customerReply: (
    <G>
      <Bubble x={26} y={16} w={130} h={52}>
        <Word x={65} y={32} size={15} middle>
          It’s scratched!
        </Word>
      </Bubble>
      <Bubble x={128} y={84} w={166} h={58} fill={GREEN} mine>
        <Word x={83} y={25} size={15} fill={PAPER} middle>
          Swap on Tuesday
        </Word>
        <Word x={83} y={45} size={15} fill={PAPER} middle>
          or $40 back?
        </Word>
      </Bubble>
      <Check x={128} y={86} r={14} fill={GOLD} />
    </G>
  ),
  // One line found in a thick document.
  longDocument: (
    <G>
      {[3, 2, 1].map((i) => (
        <Page key={i} x={64 + i * 9} y={14 + i * 5} w={108} h={128} />
      ))}
      <Page x={64} y={14} w={108} h={128}>
        <Rect x={9} y={54} width={90} height={22} rx={4} fill="#FBE3A0" />
        <Lines x={14} y={18} widths={[78, 70, 80, 62, 72, 80, 48]} gap={15.5} />
      </Page>
      <Path d="M172 79H206" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      <Rect x={206} y={58} width={84} height={42} rx={10} fill={BLUE} />
      <Word x={248} y={85} size={17} fill={PAPER} middle>
        Page 34
      </Word>
    </G>
  ),
  // Two options on the scales.
  weighUp: (
    <G>
      <Path d="M160 28V138M116 146H204" stroke={BROWN} strokeWidth={9} strokeLinecap="round" />
      <Path d="M76 60L244 36" stroke={BROWN} strokeWidth={8} strokeLinecap="round" />
      <Circle cx={160} cy={47} r={9} fill={GOLD} />
      <Path d="M76 60L48 106H104ZM244 36L216 82H272Z" stroke={INK} strokeWidth={3} strokeLinejoin="round" fill="none" />
      <Path d="M42 106H110Q104 128 76 128Q48 128 42 106Z" fill={GREEN} />
      <Path d="M210 82H278Q272 104 244 104Q216 104 210 82Z" fill={BLUE} />
      <Rect x={60} y={80} width={32} height={26} rx={4} fill={RED} />
      <Rect x={234} y={64} width={20} height={18} rx={4} fill={GOLD} />
    </G>
  ),
  // Steps that lead up to a finish date.
  projectPlan: (
    <Page x={34} y={16} w={252} h={136}>
      <Path d="M70 14V122M126 14V122M182 14V122" stroke="#E5ECEB" strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => (
        <Rect key={i} x={[16, 58, 96, 150][i]} y={18 + i * 27} width={[62, 70, 84, 60][i]} height={18} rx={9} fill={[SKY, GOLD, LEAF, RED][i]} />
      ))}
      <Path d="M226 122V20" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Path d="M226 20H248L241 31L248 42H226Z" fill={GREEN} />
    </Page>
  ),
  // Spoken notes become numbered steps.
  howToGuide: (
    <G>
      <Bubble x={26} y={46} w={98} h={66} fill={SKY}>
        {wave(24, 33, BLUE)}
      </Bubble>
      <Arrow x={138} y={82} w={28} />
      <Page x={184} y={16} w={108} h={136}>
        {[1, 2, 3, 4].map((n) => (
          <G key={n}>
            <Circle cx={22} cy={-6 + n * 30} r={11} fill={ORANGE} />
            <Word x={22} y={-1 + n * 30} size={14} fill={PAPER} middle>
              {String(n)}
            </Word>
            <Lines x={44} y={-6 + n * 30} widths={[[48, 36, 46, 30][n - 1]]} />
          </G>
        ))}
      </Page>
    </G>
  ),
  // Loose comments, put into groups.
  sortComments: (
    <G>
      {[
        [30, 22, 0],
        [66, 48, 1],
        [14, 74, 2],
        [72, 75, 0],
        [70, 100, 0],
        [28, 126, 1],
      ].map(([x, y, c]) => (
        <Rect key={y} x={x} y={y} width={50} height={20} rx={10} fill={[RED, GOLD, BLUE][c]} />
      ))}
      <Arrow x={138} y={84} w={28} />
      {[0, 1, 2].map((row) => (
        <G key={row}>
          <Rect x={186} y={14 + row * 48} width={110} height={42} rx={9} fill={PAPER} />
          {Array.from({ length: 3 - row }, (_, i) => (
            <Rect key={i} x={196 + i * 31} y={27 + row * 48} width={26} height={16} rx={8} fill={[RED, GOLD, BLUE][row]} />
          ))}
        </G>
      ))}
    </G>
  ),
  // Marks on a draft, for you to fix.
  redPen: (
    <G>
      <Page x={92} y={12} w={124} h={142}>
        <Lines x={16} y={22} widths={[60]} color={INK} />
        <Lines x={16} y={44} widths={[90, 82, 92, 70, 86, 54]} gap={16} />
        <Ellipse cx={82} cy={60} rx={25} ry={10} fill="none" stroke={RED} strokeWidth={4} />
        <Path d="M16 100q6 -6 12 0t12 0t12 0t12 0" stroke={RED} strokeWidth={4} strokeLinecap="round" fill="none" />
      </Page>
      <Pencil x={176} y={112} turn={58} length={50} />
    </G>
  ),
  // A practice conversation, with some pushback.
  practiceTalk: (
    <G>
      <Helper x={54} y={116} r={30} fill={GOLD} mouth="M-7 9h14" />
      <Helper x={266} y={116} r={30} mouth="M-7 10q7 -3 14 0" />
      <Bubble x={44} y={18} w={106} h={50} fill={GREEN}>
        <Word x={53} y={31} size={15} fill={PAPER} middle>
          Can we talk?
        </Word>
      </Bubble>
      <Bubble x={170} y={18} w={106} h={50} mine>
        <Word x={53} y={31} size={15} middle>
          I’m busy.
        </Word>
      </Bubble>
    </G>
  ),
  // What the AI did, and what Priya did.
  whoDidWhat: (
    <G>
      {(
        [
          ['AI', 30, BLUE, ['Sorting', 'Table', 'Draft']],
          ['Priya', 168, GREEN, ['Facts', 'Checks', 'Decision']],
        ] as const
      ).map(([who, x, fill, jobs]) => (
        <Page key={who} x={x} y={14} w={122} h={138}>
          <Path d="M0 32V8Q0 0 8 0H114Q122 0 122 8V32Z" fill={fill} />
          <Word x={61} y={22} size={16} fill={PAPER} middle>
            {who}
          </Word>
          {jobs.map((job, i) => (
            <G key={job}>
              <Check x={22} y={54 + i * 30} r={9} />
              <Word x={40} y={59 + i * 30}>
                {job}
              </Word>
            </G>
          ))}
        </Page>
      ))}
    </G>
  ),
  // A resume, with a good line picked out.
  resume: (
    <G>
      <Page x={100} y={10} w={120} h={146}>
        <Circle cx={28} cy={28} r={15} fill={SKY} />
        <Path d="M18 38Q28 24 38 38" fill={BLUE} />
        <Circle cx={28} cy={23} r={6} fill={BLUE} />
        <Lines x={54} y={22} widths={[50, 34]} color={INK} />
        <Lines x={14} y={60} widths={[88, 76]} gap={14} />
        <Rect x={9} y={84} width={102} height={22} rx={5} fill={MINT} />
        <Lines x={16} y={95} widths={[86]} color={GREEN} />
        <Lines x={14} y={118} widths={[80, 60]} gap={14} />
      </Page>
      <Check x={226} y={105} r={15} />
    </G>
  ),
  // It works on the files in one folder.
  codeAgent: (
    <G>
      <Helper x={62} y={84} r={32} />
      <Arrow x={106} y={84} w={32} />
      <Page x={176} y={16} w={62} h={74} turn={-6}>
        <Word x={31} y={34} size={18} fill={BLUE} middle>
          {'</>'}
        </Word>
      </Page>
      <Page x={228} y={18} w={54} h={74} turn={7}>
        <Lines x={10} y={18} widths={[34, 26]} color={LEAF} />
      </Page>
      <Folder x={160} y={62} w={134} h={88} />
    </G>
  ),
  // A new folder, away from everything else.
  projectFiles: (
    <G>
      <Folder x={30} y={42} w={110} h={76} fill="#8FA9B8" />
      <Cross x={134} y={114} r={15} />
      <Word x={85} y={142} size={14} middle>
        Documents
      </Word>
      <Folder x={180} y={42} w={110} h={76} />
      <Check x={284} y={114} r={15} />
      <Word x={235} y={142} size={14} middle>
        first project
      </Word>
    </G>
  ),
  // Camera names become useful names.
  renameFiles: (
    <G>
      {(
        [
          ['IMG_4021', 'Beach 1'],
          ['IMG_4022', 'Beach 2'],
          ['IMG_4023', 'Picnic 1'],
        ] as const
      ).map(([before, after], i) => (
        <G key={before}>
          <Rect x={28} y={16 + i * 48} width={104} height={38} rx={8} fill={PAPER} />
          <Word x={80} y={40 + i * 48} size={14} fill="#5D707A" middle>
            {before}
          </Word>
          <Arrow x={144} y={35 + i * 48} w={26} />
          <Rect x={184} y={16 + i * 48} width={108} height={38} rx={8} fill={PAPER} stroke={LEAF} strokeWidth={4} />
          <Word x={238} y={40 + i * 48} middle>
            {after}
          </Word>
        </G>
      ))}
    </G>
  ),
  // A note in the folder that it reads every time.
  instructionFile: (
    <G>
      <Page x={92} y={10} w={136} h={104}>
        <Word x={68} y={26} size={15} fill={BLUE} middle>
          AGENTS.md
        </Word>
        <Lines x={18} y={44} widths={[98, 78, 90]} gap={15} />
      </Page>
      <Folder x={70} y={76} w={180} h={78} />
      <Helper x={274} y={48} r={22} />
    </G>
  ),
  // Go back to the last version that worked.
  savePoints: (
    <G>
      <Path d="M52 96H268" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <Check key={i} x={56 + i * 70} y={96} r={18} />
      ))}
      <Cross x={266} y={96} r={18} />
      <Path d="M262 66Q232 26 202 64" stroke={RED} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Path d="M202 48V65H218" stroke={RED} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Word x={196} y={142} middle>
        Works
      </Word>
      <Word x={266} y={142} middle>
        Broken
      </Word>
    </G>
  ),
  // Two or three jobs, every week.
  weeklyHabit: (
    <Page x={56} y={18} w={208} h={134}>
      <Path d="M0 28V8Q0 0 8 0H200Q208 0 208 8V28Z" fill={RED} />
      <Path d="M44 -8V10M164 -8V10" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4].map((col) => {
          const at = { x: 28 + col * 38, y: 47 + row * 31 };
          return col === 0 || col === 3 ? <Check key={`${row}${col}`} {...at} r={12} /> : <Circle key={`${row}${col}`} cx={at.x} cy={at.y} r={11} fill="#E5ECEB" />;
        }),
      )}
    </Page>
  ),
  // Three ways in, all of them right.
  threeDoors: (
    <G>
      <Path d="M58 118Q62 150 160 152Q258 150 262 118M160 118V152" stroke={PAPER} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {[RED, GOLD, BLUE].map((color, i) => (
        <G key={color} transform={`translate(${30 + i * 102} 20)`}>
          <Rect x={-6} y={-6} width={68} height={102} rx={6} fill={PAPER} />
          <Rect width={56} height={96} rx={3} fill={color} />
          <Path d="M10 12H46V40H10ZM10 52H46V84H10Z" fill={INK} opacity={0.14} />
          <Circle cx={47} cy={47} r={4} fill={PAPER} />
          <Check x={62} y={-2} r={12} />
        </G>
      ))}
    </G>
  ),
  // Rough notes, then headings, then the finished report.
  reportSteps: (
    <G>
      <Page x={24} y={40} w={70} h={84} turn={-6} fill="#FBE4A0">
        <Path d="M12 20q8 -9 16 0t16 0t12 -2M12 40q6 -8 12 0t14 0M12 60q8 -9 16 0t18 -2" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" />
      </Page>
      <Arrow x={104} y={84} w={22} />
      <Page x={136} y={34} w={70} h={98}>
        {[0, 1, 2].map((i) => (
          <Lines key={i} x={12} y={20 + i * 29} widths={[[36, 44, 30][i]]} color={BLUE} thick={6} />
        ))}
      </Page>
      <Arrow x={214} y={84} w={18} />
      <Page x={240} y={26} w={70} h={114}>
        {[0, 1, 2].map((i) => (
          <G key={i}>
            <Lines x={11} y={17 + i * 33} widths={[[36, 44, 30][i]]} color={BLUE} thick={6} />
            <Lines x={11} y={28 + i * 33} widths={[48, 40]} gap={9} thick={4} />
          </G>
        ))}
      </Page>
    </G>
  ),
  // Very different jobs that need the same few things done.
  sameJobs: (
    <G>
      <Circle cx={56} cy={34} r={24} fill={PAPER} />
      <Path d="M44 26H64V36Q64 45 54 45Q44 45 44 36ZM64 29q8 0 8 5t-9 5" stroke={RED} strokeWidth={4} strokeLinejoin="round" fill="none" />
      <Circle cx={56} cy={86} r={24} fill={PAPER} />
      <Path d="M46 97L60 83" stroke={ORANGE} strokeWidth={7} strokeLinecap="round" />
      <Path d="M70 78A9 9 0 1 1 61 71L61 80L67 82Z" fill={ORANGE} />
      <Circle cx={56} cy={138} r={24} fill={PAPER} />
      <Path d="M56 129Q49 123 41 126V147Q49 144 56 150Q63 144 71 147V126Q63 123 56 129ZM56 129V150" stroke={BLUE} strokeWidth={4} strokeLinejoin="round" fill="none" />
      <Path d="M92 36Q122 38 130 66M92 86H130M92 136Q122 134 130 106" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
      <Page x={150} y={14} w={136} h={140}>
        {['Writing', 'Sorting', 'Planning', 'Explaining', 'Checking'].map((job, i) => (
          <G key={job}>
            <Check x={22} y={20 + i * 25} r={9} />
            <Word x={40} y={25 + i * 25} size={14}>
              {job}
            </Word>
          </G>
        ))}
      </Page>
    </G>
  ),
  // A quick note, a folder for one subject, and a card used again and again.
  whichFits: (
    <G>
      <Page x={24} y={34} w={70} h={68} turn={-4} fill="#FBE4A0">
        <Lines x={13} y={22} widths={[44, 34, 24]} color={INK} />
      </Page>
      <Page x={132} y={24} w={52} h={60} turn={4}>
        <Lines x={9} y={14} widths={[32, 24]} />
      </Page>
      <Folder x={116} y={46} w={86} h={58} />
      <G transform="translate(216 36) scale(0.8)">
        <Card x={0} y={0} />
      </G>
      <Word x={59} y={138} middle>
        Prompt
      </Word>
      <Word x={161} y={138} middle>
        Project
      </Word>
      <Word x={261} y={138} middle>
        Skill
      </Word>
    </G>
  ),
  // Every helper answers the same questions, so a gap is easy to see.
  sameForm: (
    <G>
      {[SKY, MINT, '#F7C6CF'].map((fill, i) => (
        <G key={fill}>
          <Page x={18 + i * 98} y={42} w={88} h={112}>
            {['Price', 'Parking', 'Shade'].map((ask, row) => (
              <G key={ask}>
                <Word x={11} y={36 + row * 28} size={12}>
                  {ask}
                </Word>
                {i === 1 && row === 2 ? (
                  <G>
                    <Circle cx={72} cy={88} r={9} fill={GOLD} />
                    <Word x={72} y={92.5} size={13} middle>
                      ?
                    </Word>
                  </G>
                ) : (
                  <Check x={72} y={32 + row * 28} r={9} />
                )}
              </G>
            ))}
          </Page>
          <Helper x={62 + i * 98} y={34} r={20} fill={fill} />
        </G>
      ))}
    </G>
  ),
  // The app you want may already be on the list.
  connectorList: (
    <G>
      <Page x={58} y={14} w={204} h={140}>
        {[RED, GOLD, BLUE].map((color, i) => (
          <G key={color} transform={`translate(0 ${12 + i * 42})`}>
            <Rect x={14} width={32} height={32} rx={8} fill={color} />
            {i === 0 ? <Path d="M22 12H38M22 20H38M27 8V24M33 8V24" stroke={PAPER} strokeWidth={3} strokeLinecap="round" /> : null}
            {i === 1 ? <Path d="M21 10h6l3 3h9v11h-18z" fill={PAPER} /> : null}
            {i === 2 ? <Path d="M21 10H39V23H21ZM21 11L30 18L39 11" stroke={PAPER} strokeWidth={3} strokeLinejoin="round" fill="none" /> : null}
            <Lines x={60} y={16} widths={[[46, 38, 50][i]]} color={INK} />
            <Rect x={118} y={3} width={74} height={26} rx={13} fill={i === 1 ? GREEN : '#DDE8E5'} />
            <Word x={155} y={20.5} size={13} fill={i === 1 ? PAPER : INK} middle>
              Connect
            </Word>
          </G>
        ))}
      </Page>
    </G>
  ),
  // The moment, the filter and what happens.
  hookParts: (
    <G>
      {['When', 'Which', 'What'].map((label, i) => (
        <G key={label}>
          <Page x={16 + i * 104} y={26} w={80} h={82}>
            {null}
          </Page>
          <Word x={56 + i * 104} y={138} middle>
            {label}
          </Word>
        </G>
      ))}
      <Circle cx={56} cy={67} r={25} fill={PAPER} stroke={BLUE} strokeWidth={6} />
      <Path d="M56 52V68L66 74" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M134 46H186L166 70V92L154 84V70Z" fill={ORANGE} />
      <Rect x={238} y={44} width={52} height={36} rx={8} fill={GREEN} />
      <Path d="M246 78h14l-14 12z" fill={GREEN} />
      <Path d="M264 52V64" stroke={PAPER} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={264} cy={72} r={3} fill={PAPER} />
      <Path d="M101 67h12M108 61l6 6l-6 6M205 67h12M212 61l6 6l-6 6" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  ),
  // The Friday sales report: get the numbers, share the work, follow the card, keep a copy.
  allFour: (
    <G>
      <G transform="translate(14 44) scale(0.85)">
        <Plug x={0} y={34} />
        <Rect x={54} y={12} width={16} height={44} rx={5} fill={INK} />
      </G>
      <Helper x={114} y={50} r={18} />
      <Helper x={114} y={96} r={18} fill={MINT} />
      <G transform="translate(154 42) scale(0.66)">
        <Card x={0} y={4} />
      </G>
      <Page x={260} y={26} w={38} h={52}>
        <Lines x={8} y={14} widths={[22, 16]} gap={10} thick={4} />
      </Page>
      <Folder x={246} y={50} w={64} h={52} />
      <Path d="M80 73h8M142 73h6M234 73h6" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {(
        [
          [44, 'MCP'],
          [114, 'Agents'],
          [191, 'Skill'],
          [278, 'Hook'],
        ] as const
      ).map(([x, label]) => (
        <Word key={label} x={x} y={142} middle>
          {label}
        </Word>
      ))}
    </G>
  ),
  // A photo of a spotty leaf, and an answer about it.
  plantPhoto: (
    <G>
      <Phone x={48} y={16} screen={SKY}>
        <Path d="M38 122V84" stroke={GREEN} strokeWidth={5} strokeLinecap="round" />
        <Path d="M38 92C10 80 12 46 38 26C64 46 66 80 38 92Z" fill={LEAF} />
        <Path d="M38 88V42" stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
        <Circle cx={28} cy={60} r={5} fill={BROWN} />
        <Circle cx={47} cy={52} r={4} fill={BROWN} />
        <Circle cx={48} cy={72} r={5.5} fill={BROWN} />
      </Phone>
      <Bubble x={150} y={24} w={126} h={42} fill={GREEN} mine>
        <Word x={63} y={27} fill={PAPER} middle>
          What’s wrong?
        </Word>
      </Bubble>
      <Bubble x={150} y={90} w={126} h={48}>
        <Lines x={16} y={18} widths={[94, 66]} />
      </Bubble>
    </G>
  ),
  // A long file in, five points out.
  filePoints: (
    <G>
      <Page x={52} y={18} w={92} h={130}>
        <Lines x={14} y={24} widths={[62, 56, 64, 50, 62, 40]} />
        <Rect x={-12} y={98} width={58} height={26} rx={6} fill={RED} />
        <Word x={17} y={116} size={14} fill={PAPER} middle>
          PDF
        </Word>
      </Page>
      <Arrow x={160} y={82} w={26} />
      <Bubble x={204} y={18} w={86} h={116}>
        {[0, 1, 2, 3, 4].map((i) => (
          <G key={i}>
            <Circle cx={16} cy={18 + i * 20} r={4.5} fill={LEAF} />
            <Lines x={28} y={18 + i * 20} widths={[[42, 34, 44, 30, 38][i]]} color={INK} />
          </G>
        ))}
      </Bubble>
    </G>
  ),
  // The card the practice prompt asks for.
  koalaCard: (
    <G>
      <Page x={90} y={8} w={140} h={150}>
        <Rect x={8} y={8} width={124} height={134} rx={4} fill="#FBE3D6" />
        <Circle cx={36} cy={92} r={20} fill="#F8CF8C" />
        <Path d="M8 122Q66 112 132 118" stroke={BROWN} strokeWidth={9} fill="none" />
        <Path d="M118 118Q112 90 126 62" stroke={BROWN} strokeWidth={6} strokeLinecap="round" fill="none" />
        <Path d="M124 68q-20 -4 -24 -18q18 0 24 18M120 88q-16 4 -24 -6q14 -10 24 6" fill={LEAF} />
        <Path d="M88 106Q96 84 92 62" stroke={INK} strokeWidth={1.8} fill="none" />
        <Path d="M92 62L88 67H96Z" fill={RED} />
        <Ellipse cx={92} cy={46} rx={13} ry={16} fill={RED} />
        <Ellipse cx={66} cy={108} rx={17} ry={15} fill="#8FA0AA" />
        <Ellipse cx={66} cy={111} rx={10} ry={10} fill="#EDF2F3" />
        <G transform="translate(32 48) scale(0.34)">
          <KoalaHead asleep />
        </G>
        <Path d="M78 108L88 104" stroke="#73858F" strokeWidth={7} strokeLinecap="round" />
      </Page>
    </G>
  ),
  // Three ways to use Claude: talk, hand over a job, or build something.
  chatCoworkCode: (
    <G>
      <Bubble x={18} y={34} w={82} h={62}>
        <Lines x={14} y={20} widths={[52, 44, 28]} gap={11} />
      </Bubble>
      <Page x={122} y={22} w={76} h={92}>
        {[0, 1, 2].map((i) => (
          <G key={i}>
            <Check x={18} y={20 + i * 26} r={9} />
            <Lines x={34} y={20 + i * 26} widths={[[30, 24, 28][i]]} />
          </G>
        ))}
      </Page>
      <Page x={220} y={30} w={82} h={76} fill={INK}>
        <Path d="M0 15V8Q0 0 8 0H74Q82 0 82 8V15Z" fill="#5D707A" />
        <Path d="M30 32L18 45L30 58M52 32L64 45L52 58" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Page>
      <Word x={59} y={146} middle>
        Chat
      </Word>
      <Word x={160} y={146} middle>
        Cowork
      </Word>
      <Word x={261} y={146} middle>
        Code
      </Word>
    </G>
  ),
  // The plus button in the message box, with its menu open.
  plusMenu: (
    <G>
      <Page x={34} y={10} w={156} h={92}>
        {['Add a file', 'Create a picture', 'Deep research'].map((name, i) => (
          <G key={name}>
            <Circle cx={20} cy={20 + i * 26} r={6} fill={[SKY, RED, GOLD][i]} />
            <Word x={36} y={25 + i * 26} size={14}>
              {name}
            </Word>
          </G>
        ))}
      </Page>
      <Rect x={28} y={116} width={264} height={38} rx={19} fill={PAPER} />
      <Circle cx={49} cy={135} r={13} fill={LEAF} />
      <Path d="M43 135H55M49 129V141" stroke={PAPER} strokeWidth={3.6} strokeLinecap="round" />
      <Lines x={76} y={135} widths={[120]} />
      <Circle cx={272} cy={135} r={13} fill={INK} />
      <Path d="M272 141V129M267 134L272 129L277 134" stroke={PAPER} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </G>
  ),
  // Your own documents go in, and the answer says which one it came from.
  notebookSources: (
    <G>
      {[0, 1, 2].map((i) => (
        <Page key={i} x={22 + i * 16} y={20 + i * 22} w={66} h={82} turn={-5 + i * 5}>
          <Lines x={11} y={18} widths={[30, 44, 30]} />
          {/* At the top, where the next page doesn't cover it. */}
          <Circle cx={54} cy={12} r={7} fill={[SKY, GOLD, MINT][i]} />
        </Page>
      ))}
      <Arrow x={134} y={84} w={26} />
      <Rect x={184} y={16} width={108} height={136} rx={8} fill={BLUE} />
      <Rect x={196} y={16} width={96} height={136} rx={6} fill={PAPER} />
      <Path d="M178 38H198M178 62H198M178 86H198M178 110H198M178 134H198" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <G key={i}>
          <Lines x={210} y={40 + i * 38} widths={[62, 40]} />
          <Circle cx={268} cy={52 + i * 38} r={7} fill={[GOLD, SKY, MINT][i]} />
        </G>
      ))}
    </G>
  ),
};

/** The width of a scene for each unit of height. */
export const ART_RATIO = WIDTH / HEIGHT;

export function ArtScene({ name, back }: { name: ArtName; back: string }) {
  return (
    <View testID="art" aria-hidden style={[styles.scene, { backgroundColor: back }]}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} accessible={false}>
        {ART[name]}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { width: '100%', aspectRatio: ART_RATIO, borderRadius: radius.l, overflow: 'hidden' },
});
