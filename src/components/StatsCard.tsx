import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';

interface StatsCardProps {
  icon: string;
  label: string;
  value: number;
  color?: string;
}

export function StatsCard({ icon, label, value, color = '#2D7CF6' }: StatsCardProps) {
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        <Text style={styles.icon}>{icon}</Text>
        <Text variant="displaySmall" style={[styles.value, { color }]}>
          {value}
        </Text>
        <Text variant="bodySmall" style={styles.label}>
          {label}
        </Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 4,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  icon: {
    fontSize: 24,
    marginBottom: 8,
  },
  value: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  label: {
    color: '#666',
    textAlign: 'center',
  },
});

