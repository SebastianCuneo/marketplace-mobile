import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card } from 'react-native-paper';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        <Text style={styles.icon}>{icon}</Text>
        <Text variant="titleMedium" style={styles.title}>{title}</Text>
        <Text variant="bodyMedium" style={styles.description}>{description}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    color: '#666',
    textAlign: 'center',
  },
});

