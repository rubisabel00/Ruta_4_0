# 1. Imagen base ultraligera de Nginx en Alpine Linux
FROM nginx:alpine

# 2. Copiar todo el contenido del repositorio (HTML, CSS, JS, assets) 
# al directorio donde Nginx sirve los archivos estáticos
COPY . /usr/share/nginx/html

# 3. Exponer el puerto 80 dentro del contenedor
EXPOSE 80

# 4. Comando para mantener Nginx corriendo en primer plano
CMD ["nginx", "-g", "daemon off;"]