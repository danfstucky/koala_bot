import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { useEffect, useState, type ReactNode } from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, TextInput, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';

import { announce } from '@/components/announce';
import { Icon, type IconName } from '@/components/Icon';
import { blanksIn, choices, fillBlank, fillPrompt, promptParts, type Blank } from '@/content/blanks';
import { TOOL_IDS, TOOLS, type ToolId } from '@/content/types';
import { useSettings } from '@/state/store';
import { radius, space, weights, type Colors } from '@/theme';

const SIZES = {
  hero: [36, 40],
  title: [28, 34],
  heading: [21, 27],
  body: [18, 27],
  small: [16, 23],
} as const;

const HEADING_LEVEL: Partial<Record<keyof typeof SIZES, number>> = { hero: 1, title: 2, heading: 3 };

type TxtProps = TextProps & {
  size?: keyof typeof SIZES;
  color?: keyof Colors;
  bold?: boolean;
  children: ReactNode;
};

/** All text goes through here so the reader's text size applies everywhere. */
export function Txt({ size = 'body', color = 'ink', bold = false, style, ...rest }: TxtProps) {
  const { colors, scale } = useSettings();
  const [fontSize, lineHeight] = SIZES[size];
  // Hero text is already large, so it grows less to avoid breaking words.
  const grow = size === 'hero' ? Math.min(scale, 1.05) : scale;
  const level = HEADING_LEVEL[size];
  const display = level !== undefined;
  const base: TextStyle = {
    color: colors[color],
    fontSize: fontSize * grow,
    lineHeight: lineHeight * grow,
    fontWeight: display || bold ? weights.bold : weights.regular,
    letterSpacing: size === 'hero' ? -0.8 : size === 'title' ? -0.4 : 0,
  };
  return (
    <Text
      accessibilityRole={display ? 'header' : undefined}
      {...(Platform.OS === 'web' && display ? { 'aria-level': level } : null)}
      maxFontSizeMultiplier={size === 'hero' ? 1.15 : undefined}
      {...rest}
      style={[base, style]}
    />
  );
}

/** Text where **double stars** mean bold. */
export function Rich({ children, ...rest }: Omit<TxtProps, 'children'> & { children: string }) {
  return (
    <Txt {...rest}>
      {children.split('**').map((part, i) =>
        i % 2 ? (
          <Text key={i} style={{ fontWeight: weights.bold }}>
            {part}
          </Text>
        ) : (
          part
        ),
      )}
    </Txt>
  );
}

export function tap() {
  if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  icon,
  disabled = false,
  style,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'quiet';
  icon?: IconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useSettings();
  const primary = kind === 'primary';
  const color = disabled ? 'inkSoft' : primary ? 'onPrimary' : 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary
          ? { backgroundColor: disabled ? colors.line : colors.primary }
          : { borderWidth: 2, borderColor: colors.line, backgroundColor: colors.surface },
        pressed && styles.pressed,
        style,
      ]}>
      {icon ? <Icon name={icon} color={colors[color]} size={22} /> : null}
      <Txt bold color={color} style={styles.buttonText}>
        {label}
      </Txt>
    </Pressable>
  );
}

export function IconButton({ name, label, onPress }: { name: IconName; label: string; onPress: () => void }) {
  const { colors } = useSettings();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, { backgroundColor: colors.surface }, pressed && styles.pressed]}>
      <Icon name={name} color={colors.ink} />
    </Pressable>
  );
}

/**
 * Browsers expect one Tab stop per radio group, with arrow keys to move and Space to choose.
 * The radios must be the only children of the group.
 */
export const radioKeys = (i: number, count: number, tabStop: boolean, choose: (to: number) => void) => ({
  tabIndex: tabStop ? (0 as const) : (-1 as const),
  onKeyDown: (e: any) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, ' ': 0 }[e.key as string];
    if (by === undefined) return;
    e.preventDefault();
    const to = (i + by + count) % count;
    e.currentTarget.parentElement.children[to].focus();
    choose(to);
  },
});

/** A row of choices where one is selected. Wraps when the text is too big for one row. */
export function Segments<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  const { colors } = useSettings();

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={[styles.segments, { backgroundColor: colors.sunken }]}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            aria-checked={on}
            {...(Platform.OS === 'web' ? radioKeys(i, options.length, on, (to) => onChange(options[to].value)) : null)}
            onPress={() => {
              tap();
              onChange(o.value);
            }}
            style={[styles.segment, on && { backgroundColor: colors.primary }]}>
            <Txt size="small" bold color={on ? 'onPrimary' : 'ink'} style={styles.center}>
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ToolPicker({ value, onChange }: { value: ToolId; onChange: (t: ToolId) => void }) {
  return (
    <Segments
      label="AI assistant"
      options={TOOL_IDS.map((id) => ({ value: id, label: TOOLS[id].name }))}
      value={value}
      onChange={onChange}
    />
  );
}

