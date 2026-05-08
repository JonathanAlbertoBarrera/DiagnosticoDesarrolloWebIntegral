# Diagnostico - Plantas vs Zombies

## Nombre del proyecto
Diagnostico - Plantas vs Zombies

## Descripción
Aplicación web para registrar, consultar, actualizar y eliminar plantas inspiradas en Plants vs Zombies. El proyecto está dividido en un backend en Node.js con Express y MongoDB, y un frontend en React con Vite.

## Tecnologías utilizadas
- React
- Vite
- Axios
- React Router DOM
- React Hook Form
- Yup
- Material UI
- Bootstrap
- Node.js
- Express
- MongoDB
- Mongoose
- Multer
- Docker
- Docker Compose

## Funcionalidades
- Registro de plantas con imagen.
- Listado de plantas almacenadas en MongoDB.
- Visualización del detalle de cada planta.
- Actualización de registros existentes.
- Eliminación de plantas.
- Manejo de imágenes en memoria y entrega desde el backend.

## Instrucciones para ejecutar el proyecto

### Con Docker
1. Verifica que tengas instalado Docker y Docker Compose.
2. En la raíz del proyecto ejecuta:
   ```bash
   docker compose up --build
   ```
3. Abre el frontend en `http://localhost:5173`.
4. El backend quedará disponible en `http://localhost:3000`.
5. MongoDB quedará disponible en `mongodb://localhost:27017`.

### Sin Docker
1. Instala dependencias en backend y frontend.
2. Ejecuta el backend con `npm start` dentro de `backend/`.
3. Ejecuta el frontend con `npm run dev` dentro de `frontend/`.

## Evidencias o capturas de pantalla

### Pantalla Principal
![Pantalla Inicial](img/1_PantallaInicial.png)
Menú principal con opciones para "Ver Plantas" y "Registrar Planta".

### Formulario de Registro
![Formulario de Registro](img/2_FormularioRegistrar.png)
Formulario para registrar una nueva planta con imagen, nombre, tipo, costo, descripción y otras características.

### Listado de Plantas
![Listado de Plantas](img/3_Consulta.png)
Vista general de todas las plantas registradas con grid de imágenes y panel de detalle al seleccionar una planta.

### Actualización de Plantas
![Formulario de Actualización](img/4_Modificar.png)
Formulario para editar los datos de una planta existente, mostrando validación en tiempo real.

### Confirmación de Eliminación
![Modal de Confirmación](img/5_Eliminar.png)
Modal de confirmación que aparece antes de eliminar una planta de la base de datos.

### Resultado de Eliminación
![Resultado de Eliminación](img/6_Eliminar2.png)
Confirmación exitosa de eliminación de una planta.

## Uso de IA
Sí, se usó IA extensivamente en el proyecto:
- **Generación de código**: Dockerfiles, docker-compose.yml, configuración de entornos (.env).
- **Implementación de funcionalidades**: Estructura de rutas, controladores, modelos y componentes.
- **Documentación**: README.md y configuración inicial.

**Rol del desarrollador**: Planeación de requisitos, validación de código, pruebas, correcciones y decisiones arquitectónicas. El desarrollador revisó y corrigió todos los aspectos que no consideraba la mejor opción.