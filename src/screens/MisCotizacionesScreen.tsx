import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Chip, Divider } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useServices } from '../core/contexts/ServicesContext';
import { StatsCard } from '../components/StatsCard';
import { EmptyState } from '../components/EmptyState';
import { EstadoCotizacion, Cotizacion } from '../core/types';

export default function MisCotizacionesScreen({ navigation }: any) {
  const { user } = useAuth();
  const { state, dispatch } = useServices();
  const [filtroEstado, setFiltroEstado] = useState<EstadoCotizacion | 'todas'>('todas');

  // Filtrar cotizaciones del proveedor actual
  const misCotizaciones = state.quotes.filter(c => c.proveedorId === user?.id);

  const handleRetirarCotizacion = (cotizacionId: string) => {
    Alert.alert(
      '¿Retirar cotización?',
      'Esta acción retirará tu cotización del servicio. El solicitante no podrá seleccionarla. ¿Estás seguro de continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sí, retirar',
          style: 'destructive',
          onPress: () => {
            const cotizacionesActualizadas = state.quotes.map(c =>
              c.id === cotizacionId ? { ...c, estado: 'retirada' as EstadoCotizacion } : c
            );
            dispatch({ type: 'SET_QUOTES', payload: cotizacionesActualizadas });
            Alert.alert('Éxito', 'Cotización retirada exitosamente');
          }
        }
      ]
    );
  };

  const getEstadoBadgeColor = (estado: EstadoCotizacion) => {
    const colors = {
      enviada: '#2196F3',
      retirada: '#757575',
      aceptada: '#4CAF50',
    };
    return colors[estado];
  };

  const cotizacionesFiltradas = filtroEstado === 'todas'
    ? misCotizaciones
    : misCotizaciones.filter(c => c.estado === filtroEstado);

  const getServicio = (servicioId: string) => {
    return state.servicios.find(s => s.id === servicioId);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Stats */}
          <View style={styles.statsRow}>
            <StatsCard
              icon="📄"
              label="Enviadas"
              value={misCotizaciones.filter(c => c.estado === 'enviada').length}
              color="#2196F3"
            />
            <StatsCard
              icon="✅"
              label="Aceptadas"
              value={misCotizaciones.filter(c => c.estado === 'aceptada').length}
              color="#4CAF50"
            />
            <StatsCard
              icon="❌"
              label="Retiradas"
              value={misCotizaciones.filter(c => c.estado === 'retirada').length}
              color="#757575"
            />
          </View>

          {/* Filters */}
          <Card style={styles.filtersCard}>
            <Card.Content>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filtersScroll}
              >
                <Chip
                  selected={filtroEstado === 'todas'}
                  onPress={() => setFiltroEstado('todas')}
                  style={styles.chip}
                  mode={filtroEstado === 'todas' ? 'flat' : 'outlined'}
                  compact
                  textStyle={styles.chipText}
                >
                  Todas
                </Chip>
                <Chip
                  selected={filtroEstado === 'enviada'}
                  onPress={() => setFiltroEstado('enviada')}
                  style={styles.chip}
                  mode={filtroEstado === 'enviada' ? 'flat' : 'outlined'}
                  compact
                  textStyle={styles.chipText}
                >
                  Enviadas
                </Chip>
                <Chip
                  selected={filtroEstado === 'aceptada'}
                  onPress={() => setFiltroEstado('aceptada')}
                  style={styles.chip}
                  mode={filtroEstado === 'aceptada' ? 'flat' : 'outlined'}
                  compact
                  textStyle={styles.chipText}
                >
                  Aceptadas
                </Chip>
                <Chip
                  selected={filtroEstado === 'retirada'}
                  onPress={() => setFiltroEstado('retirada')}
                  style={styles.chip}
                  mode={filtroEstado === 'retirada' ? 'flat' : 'outlined'}
                  compact
                  textStyle={styles.chipText}
                >
                  Retiradas
                </Chip>
              </ScrollView>
            </Card.Content>
          </Card>

          {/* Cotizaciones List */}
          {cotizacionesFiltradas.length === 0 ? (
            <EmptyState
              icon="📄"
              title="No hay cotizaciones"
              description={
                filtroEstado !== 'todas'
                  ? `No hay cotizaciones en estado "${filtroEstado}"`
                  : 'Aún no has enviado ninguna cotización'
              }
            />
          ) : (
            cotizacionesFiltradas.map((cotizacion) => {
              const servicio = getServicio(cotizacion.servicioId);

              return (
                <Card key={cotizacion.id} style={styles.cotizacionCard}>
                  <Card.Content>
                    {/* Header */}
                    <View style={styles.cardHeader}>
                      <View style={styles.headerLeft}>
                        <Text variant="titleMedium" style={styles.servicioTitulo}>
                          {servicio?.titulo || 'Servicio'}
                        </Text>
                        <Text variant="bodySmall" style={styles.servicioInfo}>
                          {servicio?.categoria} • {servicio?.ciudad}
                        </Text>
                      </View>
                      <Chip
                        style={[
                          styles.estadoChip,
                          { backgroundColor: getEstadoBadgeColor(cotizacion.estado) }
                        ]}
                        textStyle={styles.estadoChipText}
                      >
                        {cotizacion.estado.charAt(0).toUpperCase() + cotizacion.estado.slice(1)}
                      </Chip>
                    </View>

                    <Divider style={styles.divider} />

                    {/* Stats */}
                    <View style={styles.statsGrid}>
                      <View style={styles.statItem}>
                        <Text variant="bodySmall" style={styles.statLabel}>Precio</Text>
                        <Text variant="titleMedium" style={styles.precio}>
                          ${cotizacion.precio.toLocaleString()}
                        </Text>
                      </View>
                      <View style={styles.statItem}>
                        <Text variant="bodySmall" style={styles.statLabel}>Plazo</Text>
                        <Text variant="bodyMedium">{cotizacion.plazo}</Text>
                      </View>
                      <View style={styles.statItem}>
                        <Text variant="bodySmall" style={styles.statLabel}>Fecha envío</Text>
                        <Text variant="bodySmall">
                          {new Date(cotizacion.fechaEnvio).toLocaleDateString('es-ES')}
                        </Text>
                      </View>
                    </View>

                    <Divider style={styles.divider} />

                    {/* Notas */}
                    {cotizacion.notas && (
                      <>
                        <View style={styles.section}>
                          <Text variant="bodySmall" style={styles.sectionLabel}>Notas</Text>
                          <Text variant="bodySmall">{cotizacion.notas}</Text>
                        </View>
                        <Divider style={styles.divider} />
                      </>
                    )}

                    {/* Items */}
                    <View style={styles.itemsGrid}>
                      <View style={styles.itemsColumn}>
                        <Text variant="bodySmall" style={styles.sectionLabel}>Incluye</Text>
                        {cotizacion.itemsIncluidos.map((item: string, idx: number) => (
                          <View key={idx} style={styles.itemRow}>
                            <Text style={styles.checkIcon}>✓</Text>
                            <Text variant="bodySmall" style={styles.itemText}>{item}</Text>
                          </View>
                        ))}
                      </View>
                      <View style={styles.itemsColumn}>
                        <Text variant="bodySmall" style={styles.sectionLabel}>No incluye</Text>
                        {cotizacion.itemsExcluidos.map((item: string, idx: number) => (
                          <View key={idx} style={styles.itemRow}>
                            <Text style={styles.crossIcon}>✕</Text>
                            <Text variant="bodySmall" style={styles.excludedText}>{item}</Text>
                          </View>
                        ))}
                      </View>
                    </View>

                    {/* Actions */}
                    {cotizacion.estado === 'enviada' && (
                      <>
                        <Divider style={styles.divider} />
                        <View style={styles.actions}>
                          <Button
                            mode="outlined"
                            onPress={() => navigation.navigate('DetalleServicio', { servicio })}
                            style={styles.actionButton}
                          >
                            Ver servicio
                          </Button>
                          <Button
                            mode="outlined"
                            onPress={() => handleRetirarCotizacion(cotizacion.id)}
                            style={styles.actionButton}
                            textColor="#d32f2f"
                          >
                            Retirar
                          </Button>
                        </View>
                      </>
                    )}
                  </Card.Content>
                </Card>
              );
            })
          )}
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
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
    marginHorizontal: -4,
  },
  filtersCard: {
    marginBottom: 16,
    elevation: 2,
  },
  filtersScroll: {
    paddingRight: 16,
    alignItems: 'center',
  },
  chip: {
    marginRight: 8,
    height: 32,
  },
  chipText: {
    fontSize: 13,
    marginVertical: 0,
  },
  cotizacionCard: {
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flex: 1,
    marginRight: 8,
  },
  servicioTitulo: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  servicioInfo: {
    color: '#666',
  },
  estadoChip: {
    height: 28,
  },
  estadoChipText: {
    color: '#fff',
    fontSize: 11,
  },
  divider: {
    marginVertical: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    gap: 16,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    color: '#666',
    marginBottom: 4,
  },
  precio: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 8,
  },
  sectionLabel: {
    color: '#666',
    marginBottom: 6,
  },
  itemsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  itemsColumn: {
    flex: 1,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  checkIcon: {
    color: '#4CAF50',
    fontSize: 14,
  },
  crossIcon: {
    color: '#999',
    fontSize: 14,
  },
  itemText: {
    flex: 1,
  },
  excludedText: {
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
});

