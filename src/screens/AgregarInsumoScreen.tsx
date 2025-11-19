import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, TextInput } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useAuth } from '../core/contexts/AuthContext';
import { useInsumos } from '../core/contexts/InsumosContext';
import { InsumosCatalogo } from '../core/types';

// Categorías y unidades
const CATEGORIES_ARRAY = [
  'Construcción',
  'Plomería',
  'Electricidad',
  'Pintura',
  'Carpintería',
  'Jardinería',
  'Limpieza',
  'Otros'
];

const UNITS_OPTIONS = [
  { value: 'unidad', label: 'Unidad' },
  { value: 'kg', label: 'Kilogramo (kg)' },
  { value: 'g', label: 'Gramo (g)' },
  { value: 'l', label: 'Litro (l)' },
  { value: 'ml', label: 'Mililitro (ml)' },
  { value: 'm', label: 'Metro (m)' },
  { value: 'cm', label: 'Centímetro (cm)' },
  { value: 'm2', label: 'Metro cuadrado (m²)' },
  { value: 'm3', label: 'Metro cúbico (m³)' },
  { value: 'caja', label: 'Caja' },
  { value: 'paquete', label: 'Paquete' },
];

export default function AgregarInsumoScreen({ route, navigation }: any) {
  const { insumo: insumoToEdit } = route.params || {};
  const { addSupply, updateSupply } = useInsumos();
  const { user } = useAuth();

  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('');
  const [unidad, setUnidad] = useState('');
  const [precioUnitario, setPrecioUnitario] = useState('');
  const [stock, setStock] = useState('');

  useEffect(() => {
    if (insumoToEdit) {
      setNombre(insumoToEdit.nombre);
      setCategoria(insumoToEdit.categoria);
      setUnidad(insumoToEdit.unidad);
      setPrecioUnitario(insumoToEdit.precioUnitario.toString());
      setStock(insumoToEdit.stock.toString());
    }
  }, [insumoToEdit]);

  const handleGuardar = () => {
    if (!nombre || !categoria || !unidad || !precioUnitario || !stock) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'Debes estar logueado');
      return;
    }

    if (insumoToEdit) {
      // Modo edición
      updateSupply(insumoToEdit.id, {
        nombre,
        categoria,
        unidad,
        precioUnitario: parseFloat(precioUnitario),
        stock: parseInt(stock),
      });
      Alert.alert('Éxito', 'Insumo actualizado exitosamente', [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]);
    } else {
      // Modo creación
      const nuevoInsumo: InsumosCatalogo = {
        id: `sup-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        proveedorId: user.id,
        nombre,
        categoria,
        unidad,
        precioUnitario: parseFloat(precioUnitario),
        stock: parseInt(stock),
      };
      addSupply(nuevoInsumo);
      Alert.alert('Éxito', 'Insumo agregado al catálogo exitosamente', [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Form */}
          <Card style={styles.formCard}>
            <Card.Content>
              <TextInput
                label="Nombre del insumo *"
                value={nombre}
                onChangeText={setNombre}
                placeholder="ej. Cemento Portland"
                mode="outlined"
                style={styles.input}
              />

              <View style={styles.pickerContainer}>
                <Text variant="bodySmall" style={styles.pickerLabel}>Categoría *</Text>
                <View style={styles.picker}>
                  <Picker
                    selectedValue={categoria}
                    onValueChange={(value) => setCategoria(value)}
                  >
                    <Picker.Item label="Selecciona una categoría" value="" />
                    {CATEGORIES_ARRAY.map((cat) => (
                      <Picker.Item key={cat} label={cat} value={cat} />
                    ))}
                  </Picker>
                </View>
              </View>

              <View style={styles.pickerContainer}>
                <Text variant="bodySmall" style={styles.pickerLabel}>Unidad de medida *</Text>
                <View style={styles.picker}>
                  <Picker
                    selectedValue={unidad}
                    onValueChange={(value) => setUnidad(value)}
                  >
                    <Picker.Item label="Selecciona unidad" value="" />
                    {UNITS_OPTIONS.map((unit) => (
                      <Picker.Item key={unit.value} label={unit.label} value={unit.value} />
                    ))}
                  </Picker>
                </View>
              </View>

              <TextInput
                label="Precio unitario ($) *"
                value={precioUnitario}
                onChangeText={setPrecioUnitario}
                keyboardType="numeric"
                placeholder="0.00"
                mode="outlined"
                style={styles.input}
              />

              <TextInput
                label="Stock disponible *"
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
                placeholder="0"
                mode="outlined"
                style={styles.input}
              />
            </Card.Content>
          </Card>

          {/* Preview */}
          {nombre && precioUnitario && stock && (
            <Card style={styles.previewCard}>
              <Card.Content>
                <Text variant="bodySmall" style={styles.previewLabel}>Vista previa</Text>
                <View style={styles.previewContent}>
                  <View style={styles.previewLeft}>
                    <Text variant="titleMedium" style={styles.previewNombre}>
                      {nombre}
                    </Text>
                    <Text variant="bodySmall" style={styles.previewCategoria}>
                      {categoria || 'Sin categoría'}
                    </Text>
                  </View>
                  <View style={styles.previewRight}>
                    <Text variant="titleLarge" style={styles.previewPrecio}>
                      ${parseFloat(precioUnitario || '0').toFixed(2)}
                    </Text>
                    <Text variant="bodySmall" style={styles.previewStock}>
                      Stock: {stock} {unidad}
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          )}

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
              onPress={handleGuardar}
              style={[styles.button, styles.submitButton]}
            >
              {insumoToEdit ? 'Actualizar insumo' : 'Guardar insumo'}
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
  formCard: {
    marginBottom: 16,
    elevation: 2,
  },
  input: {
    marginBottom: 16,
  },
  pickerContainer: {
    marginBottom: 16,
  },
  pickerLabel: {
    marginBottom: 8,
    color: '#666',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  previewCard: {
    marginBottom: 16,
    backgroundColor: '#e3f2fd',
    elevation: 2,
  },
  previewLabel: {
    color: '#666',
    marginBottom: 8,
  },
  previewContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  previewLeft: {
    flex: 1,
  },
  previewNombre: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  previewCategoria: {
    color: '#666',
  },
  previewRight: {
    alignItems: 'flex-end',
  },
  previewPrecio: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  previewStock: {
    color: '#666',
    marginTop: 4,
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

