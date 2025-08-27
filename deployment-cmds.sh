#!/bin/bash

echo "Deploying SRE application..."
cd ./k8s
# Step 1: Create namespace
kubectl apply -f namespace.yaml

# Step 2: Apply configs and secrets
kubectl apply -f database/configmap-db.yaml
kubectl apply -f secret-keys.yaml

# Step 3: Deploy database
kubectl apply -f database/postgres.yaml

# Wait for database to be ready
kubectl wait --for=condition=ready pod -l app=postgres -n sre --timeout=300s

# Step 4: Deploy services
kubectl apply -f auth-service/service.yaml
kubectl apply -f auth-service/deployment.yaml

kubectl apply -f api-service/service.yaml
kubectl apply -f api-service/deployment.yaml

kubectl apply -f image-service/service.yaml
kubectl apply -f image-service/deployment.yaml

# Wait for services to be ready
kubectl wait --for=condition=ready pod -l app=auth-service -n sre --timeout=300s
kubectl wait --for=condition=ready pod -l app=api-service -n sre --timeout=300s
kubectl wait --for=condition=ready pod -l app=image-service -n sre --timeout=300s

# Step 5: Deploy ingress
kubectl apply -f ingress.yaml

echo "Deployment complete!"

