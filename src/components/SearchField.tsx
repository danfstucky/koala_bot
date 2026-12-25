import { useRef } from 'react';
import { StyleSheet, TextInput, View, type TextInputInstance, type ViewStyle } from 'react-native';

import { Icon } from '@/components/Icon';
import { IconButton } from '@/components/ui';
import { useSettings } from '@/state/store';
import { radius, space } from '@/theme';

/** The box around a search field. The home screen's search button uses it too, so the two match. */
export const searchFrame: ViewStyle = {
  minHeight: 58,
  flexDirection: 'row',
  alignItems: 'center',
  gap: space.s,
  borderWidth: 2,
  borderRadius: radius.m,
  paddingHorizontal: space.m,
};

export function SearchField({
  label,
  value,
  onChange,
  autoFocus = false,
}: {
  label: string;
  value: string;
  onChange: (text: string) => void;
  autoFocus?: boolean;
}) {
  const { colors, isDark, scale } = useSettings();
  const input = useRef<TextInputInstance>(null);
  const clear = () => {
    onChange('');
    input.current?.focus();
  };
  return (
    <View style={[searchFrame, { backgroundColor: colors.surface, borderColor: colors.line }]}>
      <Icon name="search" color={colors.inkSoft} />
      <TextInput
        ref={input}
        value={value}
        onChangeText={onChange}
        placeholder={label}
        placeholderTextColor={colors.inkSoft}
        accessibilityLabel={label}
        autoCorrect={false}
        autoFocus={autoFocus}
        returnKeyType="search"
        keyboardAppearance={isDark ? 'dark' : 'light'}
        style={[styles.input, { color: colors.ink, fontSize: 18 * scale }]}
      />
      {value ? (
        <View style={styles.clear}>
          <IconButton name="close" label="Clear search" onPress={clear} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  // Browsers give text boxes a minimum width, which is too wide for small phones.
  input: { flex: 1, minWidth: 0, minHeight: 54 },
  // Lines the cross up with the padding, which its touch area is allowed to overlap.
  clear: { marginRight: -12 },
});
