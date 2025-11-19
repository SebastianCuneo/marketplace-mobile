# 📱 Marketplace Mobile - Aplicación Mobile Independiente

**Proyecto:** Marketplace de Servicios con Insumos  
**Plataforma:** React Native + Expo  
**Estado:** ✅ Proyecto Independiente (separado del monorepo)

---

## 📋 Descripción

Aplicación móvil donde:
- **Solicitantes** publican servicios que necesitan
- **Proveedores de Servicio** envían cotizaciones
- **Proveedores de Insumos** ofrecen materiales necesarios

---

## 🏗️ Arquitectura

Este proyecto fue extraído del monorepo original. La lógica de negocio que antes estaba en `@marketplace/shared` ahora está embebida en `src/core/`.

```
marketplace-mobile/
├── src/
│   ├── core/                 # Lógica de negocio (antes @marketplace/shared)
│   │   ├── contexts/         # AuthContext, ServicesContext, InsumosContext
│   │   ├── types/            # Interfaces TypeScript
│   │   ├── constants/        # Roles, Estados, Categorías
│   │   └── data/             # Usuarios hardcodeados, Mock data
│   │
│   ├── screens/              # Pantallas mobile
│   │   ├── LoginScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── PublicarServicioScreen.tsx
│   │   └── PerfilScreen.tsx
│   │
│   └── navigation/
│       └── RootNavigator.tsx # React Navigation
│
├── assets/
├── App.tsx                   # Entry point
├── app.json                  # Expo config
├── metro.config.js           # Metro bundler config
├── package.json
├── tsconfig.json
└── README.md
```

---

## 💻 Tecnologías

- **Framework:** React Native 0.81.5
- **Expo SDK:** ~54.0.23
- **UI Library:** React Native Paper 5.14.5
- **Navigation:** React Navigation 7.1.20
- **State Management:** Context API + useReducer
- **Icons:** React Native Vector Icons
- **Storage:** AsyncStorage
- **TypeScript:** 5.9.2

---

## 🚀 Instalación y Ejecución

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Ejecutar en Desarrollo

```bash
npm start
```

Se abrirá **Expo DevTools** en tu navegador.

### 3. Probar en Dispositivo

#### Opción A: Expo Go (Recomendado)

1. Instala **Expo Go** en tu teléfono:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Escanea el QR code:
   - **iOS:** Usa la app Cámara nativa
   - **Android:** Usa la app Expo Go

#### Opción B: Emuladores

```bash
# Android
npm run android

# iOS (solo macOS)
npm run ios
```

---

## 🔑 Credenciales de Prueba

### Solicitante
```
Email: solicitante@marketplace.com
Password: solicitante123
```

### Proveedor de Servicio
```
Email: proveedor@marketplace.com
Password: proveedor123
```

### Proveedor de Insumos
```
Email: insumos@marketplace.com
Password: insumos123
```

---

## 📁 Estructura de `src/core/`

La carpeta `src/core/` contiene toda la lógica de negocio:

```
src/core/
├── contexts/
│   ├── AuthContext.tsx       # Autenticación
│   ├── ServicesContext.tsx   # Gestión de servicios
│   ├── InsumosContext.tsx    # Gestión de insumos
│   ├── AppProvider.tsx       # Wrapper de contexts
│   └── index.ts              # Exports
├── types/
│   ├── index.ts              # Tipos legacy
│   └── models.ts             # Modelos del TP
├── constants/
│   ├── roles.ts              # ROLES
│   ├── serviceStates.ts      # Estados del servicio
│   └── categories.ts         # Categorías y unidades
└── data/
    ├── hardcodedUsers.ts     # 6 usuarios de prueba
    ├── mockData.ts           # Datos legacy
    └── mockServices.ts       # Servicios de ejemplo
```

---

## 🎯 Funcionalidades Implementadas

### ✅ Pantallas
- **LoginScreen:** Autenticación con credenciales
- **HomeScreen:** Dashboard dinámico según rol
- **PublicarServicioScreen:** Formulario para publicar servicios (Solicitante)
- **PerfilScreen:** Información del usuario + logout

### ✅ Por Rol

#### Solicitante
- Publicar servicios
- Ver mis servicios
- Ver perfil

#### Proveedor de Servicio
- Ver servicios disponibles
- Ver perfil

#### Proveedor de Insumos
- Ver catálogo de insumos
- Ver perfil

---

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm start

# Android emulator
npm run android

