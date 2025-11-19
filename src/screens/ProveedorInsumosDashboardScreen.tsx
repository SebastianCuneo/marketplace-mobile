import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, FAB, Card, Chip, Searchbar, Button, Menu } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useInsumos } from '../core/contexts/InsumosContext';
import { EmptyState } from '../components/EmptyState';

export default function ProveedorInsumosDashboardScreen({ navigation }: any) {
  const { user } = useAuth();
  const { state: insumosState, deleteSupply } = useInsumos();
  const [busqueda, setBusqueda] = useState('');
  const [menuVisible, setMenuVisible] = useState<string | null>(null);

  // Insumos del proveedor actual
  const misInsumos = insumosState.supplies.filter(
    i => i.proveedorId === user?.id
  );

  // Filtrar por búsqueda
  const insumosFiltrados = misInsumos.filter(insumo =>
    insumo.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    insumo.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleEditarInsumo = (insumo: any) => {
    navigation.navigate('AgregarInsumo', { insumo });
  };

  const handleEliminarInsumo = (id: string) => {
    deleteSupply(id);
    setMenuVisible(null);
  };

  const renderInsumoCard = (insumo: any) => (
    <Card key={insumo.id} style={styles.card}>
      <Card.Content>
        <View style={styles.cardHeader}>
          <View style={styles.cardInfo}>
            <Text variant="titleMedium" style={styles.insumoName}>
              {insumo.nombre}
            </Text>
            <Text variant="bodySmall" style={styles.category}>
              {insumo.categoria}
            </Text>
          </View>
          <Menu
            visible={menuVisible === insumo.id}
            onDismiss={() => setMenuVisible(null)}
            anchor={
              <TouchableOpacity onPress={() => setMenuVisible(insumo.id)}>
                <Text style={styles.menuIcon}>⋮</Text>
              </TouchableOpacity>
            }
          >
            <Menu.Item
              onPress={() => {
                handleEditarInsumo(insumo);
                setMenuVisible(null);
              }}
              title="Editar"
            />
            <Menu.Item
              onPress={() => handleEliminarInsumo(insumo.id)}
              title="Eliminar"
            />
          </Menu>
        </View>

        <View style={styles.insumoDetails}>
          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>Precio:</Text>
            <Text variant="bodyMedium" style={styles.price}>
              ${insumo.precioUnitario}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>Stock:</Text>
            <Text 
              variant="bodyMedium" 
              style={[
                styles.stock,
                insumo.stock < 10 ? styles.stockBajo : {}
              ]}
            >
              {insumo.stock} {insumo.unidad}
            </Text>
          </View>
        </View>

        {insumo.stock < 10 && (
          <Chip 
            icon="alert" 
            style={styles.alertChip}
            textStyle={styles.alertChipText}
          >
            Stock bajo
          </Chip>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      {/* Búsqueda */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Buscar insumos..."
          onChangeText={setBusqueda}
          value={busqueda}
          style={styles.searchBar}
        />
      </View>

      {/* Botón de ofrecer pack */}
      <View style={styles.actionButtons}>
        <Button
          mode="outlined"
          icon="package-variant"
          onPress={() => navigation.navigate('OfrecerPack')}
          style={styles.ofrecerPackButton}
        >
          Ofrecer Pack
        </Button>
      </View>

      {/* Lista de insumos */}
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Mi Catálogo ({insumosFiltrados.length})
          </Text>

          {insumosFiltrados.length === 0 ? (
            <EmptyState
              icon="📦"
              title={busqueda ? 'No se encontraron insumos' : 'Catálogo vacío'}
              description={
                busqueda
                  ? 'No hay insumos que coincidan con tu búsqueda'
                  : 'Agrega insumos a tu catálogo para empezar'
              }
            />
          ) : (
            insumosFiltrados.map(renderInsumoCard)
          )}
        </View>
      </ScrollView>

      {/* FAB para agregar insumo */}
      <FAB
        icon="plus"
        label="Agregar Insumo"
        style={styles.fab}
        onPress={() => navigation.navigate('AgregarInsumo')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchBar: {
    elevation: 2,
  },
  actionButtons: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  ofrecerPackButton: {
    borderColor: '#2D7CF6',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 80,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardInfo: {
    flex: 1,
  },
  insumoName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: {
    color: '#666',
  },
  menuIcon: {
    fontSize: 24,
    color: '#666',
    paddingHorizontal: 8,
  },
  insumoDetails: {
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    color: '#666',
  },
  price: {
    color: '#2D7CF6',
    fontWeight: 'bold',
  },
  stock: {
    fontWeight: '500',
  },
  stockBajo: {
    color: '#d32f2f',
  },
  alertChip: {
    backgroundColor: '#ffebee',
    alignSelf: 'flex-start',
  },
  alertChipText: {
    color: '#d32f2f',
    fontSize: 12,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2D7CF6',
  },
});

