# 🚀 Neo V6 EA Godmode Final

This is the final working build, deployed with **Next.js 13 + Vercel**.

## ✅ Features
- Next.js 13.5.6
- React 18
- Ready for Vercel auto-deploy
- CI/CD with GitHub Actions
- ESLint + Prettier integration
- Environment variable support (dev, staging, production)

## ▶ Run Locally
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🌍 Deployment
Push to `main` branch → auto deploys to neo-v6-ea-godmode-final-rki7 on Vercel.  
Push to `dev` branch → auto deploys to neo-v6-ea-godmode-final-rki7 on Vercel.

### 🔧 Environments
- **Development:** `.env.local`  
- **Staging:** `.env.staging.local`  
- **Production:** Environment variables set in Vercel Dashboard  

### Example Variables
```bash
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_ENV=development
```

For staging:
```bash
NEXT_PUBLIC_API_URL=https://staging.api.example.com
NEXT_PUBLIC_APP_ENV=staging
```

For production, configure these securely in Vercel’s **Environment Variables** settings 
