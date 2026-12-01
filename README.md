# Krakatoa Parrilla 🔥

Sitio web de pedidos para restaurante Krakatoa. Arquitectura moderna basada en **microfrontends** con React y TypeScript.

## 🏗️ Arquitectura

Este proyecto sigue principios de **microfrontend** con separación clara de responsabilidades:

- **Components**: UI reutilizable y presentacional
- **Features**: Micro-frontends independientes (Hero, Menu, Cart, Checkout, etc.)
- **Hooks**: Lógica de negocio encapsulada (`useCart`, `useMenu`, `useOrderForm`)
- **Utils**: Funciones puras y utilitarias
- **Types**: Tipos TypeScript compartidos
- **Data**: Fuente de datos del menú y pedidos

Ver [ARQUITECTURA.md](./ARQUITECTURA.md) para documentación completa.

## ✨ Características

- **Menú interactivo**: Navega por 17 categorías diferentes
- **Carrito de compras**: Agrega productos y gestiona cantidades
- **Sistema de pedidos**: 
  - Pedidos en mesa identificados automáticamente mediante QR
  - Pedidos a domicilio desde la URL normal
- **Integración con WhatsApp**: Los pedidos se envían directamente
- **Almacenamiento local**: Datos del menú en la repo, pedidos en localStorage
- **Responsive**: Funciona en desktop y móvil

## 📁 Estructura del Proyecto

```
src/
├── components/       # Componentes UI reutilizables
├── features/         # Micro-frontends (Hero, Menu, Cart, Checkout, etc.)
├── hooks/            # Custom hooks (useCart, useMenu, useOrderForm)
├── utils/            # Funciones utilitarias
├── types/            # Tipos TypeScript
├── data/             # Datos del menú y lógica de pedidos
├── App.tsx           # Orquestador principal
└── main.tsx          # Punto de entrada
```

## 🚀 Tecnologías

- **React 18** con TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilos
- **Lucide React** para iconos
- Sin base de datos (datos en la misma repo)

## 💻 Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Preview de producción
npm run preview

# Verificar tipos
npm run typecheck
```

## Gestión de Datos

### Menú
El menú se encuentra en `src/data/menuData.ts` y se puede editar directamente. Cada producto tiene:
- ID único
- Nombre y descripción
- Precio (en pesos colombianos)
- Categoría
- Etiqueta e ícono
- Tema de color

### Pedidos
Los pedidos se guardan en localStorage del navegador mediante `src/data/ordersData.ts`. 
El flujo es:
1. Cliente arma su pedido
2. Se guarda localmente
3. Se genera mensaje de WhatsApp con el detalle
4. Cliente envía el mensaje para confirmar

## Configuración

Para cambiar el número de WhatsApp del restaurante, editar el link en `App.tsx`:
```typescript
whatsappUrl: `https://wa.me/NUMERO?text=${encodeURIComponent(orderMessage)}`
```

## Mesas y QR

Los clientes pueden escanear QR en las mesas. El QR usa un token Base64, por
ejemplo, para la mesa 1:
```
https://krakatoa.rest/?m=a3Jha2F0b2E6bWVzYTox
```

Al escanearlo, la aplicación identifica y guarda la mesa durante dos horas y
media; enseguida elimina el token de la URL y deja visible solo
`https://krakatoa.rest/`. Si el cliente escanea otro QR, la nueva mesa reemplaza
la anterior y el periodo vuelve a comenzar.

El QR identifica la mesa de forma automática:

- Con un token de mesa válido, el pedido se registra para esa mesa y solo solicita nombre y nota.
- Sin una sesión de mesa activa, el flujo se trata como domicilio y solicita dirección y teléfono.

## Producción

El proyecto está listo para desplegar en:
- Vercel
- Netlify
- GitHub Pages
- Cualquier hosting de sitios estáticos

Simplemente ejecuta `npm run build` y sube el contenido de `dist/` a tu hosting.

### Dominio y SEO

El dominio canónico del restaurante es `https://krakatoa.rest`. Los metadatos de
SEO, las tarjetas para compartir y el esquema de restaurante están configurados
en `index.html`; el logo para compartir está en `public/krakatoa-logo.png`.

Después de desplegar, registra el dominio en Google Search Console y solicita
la indexación de `https://krakatoa.rest/`. Usa el PDF actualizado de QR para
las mesas; los enlaces codificados se generan con el parámetro `m`.
# krakatoa
