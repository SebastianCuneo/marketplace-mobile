# 📱 Instrucciones para Completar Marketplace Mobile

## 🎯 Objetivo
Completar la aplicación mobile de React Native con Expo para que tenga **todas las funcionalidades** de la versión web, manteniendo la misma lógica de negocio y experiencia de usuario adaptada a mobile.

---

## 📊 Estado Actual vs Objetivo

### ✅ **Ya Implementado en Mobile:**
- LoginScreen
- HomeScreen (básico)
- PerfilScreen
- PublicarServicioScreen
- Navegación básica con Stack y Tab Navigator
- Contextos compartidos (AuthContext, ServicesContext, InsumosContext)

### ❌ **Falta Implementar (12 Screens):**
1. SolicitanteDashboardScreen
2. ProveedorServicioDashboardScreen  
3. ProveedorInsumosDashboardScreen
4. DetalleServicioScreen
5. ComparadorScreen
6. EnviarCotizacionScreen
7. MisCotizacionesScreen
8. AgregarInsumoScreen
9. OfrecerPackScreen
10. Mejorar navegación con Bottom Tabs por rol
11. Filtros y búsqueda en dashboards
12. Componentes reutilizables (Cards, Badges personalizados)

---

## 🏗️ Arquitectura y Estructura

### Estructura de carpetas a mantener:
```
src/
├── screens/           # Pantallas principales
├── components/        # Componentes reutilizables (CREAR)
├── navigation/        # Navegación
├── core/             # Lógica compartida (ya existe)
│   ├── contexts/     # ✅ Ya completo
│   ├── types/        # ✅ Ya completo
│   ├── data/         # ✅ Ya completo
│   └── constants/    # ✅ Ya completo
└── utils/            # Utilidades (CREAR si necesario)
```

---

## 📝 PARTE 1: Crear Componentes Reutilizables

### 1.1 Crear `src/components/ServiceCard.tsx`

**Propósito:** Card reutilizable para mostrar servicios en listas

```typescript
import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, Badge } from 'react-native-paper';
import { Servicio } from '../core/types';
import { SERVICE_STATES, SERVICE_STATE_COLORS } from '../core/constants/serviceStates';

interface ServiceCardProps {
  servicio: Servicio;
  onPress: () => void;
  showSolicitante?: boolean;
}

export function ServiceCard({ servicio, onPress, showSolicitante }: ServiceCardProps) {
  const getEstadoBadgeColor = (estado: string) => {
    return SERVICE_STATE_COLORS[estado] || '#757575';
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
```

### 1.2 Crear `src/components/EmptyState.tsx`

```typescript
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card } from 'react-native-paper';

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        <Text style={styles.icon}>{icon}</Text>
        <Text variant="titleMedium" style={styles.title}>{title}</Text>
        <Text variant="bodyMedium" style={styles.description}>{description}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    color: '#666',
    textAlign: 'center',
  },
});
```

### 1.3 Crear `src/components/StatsCard.tsx`

```typescript
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';

interface StatsCardProps {
  icon: string;
  label: string;
  value: number;
  color?: string;
}

export function StatsCard({ icon, label, value, color = '#2D7CF6' }: StatsCardProps) {
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        <Text style={styles.icon}>{icon}</Text>
        <Text variant="displaySmall" style={[styles.value, { color }]}>
          {value}
        </Text>
        <Text variant="bodySmall" style={styles.label}>
          {label}
        </Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 4,
  },
  content: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  icon: {
    fontSize: 24,
    marginBottom: 8,
  },
  value: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  label: {
    color: '#666',
    textAlign: 'center',
  },
});
```

---

## 📝 PARTE 2: Actualizar Navegación

### 2.1 Modificar `src/navigation/RootNavigator.tsx`

Agregar TODAS las nuevas screens al Stack Navigator:

