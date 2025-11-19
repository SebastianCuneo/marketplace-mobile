import React from 'react';
import { Text } from 'react-native';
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
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>📝</Text>,
          headerShown: true
        }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ 
          title: 'Mi Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>👤</Text>,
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
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏠</Text>,
          headerShown: true
        }}
      />
      <Tab.Screen
        name="CotizacionesTab"
        component={MisCotizacionesScreen}
        options={{ 
          title: 'Mis Cotizaciones',
          tabBarLabel: 'Cotizaciones',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>📄</Text>,
          headerShown: true
        }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ 
          title: 'Mi Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>👤</Text>,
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
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>📦</Text>,
          headerShown: true
        }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ 
          title: 'Mi Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>👤</Text>,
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
