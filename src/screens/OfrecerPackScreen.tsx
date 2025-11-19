import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, TextInput, IconButton, Divider } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useServices } from '../core/contexts/ServicesContext';
import { useInsumos } from '../core/contexts/InsumosContext';
import { useAuth } from '../core/contexts/AuthContext';
import { SERVICE_STATES } from '../core/constants/serviceStates';
import { EmptyState } from '../components/EmptyState';

interface ItemPack {
  id: string;
  insumoId: string;
  nombre: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export default function OfrecerPackScreen({ navigation }: any) {
  const { user } = useAuth();
  const { state: servicesState } = useServices();
  const { state: insumosState } = useInsumos();
  const [servicioSeleccionado, setServicioSeleccionado] = useState('');
  const [items, setItems] = useState<ItemPack[]>([]);
  const [notas, setNotas] = useState('');

  // Servicios disponibles para cotizar
  const serviciosDisponibles = servicesState.servicios.filter(
    s => s.estado === SERVICE_STATES.PUBLICADO
  );

  // Insumos del proveedor actual
  const misInsumos = insumosState.supplies.filter(i => i.proveedorId === user?.id);

  const agregarItem = () => {
    const nuevoItem: ItemPack = {
      id: Date.now().toString(),
      insumoId: '',
      nombre: '',
      cantidad: 0,
      precioUnitario: 0,
      subtotal: 0,
    };
    setItems([...items, nuevoItem]);
  };

  const eliminarItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const actualizarItem = (id: string, insumoId: string) => {
    const insumo = misInsumos.find(i => i.id === insumoId);
    if (!insumo) return;

    setItems(items.map(i => {
      if (i.id === id) {
        const cantidad = i.cantidad || 1;
        return {
          ...i,
          insumoId,
          nombre: insumo.nombre,
          precioUnitario: insumo.precioUnitario,
          subtotal: cantidad * insumo.precioUnitario,
        };
      }
      return i;
    }));
  };

  const actualizarCantidad = (id: string, cantidad: number) => {
    setItems(items.map(i => {
      if (i.id === id) {
        return {
          ...i,
          cantidad,
          subtotal: cantidad * i.precioUnitario,
        };
      }
      return i;
    }));
  };

  const calcularTotal = () => {
    return items.reduce((sum, item) => sum + item.subtotal, 0);
  };

  const handleEnviar = () => {
    if (!servicioSeleccionado) {
      Alert.alert('Error', 'Por favor selecciona un servicio');
      return;
    }
    if (items.length === 0 || items.some(i => !i.insumoId || i.cantidad === 0)) {
      Alert.alert('Error', 'Por favor completa todos los items del pack');
      return;
    }

    // TODO: Implementar lógica para enviar oferta de pack al context
    Alert.alert('Éxito', 'Oferta de pack enviada exitosamente', [
      {
        text: 'OK',
        onPress: () => navigation.goBack()
      }
    ]);
  };

  const servicioInfo = serviciosDisponibles.find(s => s.id === servicioSeleccionado);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Service Selection */}
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Seleccionar servicio *
              </Text>
              <View style={styles.picker}>
                <Picker
                  selectedValue={servicioSeleccionado}
                  onValueChange={(value) => setServicioSeleccionado(value)}
                >
                  <Picker.Item label="Selecciona un servicio" value="" />
                  {serviciosDisponibles.map(servicio => (
                    <Picker.Item
                      key={servicio.id}
                      label={`${servicio.titulo} - ${servicio.ciudad}`}
                      value={servicio.id}
                    />
                  ))}
                </Picker>
              </View>

              {servicioInfo && (
                <Card style={styles.infoCard}>
                  <Card.Content>
                    <Text variant="titleSmall" style={styles.infoTitle}>
                      Insumos requeridos
                    </Text>
                    {(servicioInfo.insumosRequeridos || servicioInfo.insumos || []).map((insumo: any) => (
                      <View key={insumo.id} style={styles.insumoRow}>
                        <Text variant="bodySmall">{insumo.nombre}</Text>
                        <Text variant="bodySmall" style={styles.insumoQuantity}>
                          {insumo.cantidad} {insumo.unidad}
                        </Text>
                      </View>
                    ))}
                  </Card.Content>
                </Card>
              )}
            </Card.Content>
          </Card>

