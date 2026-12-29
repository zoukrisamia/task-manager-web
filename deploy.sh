#!/bin/bash

IMAGE="zoukrisamia/task-manager:0.8"

echo "Téléchargement de l'image..."
docker pull $IMAGE

echo "Suppression de l'ancien container..."
docker rm -f task-manager 2>/dev/null || true

echo "Démarrage de la nouvelle version..."
docker run -d -p 8080:80 --name task-manager $IMAGE

echo "Déploiement terminé !"