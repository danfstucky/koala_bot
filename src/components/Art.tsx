import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import { GOLD, GREEN, INK, LEAF, PAPER, RED } from '@/components/artColors';
import type { ArtName } from '@/content/types';
import { radius } from '@/theme';

/**
 * Pictures for lesson steps. Each one shows the idea on its slide.
 * They sit on the track's pale color in both themes, so their colors are fixed.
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
      <Card x={30} y={36} turn={-5} />
      <Arrow x={156} y={84} w={26} />
      <G transform="translate(192 62) scale(1.1 0.85)">
        <Path d="M22 -8q-7 -9 0 -18M48 -8q-7 -9 0 -18M74 -8q-7 -9 0 -18" stroke={PAPER} strokeWidth={5} strokeLinecap="round" fill="none" />
        <Rect x={8} y={2} width={80} height={16} rx={5} fill="#F6D27A" />
        <Path d="M8 14q7 12 14 0t14 0t14 0t14 0t14 0t10 0V32H8Z" fill={RED} />
        <Rect x={8} y={30} width={80} height={9} fill="#F6D27A" />
        <Rect x={8} y={39} width={80} height={9} fill={RED} />
        <Rect x={8} y={48} width={80} height={9} fill="#F6D27A" />
        <Rect x={-6} y={57} width={108} height={12} rx={6} fill={BLUE} />
      </G>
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
};

/** How tall a scene is at a given width. */
export const artHeight = (width: number) => (width * HEIGHT) / WIDTH;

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
  scene: { width: '100%', aspectRatio: WIDTH / HEIGHT, borderRadius: radius.l, overflow: 'hidden' },
});
