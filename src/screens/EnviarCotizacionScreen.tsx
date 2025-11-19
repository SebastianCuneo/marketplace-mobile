import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, TextInput, Divider, IconButton } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useServices } from '../core/contexts/ServicesContext';
import { Cotizacion } from '../core/types';

export default function EnviarCotizacionScreen({ route, navigation }: any) {
  const { servicio } = route.params;
  const { user } = useAuth();
  const { addQuotation } = useServices();

  const [precio, setPrecio] = useState('');
  const [plazo, setPlazo] = useState('');
  const [notas, setNotas] = useState('');
  const [itemsIncluidos, setItemsIncluidos] = useState<string[]>(['']);
  const [itemsExcluidos, setItemsExcluidos] = useState<string[]>(['']);

  const agregarItemIncluido = () => {
    setItemsIncluidos([...itemsIncluidos, '']);
  };

  const agregarItemExcluido = () => {
    setItemsExcluidos([...itemsExcluidos, '']);
  };

  const eliminarItemIncluido = (index: number) => {
    if (itemsIncluidos.length > 1) {
      setItemsIncluidos(itemsIncluidos.filter((_, i) => i !== index));
    }
  };

  const eliminarItemExcluido = (index: number) => {
    if (itemsExcluidos.length > 1) {
      setItemsExcluidos(itemsExcluidos.filter((_, i) => i !== index));
    }
  };

  const actualizarItemIncluido = (index: number, valor: string) => {
    const nuevos = [...itemsIncluidos];
    nuevos[index] = valor;
    setItemsIncluidos(nuevos);
  };

  const actualizarItemExcluido = (index: number, valor: string) => {
    const nuevos = [...itemsExcluidos];
    nuevos[index] = valor;
    setItemsExcluidos(nuevos);
  };

  const handleEnviar = () => {
    if (!precio || !plazo) {
      Alert.alert('Error', 'Por favor completa el precio y el plazo');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'Debes estar logueado para enviar una cotización');
      return;
    }

    const nuevaCotizacion: Cotizacion = {
      id: `cot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      servicioId: servicio.id,
      proveedorId: user.id,
      proveedorNombre: user.nombre,
      proveedorRating: user.rating || 4.0,
      precio: parseFloat(precio),
      plazo,
      notas,
      itemsIncluidos: itemsIncluidos.filter(i => i.trim() !== ''),
      itemsExcluidos: itemsExcluidos.filter(i => i.trim() !== ''),
      estado: 'enviada',
      fechaEnvio: new Date().toISOString(),
    };

    addQuotation(nuevaCotizacion);
    Alert.alert('Éxito', 'Cotización enviada exitosamente', [
      {
        text: 'OK',
        onPress: () => navigation.goBack()
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Service Info */}
          <Card style={styles.infoCard}>
            <Card.Content>
              <Text variant="titleMedium" style={styles.infoTitle}>
                Resumen del servicio
              </Text>
              <Text variant="bodyMedium" style={styles.descripcion}>
                {servicio.descripcion}
              </Text>
              <View style={styles.infoDetails}>
                <Text variant="bodySmall">📍 {servicio.ciudad}</Text>
                <Text variant="bodySmall">
                  📅 {new Date(servicio.fecha).toLocaleDateString('es-ES')}
                </Text>
                <Text variant="bodySmall">
                  📦 {servicio.insumos?.length || servicio.insumosRequeridos?.length || 0} insumos requeridos
                </Text>
              </View>
            </Card.Content>
          </Card>

          {/* Form */}
          <Card style={styles.formCard}>
            <Card.Content>
              <TextInput
                label="Precio total ($) *"
                value={precio}
                onChangeText={setPrecio}
                keyboardType="numeric"
                mode="outlined"
                style={styles.input}
              />

              <TextInput
                label="Plazo de ejecución *"
                value={plazo}
                onChangeText={setPlazo}
                placeholder="ej. 15 días"
                mode="outlined"
                style={styles.input}
              />

              <TextInput
                label="Notas adicionales"
                value={notas}
                onChangeText={setNotas}
                placeholder="Información adicional sobre tu cotización..."
                mode="outlined"
                multiline
                numberOfLines={3}
                style={styles.input}
              />

              <Divider style={styles.divider} />

              {/* Items Incluidos */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <View>
                    <Text variant="titleMedium" style={styles.sectionTitle}>
                      Servicios incluidos
                    </Text>
                    <Text variant="bodySmall" style={styles.sectionSubtitle}>
                      ¿Qué incluye tu cotización?
                    </Text>
                  </View>
                  <Button
                    mode="outlined"
                    onPress={agregarItemIncluido}
                    compact
                    icon="plus"
                  >
                    Agregar
                  </Button>
                </View>

                {itemsIncluidos.map((item, index) => (
                  <View key={index} style={styles.itemRow}>
                    <TextInput
                      value={item}
                      onChangeText={(valor) => actualizarItemIncluido(index, valor)}
                      placeholder="ej. Instalación completa"
                      mode="outlined"
                      style={styles.itemInput}
                    />
                    <IconButton
                      icon="close"
                      size={20}
                      onPress={() => eliminarItemIncluido(index)}
                      disabled={itemsIncluidos.length === 1}
                    />
                  </View>
                ))}
              </View>

              <Divider style={styles.divider} />

              {/* Items Excluidos */}
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <View>
                    <Text variant="titleMedium" style={styles.sectionTitle}>
                      No incluye
                    </Text>
                    <Text variant="bodySmall" style={styles.sectionSubtitle}>
                      ¿Qué no incluye tu cotización?
                    </Text>
                  </View>
                  <Button
                    mode="outlined"
                    onPress={agregarItemExcluido}
                    compact
                    icon="plus"
                  >
                    Agregar
                  </Button>
                </View>

                {itemsExcluidos.map((item, index) => (
                  <View key={index} style={styles.itemRow}>
                    <TextInput
                      value={item}
                      onChangeText={(valor) => actualizarItemExcluido(index, valor)}
                      placeholder="ej. Materiales"
                      mode="outlined"
                      style={styles.itemInput}
                    />
                    <IconButton
                      icon="close"
                      size={20}
                      onPress={() => eliminarItemExcluido(index)}
                      disabled={itemsExcluidos.length === 1}
                    />
                  </View>
                ))}
              </View>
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
              Enviar cotización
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
  infoCard: {
    marginBottom: 16,
    backgroundColor: '#e3f2fd',
    elevation: 2,
  },
  infoTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descripcion: {
    marginBottom: 12,
    lineHeight: 20,
  },
  infoDetails: {
    gap: 4,
  },
  formCard: {
    marginBottom: 16,
    elevation: 2,
  },
  input: {
    marginBottom: 16,
  },
  divider: {
    marginVertical: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: 'bold',
  },
  sectionSubtitle: {
    color: '#666',
    marginTop: 4,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemInput: {
    flex: 1,
    marginRight: 8,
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