```typescript
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../core/contexts/AuthContext';
import { ROLES } from '../core/constants/roles';

// Import all screens
import LoginScreen from '../screens/LoginScreen';
import SolicitanteDashboardScreen from '../screens/SolicitanteDashboardScreen';
import ProveedorServicioDashboardScreen from '../screens/ProveedorServicioDashboardScreen';
import ProveedorInsumosDashboardScreen from '../screens/ProveedorInsumosDashboardScreen';
import PerfilScreen from '../screens/PerfilScreen';
import PublicarServicioScreen from '../screens/PublicarServicioScreen';
import DetalleServicioScreen from '../screens/DetalleServicioScreen';
import ComparadorScreen from '../screens/ComparadorScreen';
import EnviarCotizacionScreen from '../screens/EnviarCotizacionScreen';
import MisCotizacionesScreen from '../screens/MisCotizacionesScreen';
import AgregarInsumoScreen from '../screens/AgregarInsumoScreen';
import OfrecerPackScreen from '../screens/OfrecerPackScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tabs para SOLICITANTE
function SolicitanteTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#2D7CF6',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="ServiciosTab"
        component={SolicitanteDashboardScreen}
        options={{ 
          title: 'Mis Servicios',
          tabBarLabel: 'Servicios',
          headerShown: true
        }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ 
          title: 'Mi Perfil',
          tabBarLabel: 'Perfil',
          headerShown: true
        }}
      />
    </Tab.Navigator>
  );
}

// Bottom Tabs para PROVEEDOR_SERVICIO
function ProveedorServicioTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#2D7CF6',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="ServiciosTab"
        component={ProveedorServicioDashboardScreen}
        options={{ 
          title: 'Servicios Disponibles',
          tabBarLabel: 'Servicios',
          headerShown: true
        }}
      />
      <Tab.Screen
        name="CotizacionesTab"
        component={MisCotizacionesScreen}
        options={{ 
          title: 'Mis Cotizaciones',
          tabBarLabel: 'Cotizaciones',
          headerShown: true
        }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ 
          title: 'Mi Perfil',
          tabBarLabel: 'Perfil',
          headerShown: true
        }}
      />
    </Tab.Navigator>
  );
}

// Bottom Tabs para PROVEEDOR_INSUMOS
function ProveedorInsumosTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#2D7CF6',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="CatalogoTab"
        component={ProveedorInsumosDashboardScreen}
        options={{ 
          title: 'Mi Catálogo',
          tabBarLabel: 'Catálogo',
          headerShown: true
        }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ 
          title: 'Mi Perfil',
          tabBarLabel: 'Perfil',
          headerShown: true
        }}
      />
    </Tab.Navigator>
  );
}

// Main Tabs component that selects the right tabs based on role
function MainTabs() {
  const { user } = useAuth();

  if (user?.rol === ROLES.SOLICITANTE) {
    return <SolicitanteTabs />;
  } else if (user?.rol === ROLES.PROVEEDOR_SERVICIO) {
    return <ProveedorServicioTabs />;
  } else if (user?.rol === ROLES.PROVEEDOR_INSUMOS) {
    return <ProveedorInsumosTabs />;
  }

  return <SolicitanteTabs />; // Fallback
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: true }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Main" 
          component={MainTabs}
          options={{ headerShown: false }}
        />
        {/* Pantallas modales/secundarias */}
        <Stack.Screen 
          name="PublicarServicio" 
          component={PublicarServicioScreen}
          options={{ title: 'Publicar Servicio' }}
        />
        <Stack.Screen 
          name="DetalleServicio" 
          component={DetalleServicioScreen}
          options={{ title: 'Detalle del Servicio' }}
        />
        <Stack.Screen 
          name="Comparador" 
          component={ComparadorScreen}
          options={{ title: 'Comparar Cotizaciones' }}
        />
        <Stack.Screen 
          name="EnviarCotizacion" 
          component={EnviarCotizacionScreen}
          options={{ title: 'Enviar Cotización' }}
        />
        <Stack.Screen 
          name="AgregarInsumo" 
          component={AgregarInsumoScreen}
          options={{ title: 'Agregar Insumo' }}
        />
        <Stack.Screen 
          name="OfrecerPack" 
          component={OfrecerPackScreen}
          options={{ title: 'Ofrecer Pack de Insumos' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

---

## 📝 PARTE 3: Crear Screens de Dashboards

### 3.1 Crear `src/screens/SolicitanteDashboardScreen.tsx`

**Funcionalidad:** Dashboard para solicitantes que muestra sus servicios publicados, organizados por estado (tabs).

**Referencia Web:** `marketplace-web/src/Components/SolicitanteDashboard.tsx`

**Características:**
- Tabs para filtrar: Todos, Publicados, En Evaluación, Asignados, Completados
- Cards de servicios clickeables → ir a DetalleServicio
- FAB para publicar nuevo servicio
- Estadísticas en cards superiores

```typescript
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, FAB, Chip, SegmentedButtons } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useServices } from '../core/contexts/ServicesContext';
import { SERVICE_STATES } from '../core/constants/serviceStates';
import { ServiceCard } from '../components/ServiceCard';
import { StatsCard } from '../components/StatsCard';
import { EmptyState } from '../components/EmptyState';

