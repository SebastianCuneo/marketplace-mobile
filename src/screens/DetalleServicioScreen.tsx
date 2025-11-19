import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Badge, Divider } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useServices } from '../core/contexts/ServicesContext';
import { Servicio } from '../core/types';
import { ROLES } from '../core/constants/roles';

export default function DetalleServicioScreen({ route, navigation }: any) {
  const { servicio, fromProveedor } = route.params;
  const { user } = useAuth();
  const { state, selectQuotation } = useServices();
  const [activeTab, setActiveTab] = useState<'cotizaciones' | 'insumos'>('cotizaciones');

  // Obtener cotizaciones y ofertas del Context
  const cotizaciones = state.quotes?.filter(c => c.servicioId === servicio.id) || [];
  const ofertas = state.supplyOffers?.filter(o => o.servicioId === servicio.id) || [];

  const handleSeleccionarCotizacion = (cotizacionId: string) => {
    Alert.alert(
      'Seleccionar Cotización',
      '¿Estás seguro de que quieres seleccionar esta cotización?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => {
            selectQuotation(servicio.id, cotizacionId);
            Alert.alert('Éxito', 'Cotización seleccionada exitosamente');
          }
        }
      ]
    );
  };

  const handleEnviarCotizacion = () => {
    navigation.navigate('EnviarCotizacion', { servicio });
  };

  const handleComparar = () => {
    navigation.navigate('Comparador', { servicio });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Service Details */}
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="headlineMedium" style={styles.titulo}>
                {servicio.titulo}
              </Text>
              <Text variant="bodyMedium" style={styles.categoria}>
                {servicio.categoria}
              </Text>

              <Divider style={styles.divider} />

              <Text variant="titleMedium" style={styles.sectionTitle}>
                Descripción
              </Text>
              <Text variant="bodyMedium" style={styles.descripcion}>
                {servicio.descripcion}
              </Text>

              <Divider style={styles.divider} />

              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>📍</Text>
                  <View>
                    <Text variant="bodySmall" style={styles.detailLabel}>
                      Ubicación
                    </Text>
                    <Text variant="bodyMedium">
                      {servicio.direccion}, {servicio.ciudad}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailItem}>
                  <Text style={styles.detailIcon}>📅</Text>
                  <View>
                    <Text variant="bodySmall" style={styles.detailLabel}>
                      Fecha deseada
                    </Text>
                    <Text variant="bodyMedium">
                      {new Date(servicio.fechaPreferida || servicio.fecha).toLocaleDateString('es-ES')}
                    </Text>
                  </View>
                </View>
              </View>

              <Divider style={styles.divider} />

              <View style={styles.insumosSection}>
                <View style={styles.insumosTitleRow}>
                  <Text style={styles.detailIcon}>📦</Text>
                  <Text variant="titleMedium" style={styles.sectionTitle}>
                    Insumos requeridos
                  </Text>
                </View>
                {(servicio.insumosRequeridos || servicio.insumos || []).map((insumo: any) => (
                  <View key={insumo.id} style={styles.insumoItem}>
                    <Text variant="bodyMedium">{insumo.nombre}</Text>
                    <Text variant="bodyMedium" style={styles.insumoQuantity}>
                      {insumo.cantidad} {insumo.unidad}
                    </Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>

          {/* Botón para proveedores */}
          {fromProveedor && user?.rol === ROLES.PROVEEDOR_SERVICIO && (
            <Button
              mode="contained"
              onPress={handleEnviarCotizacion}
              style={styles.enviarCotizacionButton}
            >
              Enviar Cotización
            </Button>
          )}

          {/* Tabs */}
          <View style={styles.tabsContainer}>
            <View style={styles.tabButtons}>
              <Button
                mode={activeTab === 'cotizaciones' ? 'contained' : 'outlined'}
                onPress={() => setActiveTab('cotizaciones')}
                style={styles.tabButton}
              >
                Cotizaciones ({cotizaciones.length})
              </Button>
              <Button
                mode={activeTab === 'insumos' ? 'contained' : 'outlined'}
                onPress={() => setActiveTab('insumos')}
                style={styles.tabButton}
              >
                Ofertas ({ofertas.length})
              </Button>
            </View>

            {/* Cotizaciones Tab */}
            {activeTab === 'cotizaciones' && (
              <View style={styles.tabContent}>
                {cotizaciones.length > 1 && user?.rol === ROLES.SOLICITANTE && (
                  <Button
                    mode="outlined"
                    onPress={handleComparar}
                    style={styles.compararButton}
                  >
                    Comparar todas las cotizaciones
                  </Button>
                )}

                {cotizaciones.length === 0 ? (
                  <Card style={styles.emptyCard}>
                    <Card.Content style={styles.emptyContent}>
                      <Text style={styles.emptyIcon}>📦</Text>
                      <Text variant="bodyMedium" style={styles.emptyText}>
                        Aún no hay cotizaciones para este servicio
                      </Text>
                      <Text variant="bodySmall" style={styles.emptySubtext}>
                        Los proveedores comenzarán a enviar cotizaciones pronto
                      </Text>
                    </Card.Content>
                  </Card>
                ) : (
                  cotizaciones.map((cotizacion) => (
                    <Card
                      key={cotizacion.id}
                      style={[
                        styles.cotizacionCard,
                        servicio.cotizacionSeleccionada === cotizacion.id && styles.selectedCard
                      ]}
                    >
                      <Card.Content>
                        <View style={styles.cotizacionHeader}>
                          <View>
                            <Text variant="titleMedium" style={styles.proveedorNombre}>
                              {cotizacion.proveedorNombre}
                            </Text>
                            <View style={styles.ratingRow}>
                              <Text style={styles.starIcon}>⭐</Text>
                              <Text variant="bodySmall">{cotizacion.proveedorRating}</Text>
                            </View>
                          </View>
                          <View style={styles.priceContainer}>
                            <Text variant="headlineSmall" style={styles.price}>
                              ${cotizacion.precio.toLocaleString()}
                            </Text>
                            <Text variant="bodySmall" style={styles.plazo}>
                              {cotizacion.plazo}
                            </Text>
                          </View>
                        </View>

                        <Divider style={styles.divider} />

                        <View style={styles.notasSection}>
                          <Text variant="bodySmall" style={styles.label}>Notas</Text>
                          <Text variant="bodyMedium">{cotizacion.notas}</Text>
                        </View>

                        <View style={styles.itemsSection}>
                          <Text variant="bodySmall" style={styles.label}>Incluye</Text>
                          {cotizacion.itemsIncluidos.map((item: string, idx: number) => (
                            <View key={idx} style={styles.itemRow}>
                              <Text style={styles.checkIcon}>✓</Text>
                              <Text variant="bodySmall">{item}</Text>
                            </View>
                          ))}
                        </View>

                        {cotizacion.itemsExcluidos && cotizacion.itemsExcluidos.length > 0 && (
                          <View style={styles.itemsSection}>
                            <Text variant="bodySmall" style={styles.label}>No incluye</Text>
                            {cotizacion.itemsExcluidos.map((item: string, idx: number) => (
                              <View key={idx} style={styles.itemRow}>
                                <Text style={styles.crossIcon}>✕</Text>
                                <Text variant="bodySmall" style={styles.excludedText}>{item}</Text>
                              </View>
                            ))}
                          </View>
                        )}

                        {servicio.cotizacionSeleccionada === cotizacion.id ? (
                          <Badge style={styles.selectedBadge}>
                            ✓ Cotización seleccionada
                          </Badge>
                        ) : (
                          user?.rol === ROLES.SOLICITANTE && (
                            <Button
                              mode="contained"
                              onPress={() => handleSeleccionarCotizacion(cotizacion.id)}
                              style={styles.selectButton}
                              disabled={cotizacion.estado === 'retirada'}
                            >
                              Seleccionar esta cotización
                            </Button>
                          )
                        )}
                      </Card.Content>
                    </Card>
                  ))
                )}
              </View>
            )}

            {/* Ofertas de Insumos Tab */}
            {activeTab === 'insumos' && (
              <View style={styles.tabContent}>
                {ofertas.length === 0 ? (
                  <Card style={styles.emptyCard}>
                    <Card.Content style={styles.emptyContent}>
                      <Text style={styles.emptyIcon}>📦</Text>
                      <Text variant="bodyMedium" style={styles.emptyText}>
                        Aún no hay ofertas de insumos
                      </Text>
                    </Card.Content>
                  </Card>
                ) : (
                  ofertas.map((oferta) => (
                    <Card key={oferta.id} style={styles.ofertaCard}>
                      <Card.Content>
                        <View style={styles.ofertaHeader}>
                          <View>
                            <Text variant="titleMedium">{oferta.proveedorNombre}</Text>
                            <Text variant="bodySmall" style={styles.fecha}>
                              {new Date(oferta.fechaEnvio).toLocaleDateString('es-ES')}
                            </Text>
                          </View>
                          <Text variant="headlineSmall" style={styles.price}>
                            ${oferta.total.toFixed(2)}
                          </Text>
                        </View>

                        <Divider style={styles.divider} />

                        <View style={styles.ofertaItems}>
                          {oferta.items.map((item: any, idx: number) => (
                            <View key={idx} style={styles.ofertaItemRow}>
                              <View style={styles.ofertaItemInfo}>
                                <Text variant="bodyMedium">{item.nombre}</Text>
                                <Text variant="bodySmall" style={styles.ofertaItemDetail}>
                                  {item.cantidad} × ${item.precioUnitario}
                                </Text>
                              </View>
                              <Text variant="bodyMedium" style={styles.subtotal}>
                                ${item.subtotal.toFixed(2)}
                              </Text>
                            </View>
                          ))}
                        </View>

                        {oferta.notas && (
                          <View style={styles.ofertaNotas}>
                            <Text variant="bodySmall">{oferta.notas}</Text>
                          </View>
                        )}

                        {user?.rol === ROLES.SOLICITANTE && (
                          <Button mode="contained" style={styles.acceptButton}>
                            Aceptar oferta
                          </Button>
                        )}
                      </Card.Content>
                    </Card>
                  ))
                )}
              </View>
            )}
          </View>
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
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  titulo: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  categoria: {
    color: '#666',
  },
  divider: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descripcion: {
    color: '#333',
    lineHeight: 22,
  },
  detailsGrid: {
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  detailIcon: {
    fontSize: 20,
  },
  detailLabel: {
    color: '#666',
    marginBottom: 4,
  },
  insumosSection: {
    marginTop: 8,
  },
  insumosTitleRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  insumoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  insumoQuantity: {
    color: '#666',
  },
  enviarCotizacionButton: {
    marginBottom: 16,
    backgroundColor: '#2D7CF6',
  },
  tabsContainer: {
    marginTop: 8,
  },
  tabButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
  },
  tabContent: {
    gap: 16,
  },
  compararButton: {
    marginBottom: 8,
    borderColor: '#2D7CF6',
  },
  emptyCard: {
    padding: 24,
  },
  emptyContent: {
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#999',
    textAlign: 'center',
  },
  cotizacionCard: {
    marginBottom: 12,
    elevation: 2,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#2D7CF6',
  },
  cotizacionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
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
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  plazo: {
    color: '#666',
  },
  notasSection: {
    marginBottom: 16,
  },
  label: {
    color: '#666',
    marginBottom: 4,
  },
  itemsSection: {
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  checkIcon: {
    color: '#4CAF50',
    fontSize: 16,
  },
  crossIcon: {
    color: '#999',
    fontSize: 16,
  },
  excludedText: {
    color: '#666',
  },
  selectedBadge: {
    backgroundColor: '#e8f5e9',
    color: '#4CAF50',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  selectButton: {
    backgroundColor: '#2D7CF6',
  },
  ofertaCard: {
    marginBottom: 12,
    elevation: 2,
  },
  ofertaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  fecha: {
    color: '#666',
    marginTop: 4,
  },
  ofertaItems: {
    marginBottom: 16,
  },
  ofertaItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  ofertaItemInfo: {
    flex: 1,
  },
  ofertaItemDetail: {
    color: '#666',
    marginTop: 4,
  },
  subtotal: {
    fontWeight: '500',
  },
  ofertaNotas: {
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    marginBottom: 16,
  },
  acceptButton: {
    backgroundColor: '#2D7CF6',
  },
});

