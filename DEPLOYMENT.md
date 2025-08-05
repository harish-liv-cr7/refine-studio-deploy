# Deployment Guide - Refine Studio Website

This guide covers deploying the Refine Studio website to various platforms.

## 🚀 Quick Deploy Options

### Vercel (Recommended)
1. **Connect Repository**
   - Push code to GitHub/GitLab/Bitbucket
   - Connect repository to Vercel
   - Vercel will auto-detect Next.js settings

2. **Environment Variables** (if needed)
   - Add any environment variables in Vercel dashboard
   - Currently no environment variables required

3. **Deploy**
   - Vercel will automatically build and deploy
   - Custom domain can be added in settings

### Netlify
1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `out`
   - Node version: 18+

2. **Deploy**
   - Connect repository to Netlify
   - Configure build settings
   - Deploy automatically

### Traditional Hosting
1. **Build Locally**
   ```bash
   npm run build
   npm start
   ```

2. **Upload Files**
   - Upload `.next` folder
   - Upload `public` folder
   - Upload `package.json`
   - Upload `next.config.mjs`

## 🔧 Build Configuration

### Next.js Configuration
The project uses Next.js 15 with the following optimizations:
- Image optimization enabled
- Static generation where possible
- Automatic code splitting

### Build Commands
```bash
# Install dependencies
npm install --legacy-peer-deps

# Build for production
npm run build

# Start production server
npm start

# Development server
npm run dev
```

## 📱 Performance Optimization

### Images
- All images are optimized using Next.js Image component
- Images are served in WebP format when supported
- Lazy loading implemented for gallery images

### Fonts
- Google Fonts loaded with `next/font/google`
- Fonts are optimized and cached
- Font display set to `swap` for better performance

### CSS
- Tailwind CSS purged in production
- Only used styles are included in final bundle
- CSS is minified and optimized

## 🔒 Security Considerations

### Environment Variables
- No sensitive data in client-side code
- API keys should be stored in environment variables
- Use `.env.local` for local development

### Content Security Policy
- Consider adding CSP headers in production
- External images are from trusted sources (Pexels, Pixabay)
- Social media links are to official accounts

## 📊 Analytics & Monitoring

### Recommended Tools
- **Google Analytics**: Track visitor behavior
- **Vercel Analytics**: Built-in analytics with Vercel
- **Sentry**: Error monitoring and performance tracking

### Setup Instructions
1. Add analytics scripts to `app/layout.tsx`
2. Configure environment variables for analytics
3. Test tracking in development mode

## 🌐 Domain & SSL

### Custom Domain Setup
1. **Vercel**: Add custom domain in dashboard
2. **Netlify**: Configure in site settings
3. **Traditional**: Point DNS to hosting provider

### SSL Certificate
- **Vercel/Netlify**: Automatic SSL
- **Traditional**: Install SSL certificate from provider

## 📱 Mobile Optimization

### Responsive Design
- Mobile-first approach implemented
- Touch-friendly navigation
- Optimized images for mobile devices

### Performance
- Fast loading on mobile networks
- Optimized bundle size
- Efficient caching strategies

## 🔄 Continuous Deployment

### GitHub Actions (Optional)
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci --legacy-peer-deps
      - run: npm run build
      - run: npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **Build Failures**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules .next
   npm install --legacy-peer-deps
   npm run build
   ```

2. **Image Loading Issues**
   - Check image URLs are accessible
   - Verify Next.js Image configuration
   - Ensure proper image formats

3. **Font Loading Issues**
   - Check Google Fonts are loading
   - Verify font configuration in layout.tsx
   - Test with different browsers

### Performance Issues
1. **Slow Loading**
   - Optimize image sizes
   - Enable compression
   - Use CDN for static assets

2. **Large Bundle Size**
   - Check for unused dependencies
   - Optimize imports
   - Use dynamic imports where appropriate

## 📞 Support

For deployment issues:
1. Check platform-specific documentation
2. Review build logs for errors
3. Test locally before deploying
4. Contact hosting provider support

---

**Refine Studio Contact Info:**
- Phone: (432) 385-9381
- Email: refinestudio40@gmail.com
- Address: 412 W 10th St, Odessa, TX 79761 