export default function SolicitanteDashboardScreen({ navigation }: any) {
  const { user } = useAuth();
  const { services } = useServices();
  const [filtroEstado, setFiltroEstado] = useState('todos');

  // Filtrar servicios del usuario actual
  const misServicios = services.filter(s => s.solicitanteId === user?.id);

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
```

### 3.2 Crear `src/screens/ProveedorServicioDashboardScreen.tsx`

**Funcionalidad:** Dashboard para proveedores de servicios que muestra servicios disponibles para cotizar.

**Referencia Web:** `marketplace-web/src/Components/ProveedorServicioDashboard.tsx`

```typescript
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
  const { services } = useServices();
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');

  // Servicios disponibles para cotizar
  const serviciosDisponibles = services.filter(s =>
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
      fromProveedor: true  // Indicar que viene de proveedor para mostrar botón de cotizar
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
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  categoryFiltersContent: {
    paddingRight: 16,
  },
  chip: {
    marginHorizontal: 4,
    marginVertical: 4,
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
```

### 3.3 Crear `src/screens/ProveedorInsumosDashboardScreen.tsx`

**Funcionalidad:** Dashboard para proveedores de insumos que gestiona su catálogo.

**Referencia Web:** `marketplace-web/src/Components/ProveedorInsumosDashboard.tsx`

```typescript
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, FAB, Card, Chip, Searchbar, Button, Menu } from 'react-native-paper';
import { useAuth } from '../core/contexts/AuthContext';
import { useInsumos } from '../core/contexts/InsumosContext';
import { EmptyState } from '../components/EmptyState';

export default function ProveedorInsumosDashboardScreen({ navigation }: any) {
  const { user } = useAuth();
  const { state: insumosState, deleteSupply, updateStock } = useInsumos();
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
                insumo.stock < insumo.stockMinimo ? styles.stockBajo : {}
              ]}
            >
              {insumo.stock} {insumo.unidad}
            </Text>
          </View>
        </View>

        {insumo.stock < insumo.stockMinimo && (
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
```

---

## 📝 PARTE 4: Screens de Detalle y Acciones

### 4.1 Crear `src/screens/DetalleServicioScreen.tsx`

**Funcionalidad:** Muestra el detalle completo de un servicio con sus cotizaciones y ofertas de insumos.

**Referencia Web:** `marketplace-web/src/Components/DetalleServicio.tsx`

### 4.2 Crear `src/screens/ComparadorScreen.tsx`

**Funcionalidad:** Permite comparar múltiples cotizaciones lado a lado.

**Referencia Web:** `marketplace-web/src/Components/Comparador.tsx`

### 4.3 Crear `src/screens/EnviarCotizacionScreen.tsx`

**Funcionalidad:** Formulario para que proveedores envíen cotizaciones.

**Referencia Web:** `marketplace-web/src/Components/EnviarCotizacion.tsx`

### 4.4 Crear `src/screens/MisCotizacionesScreen.tsx`

**Funcionalidad:** Lista de cotizaciones enviadas por el proveedor.

**Referencia Web:** `marketplace-web/src/Components/MisCotizaciones.tsx`

### 4.5 Crear `src/screens/AgregarInsumoScreen.tsx`

**Funcionalidad:** Formulario para agregar/editar insumos al catálogo.

**Referencia Web:** `marketplace-web/src/Components/AgregarInsumo.tsx`

### 4.6 Crear `src/screens/OfrecerPackScreen.tsx`

**Funcionalidad:** Formulario para crear packs de insumos para un servicio.

**Referencia Web:** `marketplace-web/src/Components/OfrecerPack.tsx`

---

## 📝 PARTE 5: Mejorar Screens Existentes

### 5.1 Eliminar `HomeScreen.tsx` (ya no se usa)

Se reemplaza completamente por los 3 dashboards específicos por rol.

---

## ✅ Checklist de Implementación

Usar este checklist para ir marcando el progreso:

### Componentes Reutilizables
- [ ] ServiceCard.tsx
- [ ] EmptyState.tsx
- [ ] StatsCard.tsx

### Navegación
- [ ] Actualizar RootNavigator con todas las screens
- [ ] Implementar Bottom Tabs por rol
- [ ] Configurar navegación entre screens

### Dashboards
- [ ] SolicitanteDashboardScreen
- [ ] ProveedorServicioDashboardScreen
- [ ] ProveedorInsumosDashboardScreen

### Screens de Detalle
- [ ] DetalleServicioScreen
- [ ] ComparadorScreen

### Screens de Formularios
- [ ] EnviarCotizacionScreen (ya existe PublicarServicioScreen como referencia)
- [ ] MisCotizacionesScreen
- [ ] AgregarInsumoScreen
- [ ] OfrecerPackScreen

### Limpieza
- [ ] Eliminar HomeScreen.tsx (deprecated)
- [ ] Actualizar imports en todos los archivos

---

## 🎨 Guías de Estilo y Convenciones

### Colores Principales
```typescript
const COLORS = {
  primary: '#2D7CF6',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#d32f2f',
  gray: '#666',
  lightGray: '#f5f5f5',
};
```

### Espaciados Estándar
- Padding de containers: 16px
- Margin entre cards: 12px
- Padding interno de cards: 16px

### Componentes de react-native-paper a usar
- `Card`, `Text`, `Button`, `FAB`
- `Searchbar`, `Chip`, `SegmentedButtons`
- `TextInput`, `Badge`, `Avatar`
- `Menu`, `Divider`

---

## 🔄 Flujos de Usuario a Implementar

### Flujo Solicitante
1. Login → SolicitanteDashboard
2. Ver servicios propios con filtros
3. Click en servicio → DetalleServicio
4. Ver cotizaciones recibidas
5. Comparar cotizaciones → Comparador
6. Seleccionar cotización ganadora
7. Publicar nuevo servicio → PublicarServicio

### Flujo Proveedor Servicio
1. Login → ProveedorServicioDashboard
2. Buscar servicios disponibles
3. Click en servicio → DetalleServicio
4. Enviar cotización → EnviarCotizacion
5. Ver mis cotizaciones → MisCotizaciones (Tab)
6. Seguimiento de estados

### Flujo Proveedor Insumos
1. Login → ProveedorInsumosDashboard
2. Gestionar catálogo (CRUD)
3. Agregar insumo → AgregarInsumo
4. Ver servicios que necesitan insumos
5. Ofrecer pack → OfrecerPack

---

## 🐛 Consideraciones Importantes

1. **Navegación:** Usar `navigation.navigate()` y pasar parámetros con `route.params`
2. **Contextos:** Ya están implementados, usar hooks: `useAuth()`, `useServices()`, `useInsumos()`
3. **Tipado:** Importar tipos desde `../core/types`
4. **Constantes:** Usar constantes de `../core/constants/`
5. **Estados:** Manejar loading states y mensajes de error
6. **ScrollView:** Siempre usar con `paddingBottom` suficiente para el contenido detrás de FABs

---

## 📚 Referencias

- **Proyecto Web:** `C:\UCU\marketplace-web\src\Components\`
- **Documentación React Native:** https://reactnative.dev
- **React Native Paper:** https://callstack.github.io/react-native-paper/
- **React Navigation:** https://reactnavigation.org

---

## 🚀 Orden Sugerido de Implementación

1. ✅ **Primero:** Componentes reutilizables (ServiceCard, EmptyState, StatsCard)
2. ✅ **Segundo:** Actualizar navegación (RootNavigator con todas las screens)
3. ✅ **Tercero:** Dashboards (empezar por SolicitanteDashboard)
4. ✅ **Cuarto:** DetalleServicioScreen (crucial para flujos)
5. ✅ **Quinto:** Formularios (EnviarCotizacion, AgregarInsumo, OfrecerPack)
6. ✅ **Sexto:** Screens adicionales (Comparador, MisCotizaciones)
7. ✅ **Último:** Testing y refinamiento

---

## 💡 Tips Finales

- Copia estructura y lógica de la versión web pero adapta UI para mobile
- Usa componentes de React Native Paper para consistencia
- Mantén el mismo flujo de datos y estado
- Prueba en Expo Go constantemente
- Usa TypeScript para evitar errores
- Documenta funciones complejas

---

**¡Buena suerte con la implementación! 🚀**

