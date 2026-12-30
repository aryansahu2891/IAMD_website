# Deployment Guide

## Quick Deploy to Vercel (Recommended)

1. **Push to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect it's a Next.js project and deploy it

## Alternative: Manual Deployment

### Build the project locally:
```bash
npm run build
npm start
```

### Environment Variables (if needed):
Create a `.env.local` file for local development or configure in your hosting platform:
```
# Add any environment variables here
```

## Project Status
✅ Build successful
✅ All pages working
✅ Ready for deployment

## Notes
- The project uses Next.js 16 with React 19
- API routes are included for dynamic functionality
- Images are configured for Unsplash integration
- Tailwind CSS for styling