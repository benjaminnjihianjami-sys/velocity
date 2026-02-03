#!/usr/bin/env node

/**
 * Velocity - Quick Start Script
 * Run this after npm install completes
 */

console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   🚗  VELOCITY - Car Dealer Platform                         ║
║   Built with Next.js 15 + Payload CMS 3.0                    ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝

📋 CHECKLIST BEFORE STARTING:

┌─────────────────────────────────────────────────────────────┐
│ 1. MongoDB Setup (REQUIRED)                                 │
└─────────────────────────────────────────────────────────────┘

   Option A: MongoDB Atlas (Recommended - Free)
   ➜ Visit: https://www.mongodb.com/cloud/atlas/register
   ➜ Create a free M0 cluster
   ➜ Create database user & password
   ➜ Whitelist IP: 0.0.0.0/0 (for development)
   ➜ Get connection string

   Option B: Local MongoDB
   ➜ Install: https://www.mongodb.com/try/download/community
   ➜ Start: mongod --dbpath /path/to/data
   ➜ Connection: mongodb://localhost:27017/velocity

┌─────────────────────────────────────────────────────────────┐
│ 2. Configure Environment (.env.local)                       │
└─────────────────────────────────────────────────────────────┘

   Open .env.local and update:

   DATABASE_URI=mongodb+srv://username:password@cluster.mongodb.net/velocity
   PAYLOAD_SECRET=your_32_character_minimum_secret_key_here
   NEXT_PUBLIC_SERVER_URL=http://localhost:3000

   ⚠️  Generate secure secret:
   On Mac/Linux:  openssl rand -base64 32
   On Windows:    node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

┌─────────────────────────────────────────────────────────────┐
│ 3. Start Development Server                                 │
└─────────────────────────────────────────────────────────────┘

   npm run dev

   Then visit:
   → Frontend: http://localhost:3000
   → Admin:    http://localhost:3000/admin

┌─────────────────────────────────────────────────────────────┐
│ 4. Create First Admin User                                  │
└─────────────────────────────────────────────────────────────┘

   1. Navigate to http://localhost:3000/admin
   2. Fill in email & password
   3. Click "Create First User"
   4. You're in! 🎉

┌─────────────────────────────────────────────────────────────┐
│ 5. Add Your First Vehicle                                   │
└─────────────────────────────────────────────────────────────┘

   Test with these real VINs:

   Honda Accord:  1HGBH41JXMN109186
   Toyota Camry:  4T1BF1FK5CU000000
   Ford F-150:    1FTFW1ET5DFC00000

   Steps:
   1. Admin Panel → Vehicles → Create New
   2. Paste VIN → Watch fields auto-fill! ✨
   3. Add price, mileage
   4. Upload 5-10 photos
   5. Save
   6. Visit /inventory to see it live

═══════════════════════════════════════════════════════════════

📚 DOCUMENTATION:

   README.md           - Project overview
   SETUP.md            - Detailed setup guide
   IMPLEMENTATION.md   - Complete feature list

🆘 TROUBLESHOOTING:

   Issue: "Cannot connect to MongoDB"
   Fix:   Check DATABASE_URI in .env.local
          Verify IP is whitelisted in Atlas
          Test connection string manually

   Issue: "PAYLOAD_SECRET is required"
   Fix:   Generate a secret (see step 2)
          Must be at least 32 characters

   Issue: "Port 3000 already in use"
   Fix:   npm run dev -- -p 3001
          Or kill process using port 3000

═══════════════════════════════════════════════════════════════

🎯 KEY FEATURES:

   ✓ VIN Auto-Population (NHTSA API)
   ✓ Image Optimization (WebP, 3 sizes)
   ✓ Server-Side Filtering
   ✓ SEO Optimized
   ✓ Mobile Responsive
   ✓ Type-Safe (TypeScript)
   ✓ Admin Panel with Roles

═══════════════════════════════════════════════════════════════

🚀 READY TO START?

   Run: npm run dev

═══════════════════════════════════════════════════════════════
`)