# iOS simulator (macOS)
npm run ios

# Web (testing)
npm run web
```

---

## 🔄 Importaciones

Todos los imports que antes eran de rutas como:
```typescript
import { useAuth } from '../shared/contexts/AuthContext';
```

Ahora son:
```typescript
import { useAuth } from '../core/contexts/AuthContext';
// O usando el index.ts:
import { useAuth } from '../core';
```

---

## ⚠️ Importante: Sincronización Manual

Este es un proyecto **independiente**. Si hay un proyecto web separado, los cambios en `src/core/` **NO se sincronizarán automáticamente**. 

### Proceso de Sincronización:

Cuando hagas cambios en la lógica de negocio (`src/core/`):

1. **Identifica el archivo modificado** (ej: `ServicesContext.tsx`)
2. **Copia el archivo** al proyecto correspondiente:
   ```bash
   # Si cambias en mobile:
   cp marketplace-mobile/src/core/contexts/ServicesContext.tsx marketplace-web/src/core/contexts/

   # Si cambias en web:
   cp marketplace-web/src/core/contexts/ServicesContext.tsx marketplace-mobile/src/core/contexts/
   ```
3. **Verifica que funcione** en ambos proyectos
4. **Commit en ambos repos**

### Archivos que suelen requerir sincronización:

- ✅ `src/core/contexts/*.tsx` - Contexts (Auth, Services, Insumos)
- ✅ `src/core/types/*.ts` - Interfaces TypeScript
- ✅ `src/core/constants/*.ts` - Constantes
- ✅ `src/core/data/*.ts` - Datos mock

### Archivos que NO requieren sincronización:

- ❌ `src/screens/*.tsx` - UI específica de mobile
- ❌ `src/navigation/*.tsx` - Navegación mobile
- ❌ `App.tsx`, `app.json`, `metro.config.js` - Config de Expo

---

## 🐛 Troubleshooting

### Error: Cannot find module '../core'
```bash
# Limpiar caché y reinstalar
rm -rf node_modules
npm install
npm start -- --clear
```

### Metro Bundler Error
```bash
# Limpiar caché de Metro
npm start -- --clear

# O eliminar .expo
rm -rf .expo
```

### Expo Go no conecta
1. Verifica que estés en la misma red WiFi
2. Usa modo Tunnel:
   ```bash
   npm start
   # Presiona 't' en la terminal
   ```

### Error de TypeScript
```bash
# Verificar que todos los imports apunten a ../core
# No deben quedar referencias a ../shared
```

---

## 📦 Estructura de Metro Config

El archivo `metro.config.js` está configurado para trabajar de forma independiente (sin workspaces):

```javascript
const { getDefaultConfig } = require('expo/metro-config');

module.exports = getDefaultConfig(__dirname);
```

---

## 🎨 UI Components

Este proyecto usa **React Native Paper** para los componentes UI:

```typescript
import { Button, TextInput, Card } from 'react-native-paper';
```

Para iconos:
```typescript
import { MaterialCommunityIcons } from '@expo/vector-icons';
```

---

## 📚 Documentación Original

Para ver la documentación completa del monorepo original:
- Ver `CONTEXTO_COMPLETO_GEMINI.md` en el monorepo original
- Ver `INSTRUCCIONES_PROYECTO_MOBILE.md` en el monorepo original

---

## ✅ Checklist de Migración Completada

- ✅ Código de `packages/mobile/` copiado
- ✅ Lógica de `packages/shared/` movida a `src/core/`
- ✅ Imports refactorizados de `../shared` a `../core`
- ✅ `package.json` actualizado (nombre cambiado)
- ✅ `App.tsx` actualizado
- ✅ Archivos de monorepo eliminados

---

## 🔮 Próximos Pasos

Para completar el MVP móvil:

1. **Implementar pantallas faltantes:**
   - DetalleServicioScreen
   - ComparadorScreen
   - EnviarCotizacionScreen
   - MisCotizacionesScreen
   - CatalogoScreen

2. **Mejorar navegación:**
   - Bottom Tabs dinámicos por rol
   - Navegación Stack completa

3. **Persistencia:**
   - Implementar AsyncStorage para sesión
   - Guardar servicios localmente

4. **UX:**
   - Pull to refresh
   - Loading states
   - Error boundaries
   - Animaciones

---

## 🎓 Autores

Trabajo Práctico 2025 - Marketplace de Servicios con Insumos

---

## 📄 Licencia

MIT

