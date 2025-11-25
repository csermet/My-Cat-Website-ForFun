# Nico Cat Gallery

A beautiful photo gallery for cat photos, built with FastAPI and React.

## Project Structure

```
nico/
├── backend/          # FastAPI backend
│   ├── main.py      # API endpoints
│   ├── Dockerfile   # Backend container image
│   └── static/cats/ # Cat photos directory
├── frontend/         # React frontend
│   ├── src/         # React source code
│   └── Dockerfile   # Frontend container image
├── k8s/             # Kubernetes manifests
│   ├── namespace.yaml
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   └── ingress.yaml
└── .gitlab-ci.yml   # CI/CD pipeline

## Features

- 🐱 Beautiful cat photo gallery
- ✨ Featured "Cat of the Day"
- 🎨 Responsive design with animations
- 🔍 Lightbox for viewing photos
- 🚀 Kubernetes-ready with automatic deployments

## CI/CD Pipeline

The GitLab CI pipeline:
1. **Build Stage**: Builds Docker images using Kaniko
2. **Push Stage**: Pushes images directly to Harbor registry (no artifacts)

## Kubernetes Deployment

See [k8s/README.md](k8s/README.md) for deployment instructions.

### Quick Deploy

```bash
# Create namespace and secrets
kubectl create namespace nico
kubectl create secret tls wildcard-tls -n nico --cert=tls.crt --key=tls.key

# Deploy application
kubectl apply -f k8s/

# Check status
kubectl get pods -n nico
```

## Development

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Adding Photos

Place your cat photos in `backend/static/cats/` directory. Supported formats:
- JPG/JPEG
- PNG
- GIF
- WEBP

## Environment

- **Production URL**: https://nico.railguncnr.com
- **Harbor Registry**: harbor.railguncnr.com/nico
- **Namespace**: nico

## Tech Stack

- **Backend**: FastAPI, Python 3.11
- **Frontend**: React, TypeScript, Vite
- **CI/CD**: GitLab CI, Kaniko
- **Container Registry**: Harbor
- **Orchestration**: Kubernetes
- **Ingress**: NGINX Ingress Controller
