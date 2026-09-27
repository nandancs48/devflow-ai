# DevFlow AI - AWS & Production Deployment Guide

This guide provides end-to-end instructions for deploying **DevFlow AI** (Next.js 16 + Express + Socket.io + PostgreSQL + Gemini 2.5 Flash) on Amazon Web Services (AWS) and Docker.

---

## 🏗️ Architecture Overview

```
                          [ Internet / Users ]
                                  │
                                  ▼
                  [ Route 53 (DNS: devflow.yourdomain.com) ]
                                  │
                                  ▼
                   [ AWS Application Load Balancer (ALB) ]
                     ├── HTTPS :443 (SSL via ACM)
                     └── WebSocket Upgrade Support for Socket.io
                                  │
                ┌─────────────────┴─────────────────┐
                │                                   │
                ▼                                   ▼
      [ Frontend Container ]              [ Backend Container ]
         Next.js 16 (Port 3000)             Express + Socket.io (Port 5000)
                │                                   │
                └─────────────────┬─────────────────┘
                                  ▼
                      [ Managed AWS RDS PostgreSQL ]
                       (Multi-AZ, Automated Backups)
                                  │
                                  ▼
                        [ Gemini 2.5 Flash API ]
```

---

## Option 1: Quick Deployment on AWS EC2 with Docker Compose (Recommended for MVP)

### 1. Launch an EC2 Instance
1. Go to AWS EC2 Console -> **Launch Instance**.
2. **Name:** `devflow-ai-production`
3. **AMI:** Ubuntu Server 24.04 LTS (x86_64).
4. **Instance Type:** `t3.medium` (2 vCPU, 4 GiB RAM) recommended.
5. **Key Pair:** Create or select an existing SSH key pair.
6. **Security Group:**
   - Inbound Rules:
     - SSH (Port 22) from your IP
     - HTTP (Port 80) from `0.0.0.0/0`
     - HTTPS (Port 443) from `0.0.0.0/0`
     - Custom TCP (Port 3000) from `0.0.0.0/0` (Optional if testing frontend directly)
     - Custom TCP (Port 5000) from `0.0.0.0/0` (Optional if testing backend directly)

### 2. Connect to EC2 and Install Docker
```bash
ssh -i "your-key.pem" ubuntu@ec2-xx-xx-xx-xx.compute-1.amazonaws.com

# Update packages and install Docker
sudo apt update && sudo apt upgrade -y
sudo apt install -y docker.io docker-compose-v2 git nginx certbot python3-certbot-nginx

# Enable Docker without sudo
sudo usermod -aG docker $USER
newgrp docker
```

### 3. Clone Repository and Configure Environment
```bash
git clone https://github.com/your-org/devflow-ai.git
cd devflow-ai

# Create production environment variables
cat << 'EOF' > .env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=replace_with_super_secure_password_123!
POSTGRES_DB=devflow
JWT_SECRET=production_super_secret_jwt_token_2026_xyz
GEMINI_API_KEY=your_gemini_api_key_here
GITHUB_TOKEN=your_github_token_here
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_SOCKET_URL=https://api.yourdomain.com
EOF
```

### 4. Build and Run Multi-Container Stack
```bash
docker compose up --build -d

# Verify running containers
docker compose ps

# View backend logs and database push status
docker compose logs -f backend
```

---

## Option 2: Enterprise Production with AWS ECS, ECR, & RDS

### 1. AWS RDS PostgreSQL Database
1. Open AWS RDS -> **Create database** -> **PostgreSQL 16**.
2. **DB Instance class:** `db.t4g.medium` (Burstable) or `db.m6g.large`.
3. **Storage:** 20 GiB gp3 (Enable autoscaling up to 100 GiB).
4. **Security Group:** Allow inbound TCP port 5432 only from the ECS/EC2 Security Group.
5. Copy the Endpoint: `devflow-db.xxxxxx.us-east-1.rds.amazonaws.com`.

### 2. Container Registry (Amazon ECR)
```bash
# Login to AWS ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com

# Build & Push Backend
docker build -t devflow-backend ./backend
docker tag devflow-backend:latest <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/devflow-backend:latest
docker push <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/devflow-backend:latest

# Build & Push Frontend
docker build -t devflow-frontend ./frontend
docker tag devflow-frontend:latest <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/devflow-frontend:latest
docker push <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/devflow-frontend:latest
```

### 3. AWS ECS Fargate Task Definition
Configure environment variables in AWS Secrets Manager:
- `DATABASE_URL`: `postgresql://postgres:password@devflow-db.xxxxxx.rds.amazonaws.com:5432/devflow?schema=public`
- `JWT_SECRET`: High-entropy 64-char string
- `GEMINI_API_KEY`: Gemini API credential

---

## 🔒 Nginx Reverse Proxy with Free SSL (Let's Encrypt)

If deploying on EC2 with your domain:

```nginx
# /etc/nginx/sites-available/devflow
server {
    server_name devflow.yourdomain.com;

    # Frontend Next.js app
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Backend Express API
    location /api/ {
        proxy_pass http://127.0.0.1:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Socket.io WebSocket Connections
    location /socket.io/ {
        proxy_pass http://127.0.0.1:5000/socket.io/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

Enable site and acquire SSL certificate:
```bash
sudo ln -s /etc/nginx/sites-available/devflow /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
sudo certbot --nginx -d devflow.yourdomain.com
```

---

## 🚀 Pre-flight Production Checklist

- [x] All 13 Next.js routes built with 0 errors (`npm run build`).
- [x] Prisma database relations configured with `onDelete: Cascade`.
- [x] Real-time Socket.io channels and typing indicators tested.
- [x] Gemini 2.5 Flash AI task generation and error analyzer tested.
- [x] PostgreSQL connection pool sized appropriately (`connection_limit=20`).
- [x] JWT expiration and automatic frontend re-auth redirect verified.
