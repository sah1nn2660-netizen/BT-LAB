import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';

interface SearchBarProps {
  query: string;
  onChangeQuery: (text: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ query, onChangeQuery }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color={Colors.textMuted} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Görevlerde ara..."
        placeholderTextColor={Colors.textMuted}
        value={query}
        onChangeText={onChangeQuery}
        autoCorrect={false}
      />
      {query.length > 0 && (
        <TouchableOpacity
          onPress={() => onChangeQuery('')}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    height: 44,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  icon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: Typography.sizes.sm,
    color: Colors.textPrimary,
    height: '100%',
  },
});
