
# Image de base
FROM nginx:1.30-alpine

# Copier les fichiers du build
COPY dist/ /usr/share/nginx/html/
# Port du serveur web
EXPOSE 80
