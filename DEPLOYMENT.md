# Firebase Deployment Guide

This guide will help you deploy your portfolio to Firebase Hosting.

## Prerequisites

1. **Firebase CLI** (already installed globally)
2. **Firebase Account** - Create one at [https://console.firebase.google.com](https://console.firebase.google.com)
3. **Node.js** (already installed)

## Step 1: Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project" or "Add project"
3. Enter your project name (e.g., "qasim-ameen-portfolio")
4. Enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Initialize Firebase in Your Project

1. **Login to Firebase:**
   ```bash
   firebase login
   ```

2. **Initialize Firebase in your project:**
   ```bash
   firebase init hosting
   ```
   
   **Configuration options:**
   - Select "Use an existing project" and choose your project
   - Public directory: `out`
   - Single-page app: `Yes`
   - Overwrite index.html: `No`

3. **Update .firebaserc:**
   Replace `your-firebase-project-id` in `.firebaserc` with your actual Firebase project ID.

## Step 3: Build and Deploy

1. **Build the project:**
   ```bash
   npm run export
   ```

2. **Deploy to Firebase:**
   ```bash
   firebase deploy
   ```

   Or use the npm script:
   ```bash
   npm run deploy
   ```

## Step 4: Custom Domain (Optional)

1. In Firebase Console, go to Hosting
2. Click "Add custom domain"
3. Follow the verification steps
4. Update DNS records as instructed

## Deployment Commands

- `npm run export` - Build the static site
- `npm run deploy` - Build and deploy to Firebase
- `npm run deploy:hosting` - Deploy only hosting (after build)
- `firebase deploy` - Deploy all Firebase services
- `firebase deploy --only hosting` - Deploy only hosting

## Troubleshooting

### Build Issues
- Make sure all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run lint`
- Verify Next.js config is correct

### Deployment Issues
- Ensure you're logged in: `firebase login`
- Check project ID in `.firebaserc`
- Verify `firebase.json` configuration

### Performance Optimization
- Images are optimized for static export
- Caching headers are configured in `firebase.json`
- Build output is optimized for production

## Environment Variables

If you need environment variables for production:
1. Set them in Firebase Console > Project Settings > General > Your apps
2. Or use Firebase Functions for server-side variables

## Monitoring

- Firebase Console provides hosting analytics
- Monitor performance and usage
- Set up alerts for downtime

Your portfolio will be available at: `https://your-project-id.web.app`
