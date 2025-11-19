import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, Badge } from 'react-native-paper';
import { Servicio } from '../core/types';
import { SERVICE_STATE_COLORS_HEX, ServiceState } from '../core/constants/serviceStates';

interface ServiceCardProps {
  servicio: Servicio;
  onPress: () => void;
  showSolicitante?: boolean;
}

export function ServiceCard({ servicio, onPress, showSolicitante }: ServiceCardProps) {
  const getEstadoBadgeColor = (estado: string) => {
    return SERVICE_STATE_COLORS_HEX[estado as ServiceState] || '#757575';
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleMedium" style={styles.serviceTitle} numberOfLines={2}>
              {servicio.titulo}
            </Text>
            <Badge 
              style={{ backgroundColor: getEstadoBadgeColor(servicio.estado) }}
            >
              {servicio.estado}
            </Badge>
          </View>
          
          <Text variant="bodySmall" style={styles.category}>
            {servicio.categoria}
          </Text>
          
          <View style={styles.serviceDetails}>
            <Text variant="bodySmall">📍 {servicio.ciudad}</Text>
            <Text variant="bodySmall">
              📅 {new Date(servicio.fechaPreferida).toLocaleDateString()}
            </Text>
          </View>
          
          <Text variant="bodySmall" style={styles.supplies}>
            {servicio.insumosRequeridos.length} insumos requeridos
          </Text>

          {showSolicitante && servicio.solicitanteId && (
            <Text variant="bodySmall" style={styles.solicitante}>
              Solicitado por: Usuario #{servicio.solicitanteId.slice(0, 8)}
            </Text>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  serviceTitle: {
    flex: 1,
    fontWeight: 'bold',
    marginRight: 8,
  },
  category: {
    color: '#666',
    marginBottom: 8,
  },
  serviceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  supplies: {
    color: '#2D7CF6',
    fontSize: 12,
  },
  solicitante: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
});

