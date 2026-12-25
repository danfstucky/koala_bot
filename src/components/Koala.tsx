import { createContext, use, type ReactNode } from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { GOLD, GREEN, INK, LEAF, PAPER, RED } from '@/components/artColors';
import { FURS, type Hat, type Look } from '@/theme/koalaLooks';
import type { Pose } from '@/content/types';
import { useSettings } from '@/state/store';

/** The fur color for everything drawn inside. Koalas in lesson pictures stay gray. */
const FurContext = createContext<{ fur: string; shade: string }>(FURS.gray);

const PALE = '#EDF2F3';
const PINK = '#E8A0A9';

/** Head centered on 100,82. */
export function KoalaHead({ asleep = false }: { asleep?: boolean }) {
  const { fur } = use(FurContext);
  return (
    <G>
      <Path d="M62 40C54 24 36 24 32 36C18 34 12 50 20 60C12 72 22 88 36 84C46 92 62 86 66 74Z" fill={fur} />
      <Path d="M138 40C146 24 164 24 168 36C182 34 188 50 180 60C188 72 178 88 164 84C154 92 138 86 134 74Z" fill={fur} />
      <Path d="M58 48C50 38 40 40 38 48C28 48 26 58 32 63C28 72 38 78 45 74C52 78 60 72 62 64Z" fill={PALE} />
      <Path d="M142 48C150 38 160 40 162 48C172 48 174 58 168 63C172 72 162 78 155 74C148 78 140 72 138 64Z" fill={PALE} />
      <Path d="M100 38C132 38 148 58 148 84C148 110 128 124 100 124C72 124 52 110 52 84C52 58 68 38 100 38Z" fill={fur} />
      <Path d="M100 102C116 102 124 108 122 115C116 121 108 124 100 124C92 124 84 121 78 115C76 108 84 102 100 102Z" fill={PALE} />
      <Ellipse cx={70} cy={98} rx={8} ry={5.5} fill={PINK} opacity={0.75} />
      <Ellipse cx={130} cy={98} rx={8} ry={5.5} fill={PINK} opacity={0.75} />
      {asleep ? (
        <Path d="M67 80q9 8 18 0M115 80q9 8 18 0" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
      ) : (
        <G>
          <Circle cx={76} cy={81} r={5.5} fill={INK} />
          <Circle cx={124} cy={81} r={5.5} fill={INK} />
          <Circle cx={78} cy={79} r={1.8} fill="#FFFFFF" />
          <Circle cx={126} cy={79} r={1.8} fill="#FFFFFF" />
        </G>
      )}
      <Path d="M100 72C109 72 113 80 113 91C113 101 108 106 100 106C92 106 87 101 87 91C87 80 91 72 100 72Z" fill={INK} />
      <Ellipse cx={96} cy={81} rx={3.5} ry={5} fill="#5B6C74" />
      <Path d="M91 112Q100 119 109 112" stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" />
    </G>
  );
}

function Arm({ d }: { d: string }) {
  const { shade } = use(FurContext);
  return <Path d={d} stroke={shade} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
}

function Leaf({ x, y, turn, size = 1, dark = false }: { x: number; y: number; turn: number; size?: number; dark?: boolean }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <Path d="M0 0C10 -9 28 -9 42 2C28 9 10 9 0 0Z" fill={dark ? GREEN : LEAF} />
      <Path d="M3 0Q20 -1 36 2" stroke={PALE} strokeOpacity={0.5} strokeWidth={1.5} fill="none" />
    </G>
  );
}

