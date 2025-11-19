import React from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Badge, Divider } from 'react-native-paper';
import { useServices } from '../core/contexts/ServicesContext';

export default function ComparadorScreen({ route, navigation }: any) {
  const { servicio } = route.params;
  const { state, selectQuotation } = useServices();
  const cotizaciones = state.quotes.filter(c => c.servicioId === servicio.id);

  const handleSeleccionar = (id: string) => {
    Alert.alert(
      'Seleccionar Cotización',
      '¿Confirmar selección? El servicio será asignado a este proveedor.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => {
            selectQuotation(servicio.id, id);
            Alert.alert('Éxito', 'Cotización seleccionada - Servicio asignado', [
              {
                text: 'OK',
                onPress: () => navigation.goBack()
              }
            ]);
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text variant="titleLarge" style={styles.title}>
            Comparar Cotizaciones
          </Text>
          <Text variant="bodyMedium" style={styles.subtitle}>
            {servicio.titulo}
          </Text>

          {cotizaciones.map((cotizacion) => (
            <Card
              key={cotizacion.id}
              style={[
                styles.card,
                servicio.cotizacionSeleccionada === cotizacion.id && styles.selectedCard
              ]}
            >
              <Card.Content>
                {/* Header */}
                <View style={styles.header}>
                  <View>
                    <Text variant="titleMedium" style={styles.proveedorNombre}>
                      {cotizacion.proveedorNombre}
                    </Text>
                    <View style={styles.ratingRow}>
                      <Text style={styles.starIcon}>⭐</Text>
                      <Text variant="bodySmall">{cotizacion.proveedorRating}</Text>
                    </View>
                  </View>
                  {servicio.cotizacionSeleccionada === cotizacion.id && (
                    <Badge style={styles.selectedBadge}>Seleccionada</Badge>
                  )}
                </View>

                <Divider style={styles.divider} />

                {/* Price and Deadline */}
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <View style={styles.statHeader}>
                      <Text style={styles.statIcon}>💰</Text>
                      <Text variant="bodySmall" style={styles.statLabel}>Precio</Text>
                    </View>
                    <Text variant="headlineSmall" style={styles.price}>
                      ${cotizacion.precio.toLocaleString()}
                    </Text>
                  </View>

                  <View style={styles.statItem}>
                    <View style={styles.statHeader}>
                      <Text style={styles.statIcon}>⏱️</Text>
                      <Text variant="bodySmall" style={styles.statLabel}>Plazo</Text>
                    </View>
                    <Text variant="titleMedium">{cotizacion.plazo}</Text>
                  </View>
                </View>

                <Divider style={styles.divider} />

                {/* Includes */}
                <View style={styles.section}>
                  <Text variant="bodySmall" style={styles.sectionLabel}>Incluye</Text>
                  {cotizacion.itemsIncluidos.map((item: string, idx: number) => (
                    <View key={idx} style={styles.itemRow}>
                      <Text style={styles.checkIcon}>✓</Text>
                      <Text variant="bodySmall" style={styles.itemText}>{item}</Text>
                    </View>
                  ))}
                </View>

                {/* Excludes */}
                {cotizacion.itemsExcluidos && cotizacion.itemsExcluidos.length > 0 && (
                  <>
                    <Divider style={styles.divider} />
                    <View style={styles.section}>
                      <Text variant="bodySmall" style={styles.sectionLabel}>No incluye</Text>
                      {cotizacion.itemsExcluidos.map((item: string, idx: number) => (
                        <View key={idx} style={styles.itemRow}>
                          <Text style={styles.crossIcon}>✕</Text>
                          <Text variant="bodySmall" style={[styles.itemText, styles.excludedText]}>
                            {item}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}

                {/* Notes */}
                {cotizacion.notas && (
                  <>
                    <Divider style={styles.divider} />
                    <View style={styles.section}>
                      <Text variant="bodySmall" style={styles.sectionLabel}>Notas</Text>
                      <Text variant="bodyMedium">{cotizacion.notas}</Text>
                    </View>
                  </>
                )}

                {/* Action Button */}
                <Button
                  mode="contained"
                  onPress={() => handleSeleccionar(cotizacion.id)}
                  style={[
                    styles.button,
                    servicio.cotizacionSeleccionada === cotizacion.id && styles.selectedButton
                  ]}
                >
                  {servicio.cotizacionSeleccionada === cotizacion.id
                    ? '✓ Seleccionada'
                    : 'Seleccionar'}
                </Button>
              </Card.Content>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: '#666',
    marginBottom: 20,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#2D7CF6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  proveedorNombre: {
    fontWeight: 'bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  starIcon: {
    fontSize: 14,
  },
  selectedBadge: {
    backgroundColor: '#e8f5e9',
    color: '#4CAF50',
  },
  divider: {
    marginVertical: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  statIcon: {
    fontSize: 16,
  },
  statLabel: {
    color: '#666',
  },
  price: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 8,
  },
  sectionLabel: {
    color: '#666',
    marginBottom: 8,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  checkIcon: {
    color: '#4CAF50',
    fontSize: 16,
  },
  crossIcon: {
    color: '#999',
    fontSize: 16,
  },
  itemText: {
    flex: 1,
  },
  excludedText: {
    color: '#666',
  },
  button: {
    marginTop: 16,
    backgroundColor: '#2D7CF6',
  },
  selectedButton: {
    backgroundColor: '#4CAF50',
  },
});

