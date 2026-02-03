# Velocity Setup Guide

## Quick Start

### 1. First Time Setup

```bash
# Install dependencies
npm install

# Update .env.local with your MongoDB connection
# Minimum required:
DATABASE_URI=mongodb+srv://username:password@cluster.mongodb.net/velocity
PAYLOAD_SECRET=your-32-character-minimum-secret-key-here
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

### 2. Start Development Server

```bash
npm run dev
```

Visit:
- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

### 3. Create Your First Admin User

1. Navigate to http://localhost:3000/admin
2. Fill in email and password
3. Click "Create First User"

### 4. Add Your First Vehicle

1. Log into admin panel
2. Click "Vehicles" → "Create New"
3. Enter a VIN (try: `1HGBH41JXMN109186` for testing)
4. Watch fields auto-populate!
5. Add price, mileage, and upload photos
6. Click "Save"

## Testing VIN Decoder

Try these real VINs for testing:

- **Honda Accord**: `1HGBH41JXMN109186`
- **Toyota Camry**: `4T1BF1FK5CU000000`
- **Ford F-150**: `1FTFW1ET5DFC00000`

## Common Issues

### MongoDB Connection Error

```
Error: Could not connect to MongoDB
```

**Solution**: 
- Verify your `DATABASE_URI` in `.env.local`
- Ensure IP address is whitelisted in MongoDB Atlas
- Check database user permissions

### PAYLOAD_SECRET Error

```
Error: Payload secret is required
```

**Solution**: 
- Generate a secure secret: `openssl rand -base64 32`
- Add to `.env.local`: `PAYLOAD_SECRET=your_generated_secret`

### Port Already in Use

```
Error: Port 3000 is already in use
```

**Solution**:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

## Project Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload

# Production
npm run build            # Build for production
npm start                # Start production server

# Utilities
npm run lint             # Run ESLint
npm run generate:types   # Generate TypeScript types from Payload
```

## MongoDB Atlas Setup (Free Tier)

1. **Create Account**: https://www.mongodb.com/cloud/atlas/register
2. **Create Cluster**:
   - Choose M0 Free tier
   - Select region closest to you
   - Click "Create"
3. **Database Access**:
   - Create database user
   - Set username/password
   - Remember these for connection string
4. **Network Access**:
   - Add IP Address
   - For dev: use `0.0.0.0/0` (allow all)
   - For prod: whitelist specific IPs
5. **Connect**:
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Add to `.env.local`

## Directory Structure

```
velocity/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (frontend)/        # Public pages
│   │   └── (payload)/         # Admin panel
│   ├── collections/           # Payload CMS schemas
│   │   ├── Users.ts          # User authentication
│   │   ├── Media.ts          # Image uploads
│   │   └── Vehicles.ts       # Vehicle inventory
│   ├── hooks/
│   │   └── vinDecoder.ts     # VIN auto-population
│   ├── components/           # React components
│   └── lib/                  # Utilities
├── payload.config.ts         # Payload configuration
├── next.config.ts           # Next.js configuration
└── .env.local              # Environment variables (DO NOT COMMIT)
```

## Customization

### Update Dealership Info

Edit [src/components/Footer.tsx](src/components/Footer.tsx):
- Address
- Phone number
- Email
- Hours

### Change Color Scheme

Edit [src/app/globals.css](src/app/globals.css):
- Modify CSS variables in `:root`
- Update Tailwind classes in components

### Add New Fields to Vehicles

Edit [src/collections/Vehicles.ts](src/collections/Vehicles.ts):
```typescript
{
  name: 'exteriorColor',
  type: 'text',
  label: 'Exterior Color',
}
```

### Modify VIN Decoder

Edit [src/hooks/vinDecoder.ts](src/hooks/vinDecoder.ts) to:
- Map additional NHTSA fields
- Add custom validation
- Integrate other APIs

## Deployment to Vercel

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy on Vercel**:
   - Visit https://vercel.com
   - Import your GitHub repo
   - Add environment variables:
     - `DATABASE_URI`
     - `PAYLOAD_SECRET`
     - `NEXT_PUBLIC_SERVER_URL` (use your Vercel URL)
   - Click "Deploy"

3. **MongoDB Atlas Production**:
   - Update Network Access to whitelist Vercel IPs
   - Or use `0.0.0.0/0` (less secure)

## Next Steps

1. ✅ Complete initial setup
2. ✅ Create admin user
3. ✅ Add test vehicles with real VINs
4. 📝 Customize dealership branding
5. 📸 Add logo and dealer photos
6. 🗺️ Integrate Google Maps on contact page
7. 📧 Set up email notifications for inquiries
8. 🚀 Deploy to production

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Payload CMS Docs**: https://payloadcms.com/docs
- **NHTSA API**: https://vpic.nhtsa.dot.gov/api/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Shadcn UI**: https://ui.shadcn.com

---

Need help? Check the main [README.md](README.md) or consult the documentation links above.
