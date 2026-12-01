# Imágenes del menú

Cada producto tiene una carpeta propia. El nombre de la carpeta coincide con
el `id` del producto en `src/data/menuData.ts`, por lo que es su referencia
estable aunque cambie el nombre que ve el cliente.

## Convención de carga

1. Sube la imagen a la carpeta exacta del producto.
2. Nómbrala `image.webp` (también puede ser `image.jpg` o `image.png`).
3. Añade la ruta al producto correspondiente en `src/data/menuData.ts`.

Por ejemplo, para la Hamburguesa Krakatoa:

```ts
{
  id: 'hamburguesa-krakatoa',
  // ...otros datos del producto
  image: '/images/menu/hamburguesas/hamburguesa-krakatoa/image.webp',
}
```

Mientras un producto no tenga la propiedad `image`, la aplicación no mostrará
un espacio de imagen vacío.

## Ejemplos de rutas

```text
public/images/menu/hamburguesas/hamburguesa-sencilla/
public/images/menu/papas/salchipapa/
public/images/menu/bebidas-calientes/americano/
public/images/menu/cervezas/corona/
```
