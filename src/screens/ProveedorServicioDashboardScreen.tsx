import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Searchbar, Chip } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useServices } from '../core/contexts/ServicesContext';
import { SERVICE_STATES } from '../core/constants/serviceStates';
import { SERVICE_CATEGORIES } from '../core/constants/categories';
import { ServiceCard } from '../components/ServiceCard';
import { EmptyState } from '../components/EmptyState';

export default function ProveedorServicioDashboardScreen({ navigation }: any) {
  const { user } = useAuth();
  const { state } = useServices();
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');

  // Servicios disponibles para cotizar
  const serviciosDisponibles = state.servicios.filter(s =>
    s.estado === SERVICE_STATES.PUBLICADO || 
    s.estado === SERVICE_STATES.EN_EVALUACION
  );

  // Aplicar filtros
  const serviciosFiltrados = serviciosDisponibles.filter(servicio => {
    const matchBusqueda = servicio.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                         servicio.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    const matchCategoria = categoriaFiltro === 'todas' || servicio.categoria === categoriaFiltro;
    return matchBusqueda && matchCategoria;
  });

  const handleVerServicio = (servicio: any) => {
    navigation.navigate('DetalleServicio', { 
      servicio,
      fromProveedor: true
    });
  };

  const categorias = ['todas', ...Object.values(SERVICE_CATEGORIES)];

  return (
    <View style={styles.container}>
      {/* Búsqueda */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Buscar servicios..."
          onChangeText={setBusqueda}
          value={busqueda}
          style={styles.searchBar}
        />
      </View>

      {/* Filtros de categoría */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryFilters}
        contentContainerStyle={styles.categoryFiltersContent}
      >
        {categorias.map(cat => (
          <Chip
            key={cat}
            selected={categoriaFiltro === cat}
            onPress={() => setCategoriaFiltro(cat)}
            style={styles.chip}
            compact
            textStyle={styles.chipText}
          >
            {cat === 'todas' ? 'Todas' : cat}
          </Chip>
        ))}
      </ScrollView>

      {/* Lista de servicios */}
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            {serviciosFiltrados.length} servicios disponibles
          </Text>

          {serviciosFiltrados.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No hay servicios"
              description="No se encontraron servicios que coincidan con tu búsqueda"
            />
          ) : (
            serviciosFiltrados.map(servicio => (
              <ServiceCard
                key={servicio.id}
                servicio={servicio}
                onPress={() => handleVerServicio(servicio)}
                showSolicitante
              />
            ))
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
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchBar: {
    elevation: 2,
  },
  categoryFilters: {
    maxHeight: 50,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  categoryFiltersContent: {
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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
});