/** Hats sit on the head, which is drawn around 100,82. Drawn last, over anything a pose has up there. */
const HAT_ART: Record<Hat, ReactNode> = {
  none: null,
  cap: (
    <G>
      <Path d="M68 54V34H132V54Q100 38 68 54Z" fill="#3C4C54" />
      <Path d="M100 5L146 22L100 39L54 22Z" fill={INK} />
      <Path d="M100 22L137 26V44" stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M133 43H141L143 56H131Z" fill={GOLD} />
      <Circle cx={100} cy={22} r={3.5} fill={GOLD} />
    </G>
  ),
  party: (
    <G>
      <Path d="M72 48L102 8L130 48Q100 36 72 48Z" fill={RED} />
      <Path d="M84 32L92 21L120 34L127 44Q122 41 116 40Z" fill={GOLD} />
      <Circle cx={102} cy={9} r={8} fill={PAPER} />
    </G>
  ),
  sun: (
    <G>
      <Ellipse cx={100} cy={48} rx={60} ry={11} fill="#D9AE55" />
      <Path d="M68 46C66 8 134 8 132 46Q100 56 68 46Z" fill="#EBC976" />
      <Path d="M67 38Q100 48 133 38V47Q100 57 67 47Z" fill={RED} />
    </G>
  ),
  beanie: (
    <G>
      <Path d="M58 54C58 14 142 14 142 54Z" fill="#2F6697" />
      <Path d="M80 26Q74 38 74 50M100 24V50M120 26Q126 38 126 50" stroke="#275580" strokeWidth={4} strokeLinecap="round" fill="none" />
      <Rect x={53} y={46} width={94} height={16} rx={8} fill={PAPER} />
      <Circle cx={100} cy={16} r={11} fill={PAPER} />
    </G>
  ),
  crown: (
    <G>
      <Path d="M66 52L58 18L80 33L100 8L120 33L142 18L134 52Q100 40 66 52Z" fill={GOLD} stroke="#C98F1C" strokeWidth={2.5} strokeLinejoin="round" />
      <Circle cx={100} cy={34} r={5} fill={RED} />
      <Circle cx={79} cy={41} r={3.6} fill="#2F6697" />
      <Circle cx={121} cy={41} r={3.6} fill="#2F6697" />
    </G>
  ),
  flowers: (
    <G>
      <Path d="M58 60Q100 22 142 60" stroke={GREEN} strokeWidth={6} strokeLinecap="round" fill="none" />
      {[
        [62, 55, RED],
        [80, 44, PAPER],
        [100, 39, RED],
        [120, 44, PAPER],
        [138, 55, RED],
      ].map(([x, y, color]) => (
        <G key={x}>
          {[0, 72, 144, 216, 288].map((a) => (
            <Circle key={a} cx={0} cy={-6} r={5} transform={`translate(${x} ${y}) rotate(${a})`} fill={color as string} />
          ))}
          <Circle cx={x as number} cy={y as number} r={4} fill={GOLD} />
        </G>
      ))}
    </G>
  ),
};

