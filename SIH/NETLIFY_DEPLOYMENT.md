# Netlify Deployment Guide

This guide will help you deploy the EduGuide platform to Netlify.

## Prerequisites

- A Netlify account
- Git repository with your project code
- Node.js and npm installed locally

## Deployment Steps

### 1. Prepare Your Project

The project has already been configured for Netlify deployment with:
- Static export configuration in `next.config.ts`
- Client-side data management in `src/lib/client-data.ts`
- Netlify configuration in `netlify.toml`
- Updated package.json scripts

### 2. Connect to Netlify

#### Option A: Through Netlify Dashboard

1. Go to [Netlify](https://netlify.com) and sign in
2. Click "Add new site" → "Import an existing project"
3. Connect your Git repository (GitHub, GitLab, or Bitbucket)
4. Select your repository

#### Option B: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize your site
netlify init

# Deploy your site
netlify deploy --prod
```

### 3. Configure Build Settings

Netlify will automatically detect the Next.js project, but you can manually configure:

**Build Command:**
```bash
npm run build
```

**Publish Directory:**
```bash
.next
```

**Node Version:**
```bash
20
```

### 4. Environment Variables

Add the following environment variables in your Netlify site settings:

```bash
# Required for Next.js
NODE_ENV=production

# Optional: For any external services
NEXTAUTH_URL=https://your-site-name.netlify.app
NEXTAUTH_SECRET=your-secret-key-here
Z_AI_API_KEY=your-z-ai-api-key-here
```

### 5. Deploy

Click "Deploy site" or push changes to your repository to trigger automatic deployment.

## Important Notes

### Static Export Limitations

Since this project uses static export (`output: 'export'` in next.config.ts), some features are limited:

1. **Database**: No server-side database access. The app uses localStorage for client-side data storage.
2. **API Routes**: All API routes are converted to static files during build.
3. **Real-time Features**: Socket.io and real-time features won't work in static export.
4. **Image Optimization**: Images are not optimized (unoptimized: true in next.config.ts).

### Client-Side Data Management

The app uses `src/lib/client-data.ts` for:
- User profile management
- Aptitude test results
- Timeline events
- Saved colleges
- Course and college data (static)

### Data Persistence

- User data is stored in localStorage
- Data persists only in the user's browser
- Clearing browser data will reset all user information

## Custom Domain

To use a custom domain:

1. Go to your Netlify site settings
2. Navigate to "Domain management"
3. Add your custom domain
4. Update DNS settings as instructed by Netlify

## Troubleshooting

### Common Issues

1. **Build Fails**: 
   - Check that all dependencies are installed
   - Run `npm run build` locally to test
   - Check build logs in Netlify dashboard

2. **Routes Not Working**:
   - Ensure `trailingSlash: false` in next.config.ts
   - Check netlify.toml redirect rules

3. **Images Not Loading**:
   - Verify `unoptimized: true` in next.config.ts
   - Check image paths are correct

4. **Data Not Persisting**:
   - Ensure localStorage is available in user's browser
   - Check browser console for errors

### Build Command

If you need to debug locally:
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test locally
npm start
```

## Support

For deployment issues:
- Check Netlify documentation: https://docs.netlify.com/
- Review build logs in Netlify dashboard
- Ensure all environment variables are properly set

## Post-Deployment

After successful deployment:

1. Test all features in the deployed site
2. Verify all routes work correctly
3. Test data persistence across browser sessions
4. Monitor Netlify analytics for performance

Your EduGuide platform is now ready for students to use!