          {/* Items Pack */}
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.header}>
                <View>
                  <Text variant="titleMedium" style={styles.sectionTitle}>
                    Items del pack
                  </Text>
                  <Text variant="bodySmall" style={styles.sectionSubtitle}>
                    Selecciona los insumos a ofrecer
                  </Text>
                </View>
                <Button
                  mode="outlined"
                  onPress={agregarItem}
                  compact
                  icon="plus"
                >
                  Agregar
                </Button>
              </View>

              {items.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyIcon}>📦</Text>
                  <Text variant="bodyMedium" style={styles.emptyText}>
                    Aún no has agregado items
                  </Text>
                  <Button
                    mode="outlined"
                    onPress={agregarItem}
                    style={styles.emptyButton}
                    icon="plus"
                  >
                    Agregar primer item
                  </Button>
                </View>
              ) : (
                <View style={styles.itemsList}>
                  {items.map((item, index) => (
                    <Card key={item.id} style={styles.itemCard}>
                      <Card.Content>
                        <View style={styles.itemHeader}>
                          <Text variant="bodySmall" style={styles.itemNumber}>
                            Item #{index + 1}
                          </Text>
                          <IconButton
                            icon="delete"
                            size={20}
                            onPress={() => eliminarItem(item.id)}
                          />
                        </View>

                        <View style={styles.pickerContainer}>
                          <Text variant="bodySmall" style={styles.label}>Insumo</Text>
                          <View style={styles.picker}>
                            <Picker
                              selectedValue={item.insumoId}
                              onValueChange={(value) => actualizarItem(item.id, value)}
                            >
                              <Picker.Item label="Selecciona insumo" value="" />
                              {misInsumos.map(insumo => (
                                <Picker.Item
                                  key={insumo.id}
                                  label={`${insumo.nombre} - $${insumo.precioUnitario}/${insumo.unidad}`}
                                  value={insumo.id}
                                />
                              ))}
                            </Picker>
                          </View>
                        </View>

                        <TextInput
                          label="Cantidad"
                          value={item.cantidad?.toString() || ''}
                          onChangeText={(text) => actualizarCantidad(item.id, parseFloat(text) || 0)}
                          keyboardType="numeric"
                          mode="outlined"
                          style={styles.input}
                        />

                        <View style={styles.subtotalContainer}>
                          <Text variant="bodySmall" style={styles.label}>Subtotal</Text>
                          <Text variant="titleMedium" style={styles.subtotal}>
                            ${item.subtotal.toFixed(2)}
                          </Text>
                        </View>
                      </Card.Content>
                    </Card>
                  ))}

                  <Card style={styles.totalCard}>
                    <Card.Content>
                      <View style={styles.totalRow}>
                        <Text variant="bodySmall" style={styles.totalLabel}>Total</Text>
                        <Text variant="headlineMedium" style={styles.total}>
                          ${calcularTotal().toFixed(2)}
                        </Text>
                      </View>
                    </Card.Content>
                  </Card>
                </View>
              )}
            </Card.Content>
          </Card>

          {/* Notes */}
          <Card style={styles.card}>
            <Card.Content>
              <TextInput
                label="Notas adicionales"
                value={notas}
                onChangeText={setNotas}
                placeholder="Información sobre entrega, descuentos, etc."
                mode="outlined"
                multiline
                numberOfLines={3}
              />
            </Card.Content>
          </Card>

          {/* Actions */}
          <View style={styles.actions}>
            <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              style={styles.button}
            >
              Cancelar
            </Button>
            <Button
              mode="contained"
              onPress={handleEnviar}
              style={[styles.button, styles.submitButton]}
            >
              Enviar oferta
            </Button>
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
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sectionSubtitle: {
    color: '#666',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    backgroundColor: '#fff',
    marginTop: 8,
  },
  infoCard: {
    marginTop: 12,
    backgroundColor: '#e3f2fd',
  },
  infoTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  insumoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  insumoQuantity: {
    color: '#666',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 32,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 8,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    color: '#666',
    marginBottom: 16,
  },
  emptyButton: {
    marginTop: 8,
  },
  itemsList: {
    gap: 12,
  },
  itemCard: {
    backgroundColor: '#fafafa',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemNumber: {
    color: '#666',
    fontWeight: '500',
  },
  pickerContainer: {
    marginBottom: 12,
  },
  label: {
    color: '#666',
    marginBottom: 4,
  },
  input: {
    marginBottom: 12,
  },
  subtotalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  subtotal: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  totalCard: {
    backgroundColor: '#f9f9f9',
    marginTop: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#666',
  },
  total: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
  },
  submitButton: {
    backgroundColor: '#2D7CF6',
  },
});