/** What each pose holds, and where its arms go. Drawn over the body. */
const POSES: Record<Pose, ReactNode> = {
  wave: (
    <G>
      <Arm d="M64 142Q50 156 62 170" />
      <Arm d="M136 142Q164 136 168 108" />
    </G>
  ),
  chat: (
    <G>
      <Arm d="M64 142Q54 160 74 166" />
      <Arm d="M136 142Q158 144 164 128" />
      <Path d="M152 4H190Q198 4 198 12V32Q198 40 190 40H172L160 50V40H152Q144 40 144 32V12Q144 4 152 4Z" fill={PAPER} />
      <Circle cx={158} cy={22} r={3.6} fill={RED} />
      <Circle cx={171} cy={22} r={3.6} fill={RED} />
      <Circle cx={184} cy={22} r={3.6} fill={RED} />
    </G>
  ),
  shield: (
    <G>
      <Path d="M100 124L132 134V156C132 176 118 188 100 195C82 188 68 176 68 156V134Z" fill="#2F6697" />
      <Path d="M100 124L132 134V156C132 176 118 188 100 195Z" fill="#275580" />
      <Path d="M86 158L97 169L116 147" stroke={PAPER} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Arm d="M60 144Q50 156 66 162" />
      <Arm d="M140 144Q150 156 134 162" />
    </G>
  ),
  mug: (
    <G>
      <Path d="M124 146H132Q142 146 142 155Q142 165 130 165H122" stroke={RED} strokeWidth={6} fill="none" />
      <Path d="M78 138H124V164Q124 176 112 176H90Q78 176 78 164Z" fill={RED} />
      <Ellipse cx={101} cy={138} rx={23} ry={5} fill="#6B3E26" />
      <Arm d="M62 142Q52 160 76 162" />
      <Arm d="M138 142Q150 170 124 170" />
    </G>
  ),
  laptop: (
    <G>
      <Arm d="M62 144Q52 160 64 172" />
      <Arm d="M138 144Q148 160 136 172" />
      <Path d="M66 142Q66 137 71 137H129Q134 137 134 142V180H66Z" fill="#3C4C54" />
      <Path d="M56 180H144L150 190Q150 193 146 193H54Q50 193 50 190Z" fill="#5D707A" />
      <Path d="M100 152C108 146 115 154 100 167C85 154 92 146 100 152Z" fill="#B9E3D4" />
    </G>
  ),
  briefcase: (
    <G>
      <Path d="M86 142V135Q86 129 92 129H108Q114 129 114 135V142" stroke="#6B3E26" strokeWidth={6} fill="none" />
      <Rect x={62} y={140} width={76} height={50} rx={8} fill="#A6702A" />
      <Path d="M62 160H138" stroke="#6B3E26" strokeWidth={4} />
      <Rect x={92} y={153} width={16} height={14} rx={3} fill={GOLD} />
      <Arm d="M60 144Q46 158 62 168" />
      <Arm d="M140 144Q154 158 138 168" />
    </G>
  ),
  sheet: (
    <G>
      <Rect x={62} y={130} width={76} height={58} rx={6} fill={PAPER} />
      <Path d="M68 130H132Q138 130 138 136V145H62V136Q62 130 68 130Z" fill={GREEN} />
      <Rect x={88} y={160} width={25} height={14} fill={GOLD} />
      <Path d="M62 160H138M62 174H138M88 145V188M113 145V188" stroke="#B9C4C4" strokeWidth={2.5} />
      <Arm d="M58 144Q46 156 62 162" />
      <Arm d="M142 144Q154 156 138 162" />
    </G>
  ),
  recipe: (
    <G>
      <Rect x={68} y={128} width={64} height={62} rx={7} fill={PAPER} />
      <Rect x={68} y={128} width={64} height={15} rx={7} fill="#E27B3C" />
      <Path d="M78 154H122M78 165H122M78 176H106" stroke="#B9C4C4" strokeWidth={4.5} strokeLinecap="round" />
      <Arm d="M60 144Q48 156 66 160" />
      <Arm d="M140 144Q152 156 134 160" />
    </G>
  ),
  clipboard: (
    <G>
      <Rect x={66} y={128} width={68} height={64} rx={7} fill="#A6702A" />
      <Rect x={72} y={135} width={56} height={52} rx={3} fill={PAPER} />
      <Rect x={87} y={123} width={26} height={12} rx={5} fill="#5D707A" />
      <Path d="M78 149L82 153L89 144M78 163L82 167L89 158" stroke={LEAF} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx={83} cy={177} r={4} fill="none" stroke="#B9C4C4" strokeWidth={3} />
      <Path d="M97 149H121M97 163H115M97 177H121" stroke="#B9C4C4" strokeWidth={4.5} strokeLinecap="round" />
      <Arm d="M60 144Q48 156 66 162" />
      <Arm d="M140 144Q152 156 134 162" />
    </G>
  ),
  code: (
    <G>
      <Rect x={62} y={130} width={76} height={58} rx={7} fill={INK} />
      <Path d="M62 141V137Q62 130 69 130H131Q138 130 138 137V141Z" fill="#5D707A" />
      <Path d="M86 153L76 163L86 173M114 153L124 163L114 173" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M104 150L96 176" stroke={PAPER} strokeWidth={5} strokeLinecap="round" />
      <Arm d="M58 144Q46 156 62 164" />
      <Arm d="M142 144Q154 156 138 164" />
    </G>
  ),
  plug: (
    <G>
      <Path d="M62 162C30 170 20 190 -4 184" stroke={GREEN} strokeWidth={6} strokeLinecap="round" fill="none" />
      <Path d="M88 153H98M88 169H98" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Path d="M60 152Q60 145 67 145H88V177H67Q60 177 60 170Z" fill={GREEN} />
      <Path d="M140 162C166 168 176 188 204 180" stroke={GOLD} strokeWidth={6} strokeLinecap="round" fill="none" />
      <Path d="M112 145H133Q140 145 140 152V170Q140 177 133 177H112Z" fill={GOLD} />
      <Path d="M112 153H119M112 169H119" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <Arm d="M62 140Q46 150 60 160" />
      <Arm d="M138 140Q154 150 140 160" />
    </G>
  ),
  telescope: (
    <G>
      <Arm d="M64 142Q50 156 62 170" />
      <G transform="rotate(-24 128 82)">
        <Rect x={118} y={73} width={26} height={18} rx={4} fill="#A6702A" />
        <Rect x={142} y={70} width={28} height={24} rx={4} fill={GOLD} />
        <Rect x={168} y={67} width={10} height={30} rx={4} fill="#A6702A" />
      </G>
      <Arm d="M136 142Q164 128 152 88" />
      <Path d="M24 14L27 22L35 25L27 28L24 36L21 28L13 25L21 22Z" fill={PAPER} />
      <Path d="M182 14L184 20L190 22L184 24L182 30L180 24L174 22L180 20Z" fill={PAPER} />
    </G>
  ),
  map: (
    <G>
      <Path d="M56 136L78 130L100 136L122 130L144 136V186L122 180L100 186L78 180L56 186Z" fill={PAPER} />
      <Path d="M78 130L100 136V186L78 180ZM122 130L144 136V186L122 180Z" fill="#D9E4DF" />
      <Path d="M66 174Q74 156 90 164T114 152" stroke={RED} strokeWidth={4} strokeLinecap="round" strokeDasharray="1 8" fill="none" />
      <Path d="M126 164C116 152 118 143 126 143C134 143 136 152 126 164Z" fill={RED} />
      <Circle cx={126} cy={150} r={2.8} fill={PAPER} />
      <Arm d="M60 142Q46 154 58 164" />
      <Arm d="M140 142Q154 154 142 164" />
    </G>
  ),
  cheer: (
    <G>
      <Arm d="M64 142Q34 134 28 106" />
      <Arm d="M136 142Q166 134 172 106" />
      <Leaf x={20} y={20} turn={35} size={0.6} />
      <Leaf x={164} y={12} turn={120} size={0.55} dark />
      <Leaf x={88} y={10} turn={-12} size={0.6} dark />
      <Circle cx={62} cy={16} r={5} fill={RED} />
      <Circle cx={134} cy={22} r={5} fill={GOLD} />
      <Circle cx={8} cy={84} r={4.5} fill={GOLD} />
      <Circle cx={192} cy={86} r={4.5} fill={RED} />
    </G>
  ),
};

