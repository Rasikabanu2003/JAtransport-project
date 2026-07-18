# Complete Deployment Guide - Car Booking Platform

## Overview
This guide covers pushing your code to Git and deploying the backend services to Azure. Your frontend is already on Vercel and database on Supabase.

## Prerequisites
- Git installed
- Azure account with active subscription
- GitHub account (for Azure App Service deployment)
- .NET 10.0 SDK installed locally

---

## Part 1: Git Setup & Push to GitHub

### 1. Initialize Git Repository
```bash
cd c:\Rasika\car-booking-platform
git init
```

### 2. Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository (e.g., `car-booking-platform`)
3. Don't initialize with README, .gitignore, or license (you already have them)
4. Copy the repository URL

### 3. Add Remote and Push
```bash
git add .
git commit -m "Initial commit - Car Booking Platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/car-booking-platform.git
git push -u origin main
```

---

## Part 2: Azure Deployment Setup

### Option A: Azure App Service (Recommended for .NET)

#### Step 1: Create Azure Resources
1. Log in to [Azure Portal](https://portal.azure.com)
2. Create a **Resource Group** (e.g., `car-booking-rg`)
3. Create **Azure App Service Plans**:
   - `booking-service-plan` (Basic or Standard tier)
   - `fleet-service-plan` (Basic or Standard tier)

#### Step 2: Create Web Apps
1. Create **Booking Service Web App**:
   - Name: `booking-service-unique-name`
   - Runtime stack: .NET 10 (LTS)
   - Operating System: Linux
   - Region: Choose closest to your users
   - App Service Plan: `booking-service-plan`

2. Create **Fleet Service Web App**:
   - Name: `fleet-service-unique-name`
   - Runtime stack: .NET 10 (LTS)
   - Operating System: Linux
   - Region: Same as booking service
   - App Service Plan: `fleet-service-plan`

#### Step 3: Configure Deployment Center
For each web app:

1. Go to the web app in Azure Portal
2. Navigate to **Deployment Center**
3. Select **GitHub** as source
4. Connect your GitHub account
5. Select:
   - Organization: Your GitHub username
   - Repository: `car-booking-platform`
   - Branch: `main`
6. For **Build Provider**, select **GitHub Actions**
7. Azure will create a workflow file in your repository

#### Step 4: Configure Environment Variables
For each web app, add the Supabase connection string:

1. Go to **Configuration** → **Environment Variables**
2. Add new application setting:
   - Name: `ConnectionStrings__DefaultConnection`
   - Value: `Host=db.ilqfflfsviyvuezqdjli.supabase.co;Port=5432;Database=postgres;Username=postgres;Password=Rasikabanu@2003;`
3. Click **Save**

#### Step 5: Configure CORS (Optional)
If your frontend needs to call the APIs directly:

1. Go to **Settings** → **CORS**
2. Add your Vercel frontend URL (e.g., `https://your-frontend.vercel.app`)
3. Click **Save**

#### Step 6: Trigger Deployment
The deployment will trigger automatically when Azure creates the workflow. For manual triggers:

1. Go to **Deployment Center**
2. Click **Sync** or push a new commit to GitHub

---

### Option B: Azure Container Apps (Alternative)

#### Step 1: Create Container App Environment
```bash
# Install Azure CLI if not already installed
# Login to Azure
az login

# Create resource group
az group create --name car-booking-rg --location eastus

# Create container app environment
az containerapp env create \
  --name car-booking-env \
  --resource-group car-booking-rg \
  --location eastus
```

#### Step 2: Build and Push Container Images
```bash
# Build Booking Service image
cd backend/BookingService
docker build -t booking-service:latest .

# Build Fleet Service image
cd ../FleetService
docker build -t fleet-service:latest .

# Tag images for Azure Container Registry
az acr create --resource-group car-booking-rg --name carbookingacr --sku Basic
az acr login --name carbookingacr
docker tag booking-service:latest carbookingacr.azurecr.io/booking-service:latest
docker tag fleet-service:latest carbookingacr.azurecr.io/fleet-service:latest

# Push images
docker push carbookingacr.azurecr.io/booking-service:latest
docker push carbookingacr.azurecr.io/fleet-service:latest
```

#### Step 3: Deploy Container Apps
```bash
# Deploy Booking Service
az containerapp create \
  --name booking-service \
  --resource-group car-booking-rg \
  --environment car-booking-env \
  --image carbookingacr.azurecr.io/booking-service:latest \
  --target-port 8080 \
  --ingress external \
  --env-vars ConnectionStrings__DefaultConnection="Host=db.ilqfflfsviyvuezqdjli.supabase.co;Port=5432;Database=postgres;Username=postgres;Password=Rasikabanu@2003;"

# Deploy Fleet Service
az containerapp create \
  --name fleet-service \
  --resource-group car-booking-rg \
  --environment car-booking-env \
  --image carbookingacr.azurecr.io/fleet-service:latest \
  --target-port 8080 \
  --ingress external \
  --env-vars ConnectionStrings__DefaultConnection="Host=db.ilqfflfsviyvuezqdjli.supabase.co;Port=5432;Database=postgres;Username=postgres;Password=Rasikabanu@2003;"
```

---

## Part 3: Update Frontend Configuration

After deploying the backend services, update your frontend to use the new Azure URLs:

### 1. Update API Endpoints
In your frontend code, replace localhost URLs with Azure URLs:
- Booking Service: `https://booking-service-unique-name.azurewebsites.net`
- Fleet Service: `https://fleet-service-unique-name.azurewebsites.net`

### 2. Redeploy Frontend
```bash
cd frontend
git add .
git commit -m "Update API endpoints to Azure"
git push
```
Vercel will automatically redeploy.

---

## Part 4: CI/CD Setup

### GitHub Actions for Azure Backend Deployment

The workflow file `.github/workflows/azure-backend-deploy.yml` is already created. Follow these steps to configure it:

#### Step 1: Update Workflow Configuration
Edit `.github/workflows/azure-backend-deploy.yml` and update these variables:
```yaml
env:
  AZURE_WEBAPP_NAME_BOOKING: your-booking-service-name
  AZURE_WEBAPP_NAME_FLEET: your-fleet-service-name
```

#### Step 2: Get Azure Publish Profiles
1. Go to Azure Portal → Your Web App
2. Navigate to **Deployment Center**
3. Click **Get Publish Profile**
4. Download the `.PublishSettings` file
5. Open it and copy the entire content
6. Repeat for both Booking and Fleet services

#### Step 3: Add GitHub Secrets
1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add these secrets:
   - Name: `AZURE_WEBAPP_PUBLISH_PROFILE_BOOKING`
   - Value: Paste the Booking Service publish profile content
5. Add second secret:
   - Name: `AZURE_WEBAPP_PUBLISH_PROFILE_FLEET`
   - Value: Paste the Fleet Service publish profile content

#### Step 4: Configure Environment Variables in Azure
1. Go to Azure Portal → Your Web App
2. Navigate to **Configuration** → **Environment Variables**
3. Add:
   - Name: `ConnectionStrings__DefaultConnection`
   - Value: `Host=db.ilqfflfsviyvuezqdjli.supabase.co;Port=5432;Database=postgres;Username=postgres;Password=Rasikabanu@2003;`
4. Click **Save**

#### Step 5: Trigger Deployment
The workflow will automatically trigger on push to `main` branch when changes are made to the `backend/` directory. To manually trigger:
1. Go to GitHub repository → **Actions** tab
2. Select **Deploy Backend to Azure** workflow
3. Click **Run workflow**

### Vercel Deployment for Frontend

The `frontend/vercel.json` file is already created. Follow these steps:

#### Step 1: Update Vercel Configuration
Edit `frontend/vercel.json` and update the API URLs:
```json
{
  "env": {
    "NEXT_PUBLIC_BOOKING_API_URL": "https://your-booking-service.azurewebsites.net",
    "NEXT_PUBLIC_FLEET_API_URL": "https://your-fleet-service.azurewebsites.net"
  }
}
```

#### Step 2: Connect Vercel to GitHub (if not already done)
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New Project**
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Next.js
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Click **Deploy**

#### Step 3: Configure Environment Variables in Vercel
1. Go to Vercel project → **Settings** → **Environment Variables**
2. Add:
   - Key: `NEXT_PUBLIC_BOOKING_API_URL`
   - Value: `https://your-booking-service.azurewebsites.net`
   - Environments: Production, Preview, Development
3. Add:
   - Key: `NEXT_PUBLIC_FLEET_API_URL`
   - Value: `https://your-fleet-service.azurewebsites.net`
   - Environments: Production, Preview, Development

#### Step 4: Automatic Deployment
Vercel will automatically deploy:
- On every push to `main` branch (Production)
- On every pull request (Preview deployment)

## Part 5: Verify Deployment

### 1. Test Backend Services
```bash
# Test Booking Service
curl https://booking-service-unique-name.azurewebsites.net/api/bookings

# Test Fleet Service
curl https://fleet-service-unique-name.azurewebsites.net/api/fleet
```

### 2. Check Azure Logs
1. Go to Azure Portal
2. Navigate to your web app
3. Click **Log Stream** to view real-time logs

### 3. Monitor Health
- Use **Application Insights** for monitoring (optional but recommended)
- Set up alerts for failures or high response times

---

## Security Best Practices

### 1. Use Key Vault for Secrets
Instead of hardcoding connection strings:
1. Create Azure Key Vault
2. Store connection string as a secret
3. Configure App Service to read from Key Vault

### 2. Enable Managed Identity
1. Enable System Assigned Managed Identity on App Service
2. Grant access to Key Vault
3. Remove hardcoded credentials

### 3. Restrict CORS
Instead of `AllowAll`, configure specific origins:
```csharp
options.AddPolicy("AllowFrontend", policy =>
{
    policy.WithOrigins("https://your-frontend.vercel.app")
          .AllowAnyHeader()
          .AllowAnyMethod();
});
```

### 4. Enable HTTPS Only
1. Go to **Settings** → **Configuration**
2. Set **HTTPS Only** to **On**

---

## Troubleshooting

### Issue: Deployment fails
- Check GitHub Actions logs in your repository
- Verify .NET version matches Azure runtime
- Ensure connection string is properly configured

### Issue: Database connection errors
- Verify Supabase connection string format
- Check Supabase allows connections from Azure IPs
- Ensure database migrations ran successfully

### Issue: CORS errors
- Verify frontend URL is added to CORS configuration
- Check that HTTPS is enabled on both services

---

## Cost Optimization

1. **Use Dev/Test pricing tiers** for development
2. **Enable auto-scaling** to scale down when not in use
3. **Use Azure App Service Plan** to share resources between services
4. **Monitor usage** in Azure Cost Management

---

## Next Steps

1. Set up CI/CD pipeline with GitHub Actions
2. Configure automated testing
3. Set up monitoring and alerting
4. Implement database backups
5. Configure custom domain names