function BlankField({ blank, value, onChange }: { blank: Blank; value: string; onChange: (text: string) => void }) {
  const { colors, isDark, scale } = useSettings();
  const hint = blank.hint && `Example: ${choices(blank.hint)}`;
  return (
    <View style={styles.field}>
      <Txt size="small" bold>
        {blank.label}
      </Txt>
      {/* Above the box, where a long example can wrap. */}
      {hint ? (
        <Txt size="small" color="inkSoft">
          {hint}
        </Txt>
      ) : null}
      <TextInput
        value={value}
        onChangeText={onChange}
        accessibilityLabel={hint ? `${blank.label}. ${hint}` : blank.label}
        keyboardAppearance={isDark ? 'dark' : 'light'}
        returnKeyType="done"
        style={[styles.input, { color: colors.ink, backgroundColor: colors.surface, borderColor: colors.inkSoft, fontSize: 18 * scale }]}
      />
    </View>
  );
}

/** A prompt the reader can fill in and copy, then paste into their assistant. What they type isn't saved. */
export function PromptBox({ prompt }: { prompt: string }) {
  const { colors, tool } = useSettings();
  const [values, setValues] = useState<Record<string, string>>({});
  const parts = promptParts(prompt);
  const blanks = blanksIn(parts);
  const [result, setResult] = useState<{ ok: boolean } | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 4000);
    return () => clearTimeout(timer);
  }, [result]);

  const message = (ok: boolean) => (ok ? 'Copied. Now paste it in.' : 'Hold the text to copy it');

  const copy = async () => {
    tap();
    const ok = await Clipboard.setStringAsync(fillPrompt(parts, values)).catch(() => false);
    // A new object each time, so copying again restarts the timer.
    setResult({ ok });
    announce(message(ok));
  };

  return (
    <View style={{ gap: space.m }}>
      {blanks.map((blank) => (
        <BlankField
          key={blank.key}
          blank={blank}
          value={values[blank.key] ?? ''}
          onChange={(text) => {
            setValues((v) => ({ ...v, [blank.key]: text }));
            // The last copy no longer matches.
            setResult(null);
          }}
        />
      ))}
      <View style={[styles.prompt, { backgroundColor: colors.surface, borderColor: colors.line }]}>
        <Txt selectable>
          {parts.map((part, i) =>
            typeof part === 'string' ? (
              part
            ) : (
              <Text key={i} style={{ color: colors.primary, fontWeight: weights.bold }}>
                {fillBlank(part, values)}
              </Text>
            ),
          )}
        </Txt>
      </View>
      <Button label={result ? message(result.ok) : 'Copy this prompt'} icon={result?.ok ? 'check' : 'copy'} onPress={copy} />
      <Button
        kind="quiet"
        icon="open"
        label={`Open ${TOOLS[tool].name}`}
        onPress={() => Linking.openURL(TOOLS[tool].url).catch(() => {})}
      />
    </View>
  );
}

export function ProgressBar({ value }: { value: number }) {
  const { colors } = useSettings();
  return (
    <View style={[styles.track, { backgroundColor: colors.line }]}>
      <View style={[styles.fill, { width: `${Math.round(Math.min(1, value) * 100)}%`, backgroundColor: colors.primary }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 58,
    borderRadius: radius.pill,
    paddingHorizontal: space.l,
    paddingVertical: space.m - 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.s + 2,
  },
  buttonText: { textAlign: 'center', flexShrink: 1 },
  pressed: { opacity: 0.75, transform: [{ scale: 0.985 }] },
  iconButton: { width: 48, height: 48, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  segments: { flexDirection: 'row', flexWrap: 'wrap', borderRadius: radius.m, padding: 4, gap: 4 },
  segment: { flexGrow: 1, minHeight: 48, borderRadius: radius.m - 4, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  center: { textAlign: 'center' },
  field: { gap: space.xs },
  // Browsers give text boxes a minimum width, which is too wide for small phones.
  input: { minWidth: 0, minHeight: 54, borderWidth: 2, borderRadius: radius.m, paddingHorizontal: space.m },
  prompt: { borderRadius: radius.m, borderWidth: 2, borderStyle: 'dashed', padding: space.m + 2 },
  track: { height: 10, borderRadius: 5, overflow: 'hidden' },
  fill: { height: 10, borderRadius: 5 },
});