/** Wears the look the reader chose. */
export function Koala({ pose, size = 180 }: { pose: Pose; size?: number }) {
  const { fur: furId, hat } = useSettings().look;
  const { fur, shade } = FURS[furId];
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" accessible={false}>
      <Ellipse cx={100} cy={192} rx={62} ry={7} fill="#15302A" opacity={0.12} />
      <Path d="M100 108C130 108 146 130 146 156C146 180 128 192 100 192C72 192 54 180 54 156C54 130 70 108 100 108Z" fill={fur} />
      <Path d="M100 122C120 122 128 138 128 156C128 176 118 186 100 186C82 186 72 176 72 156C72 138 80 122 100 122Z" fill={PALE} />
      <Ellipse cx={66} cy={186} rx={18} ry={10} fill={shade} />
      <Ellipse cx={134} cy={186} rx={18} ry={10} fill={shade} />
      <FurContext value={FURS[furId]}>
        <KoalaHead />
        {POSES[pose]}
      </FurContext>
      {HAT_ART[hat]}
    </Svg>
  );
}

/** Just the head, for small spaces and for trying on a look. */
export function KoalaFace({ look, size }: { look: Look; size: number }) {
  return (
    <Svg width={size} height={(size * 128) / 180} viewBox="10 0 180 128" accessible={false}>
      <FurContext value={FURS[look.fur]}>
        <KoalaHead />
      </FurContext>
      {HAT_ART[look.hat]}
    </Svg>
  );
}

/** The tree is drawn from TREE_TOP down, tall enough to run off the top on phones with a notch. */
const TREE_TOP = -280;
const TREE_HEIGHT = 580;

const LIGHT_ROWS = [-120, -80, -40, 0, 40, 80, 120, 160, 200, 240];
const LIGHTS = [GOLD, RED, PAPER, '#6FB3E0'];
const STAR = 'M0 -10L3 -3.2L10 -2.6L4.6 2L6.3 9L0 5.2L-6.3 9L-4.6 2L-10 -2.6L-3 -3.2Z';

