#!/bin/bash

echo "🔑 Generating RSA keys for authentication..."

# Create keys directory if it doesn't exist
mkdir -p auth-service/keys

# Generate private key
openssl genrsa -out auth-service/keys/private.key 2048

# Generate public key from private key
openssl rsa -in auth-service/keys/private.key -pubout -out auth-service/keys/public.key

echo "✅ RSA keys generated successfully!"
echo "📁 Private key: auth-service/keys/private.key"
echo "📁 Public key: auth-service/keys/public.key"

# Set proper permissions
chmod 600 auth-service/keys/private.key
chmod 644 auth-service/keys/public.key

echo "🔐 Keys are ready for use!" 