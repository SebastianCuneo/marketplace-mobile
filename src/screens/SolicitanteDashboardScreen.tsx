import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, FAB, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useServices } from '../core/contexts/ServicesContext';
import { SERVICE_STATES } from '../core/constants/serviceStates';
import { ServiceCard } from '../components/ServiceCard';
import { StatsCard } from '../components/StatsCard';
import { EmptyState } from '../components/EmptyState';

export default function SolicitanteDashboardScreen({ navigation }: any) {
  const { user } = useAuth();
  const { state } = useServices();
  const [filtroEstado, setFiltroEstado] = useState('todos');

  // Filtrar servicios del usuario actual
  const misServicios = state.servicios.filter(s => s.solicitanteId === user?.id);

  // Aplicar filtro de estado
  const serviciosFiltrados = filtroEstado === 'todos'
    ? misServicios
    : misServicios.filter(s => s.estado === filtroEstado);

  // Estadísticas
  const stats = {
    publicados: misServicios.filter(s => 
      s.estado === SERVICE_STATES.PUBLICADO || 
      s.estado === SERVICE_STATES.EN_EVALUACION
    ).length,
    enProgreso: misServicios.filter(s => s.estado === SERVICE_STATES.ASIGNADO).length,
    completados: misServicios.filter(s => s.estado === SERVICE_STATES.COMPLETADO).length,
  };

  const handleVerDetalle = (servicio: any) => {
    navigation.navigate('DetalleServicio', { servicio });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Estadísticas */}
          <View style={styles.statsRow}>
            <StatsCard icon="📝" label="Publicados" value={stats.publicados} />
            <StatsCard icon="⏳" label="En Progreso" value={stats.enProgreso} color="#FF9800" />
            <StatsCard icon="✅" label="Completados" value={stats.completados} color="#4CAF50" />
          </View>

          {/* Filtros */}
          <SegmentedButtons
            value={filtroEstado}
            onValueChange={setFiltroEstado}
            buttons={[
              { value: 'todos', label: 'Todos' },
              { value: SERVICE_STATES.PUBLICADO, label: 'Publicados' },
              { value: SERVICE_STATES.ASIGNADO, label: 'En Progreso' },
              { value: SERVICE_STATES.COMPLETADO, label: 'Completados' },
            ]}
            style={styles.filters}
          />

          {/* Lista de servicios */}
          <Text variant="titleMedium" style={styles.sectionTitle}>
            {filtroEstado === 'todos' ? 'Todos mis servicios' : `Servicios ${filtroEstado}`}
          </Text>

          {serviciosFiltrados.length === 0 ? (
            <EmptyState
              icon="📭"
              title="No hay servicios"
              description={
                filtroEstado === 'todos'
                  ? 'Aún no has publicado ningún servicio'
                  : `No tienes servicios en estado ${filtroEstado}`
              }
            />
          ) : (
            serviciosFiltrados.map(servicio => (
              <ServiceCard
                key={servicio.id}
                servicio={servicio}
                onPress={() => handleVerDetalle(servicio)}
              />
            ))
          )}
        </View>
      </ScrollView>

      {/* FAB para publicar */}
      <FAB
        icon="plus"
        label="Publicar Servicio"
        style={styles.fab}
        onPress={() => navigation.navigate('PublicarServicio')}
      />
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
    paddingBottom: 80,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
    marginHorizontal: -4,
  },
  filters: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2D7CF6',
  },
});