/**
 * The home screen's gum tree. The koala climbs as lessons are finished, and a
 * branch blossoms for each finished module. Passing the final quiz hangs up lights and stars.
 */
export function ClimbingTree({
  progress,
  blossoms,
  celebrate,
  trunk,
  trunkShade,
  width = 170,
}: {
  progress: number;
  blossoms: boolean[];
  celebrate: boolean;
  trunk: string;
  trunkShade: string;
  width?: number;
}) {
  const { look } = useSettings();
  const { fur, shade } = FURS[look.fur];
  // Spread over the part of the trunk that shows, however many modules there are.
  const gap = 240 / Math.max(1, blossoms.length - 1);
  const y = 116 - 146 * Math.min(1, Math.max(0, progress));
  return (
    <Svg width={width} height={(width * TREE_HEIGHT) / 170} viewBox={`0 ${TREE_TOP} 170 ${TREE_HEIGHT}`} accessible={false}>
      <Path d="M72 -290H104V-150C104 60 108 200 118 310H60C68 200 72 60 72 -150V-290Z" fill={trunk} />
      <Path d="M93 -290H104V-150C104 60 108 200 118 310H100C96 200 93 60 93 -150V-290Z" fill={trunkShade} opacity={0.6} />
      <Path d="M78 40Q84 60 79 84M86 120Q82 150 88 176M76 220Q82 240 78 270" stroke={trunkShade} strokeWidth={4} strokeLinecap="round" fill="none" />
      {celebrate ? (
        <G>
          {LIGHT_ROWS.map((ly, row) => (
            <G key={ly}>
              <Path d={`M${70 - row * 0.8} ${ly}Q88 ${ly + 22} ${106 + row * 0.8} ${ly + 6}`} stroke={GREEN} strokeWidth={2.5} fill="none" />
              {[0, 1, 2].map((i) => (
                <Circle key={i} cx={75 + i * 13} cy={ly + [8, 14, 11][i]} r={4.6} fill={LIGHTS[(row + i) % LIGHTS.length]} />
              ))}
            </G>
          ))}
        </G>
      ) : null}
      {blossoms.map((open, i) => {
        const by = 236 - i * gap;
        const right = i % 2 === 0;
        const dir = right ? 1 : -1;
        const from = right ? 102 : 74;
        const tip = from + dir * 40;
        return (
          <G key={i}>
            <Path d={`M${from} ${by}Q${from + dir * 22} ${by - 4} ${tip} ${by - 16}`} stroke={trunkShade} strokeWidth={6} strokeLinecap="round" fill="none" />
            <Leaf x={tip - dir * 4} y={by - 14} turn={right ? 28 : 152} size={0.7} />
            <Leaf x={tip - dir * 14} y={by - 10} turn={right ? 70 : 110} size={0.6} dark />
            <Leaf x={tip - dir * 2} y={by - 16} turn={right ? -34 : 214} size={0.6} dark />
            {open ? (
              <G>
                {[0, 45, 90, 135].map((a) => (
                  <Path key={a} d="M-10 0H10" transform={`translate(${tip} ${by - 17}) rotate(${a})`} stroke={RED} strokeWidth={3.5} strokeLinecap="round" />
                ))}
                <Circle cx={tip} cy={by - 17} r={4.5} fill={GOLD} />
              </G>
            ) : null}
            {celebrate ? <Path d={STAR} transform={`translate(${tip - dir * 14} ${by + 13})`} fill={GOLD} stroke="#C98F1C" strokeWidth={1.5} strokeLinejoin="round" /> : null}
          </G>
        );
      })}
      <G transform={`translate(28 ${y}) scale(0.6)`}>
        <Path d="M100 104C130 104 142 128 142 152C142 178 126 190 100 190C74 190 58 178 58 152C58 128 70 104 100 104Z" fill={fur} />
        <Path d="M66 138Q58 146 66 152M134 138Q142 146 134 152" stroke={shade} strokeWidth={19} strokeLinecap="round" fill="none" />
        <Path d="M72 180Q60 180 62 170M128 180Q140 180 138 170" stroke={shade} strokeWidth={19} strokeLinecap="round" fill="none" />
        <FurContext value={FURS[look.fur]}>
          <KoalaHead />
        </FurContext>
        {HAT_ART[look.hat]}
      </G>
    </Svg>
  );
}
