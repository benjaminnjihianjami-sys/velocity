# Velocity - Headless Car Dealer Platform

A high-performance, SEO-optimized car dealership website built with Next.js 15 and Payload CMS 3.0.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **CMS**: Payload CMS 3.0
- **Database**: MongoDB Atlas
- **Styling**: Tailwind CSS + Shadcn/UI
- **Language**: TypeScript (Strict Mode)
- **Image Processing**: Sharp
- **External API**: NHTSA vPIC API (VIN Decoding)

## 🎯 Features

- **Code-First CMS**: Payload CMS integrated directly into Next.js
- **VIN Auto-Population**: Automatically fetch vehicle details from NHTSA API
- **Mobile-Friendly Admin**: Dead simple dealer dashboard
- **Blazing Fast Frontend**: Optimized for performance and SEO
- **Advanced Filtering**: Filter vehicles by make, model, price, year, body type
- **Image Optimization**: Auto-convert to WebP with multiple sizes
- **SEO Optimized**: Dynamic metadata and Open Graph images

## 📦 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

Required environment variables:

- `DATABASE_URI`: MongoDB connection string
- `PAYLOAD_SECRET`: Secret key (min 32 characters)
- `NEXT_PUBLIC_SERVER_URL`: Your app URL (http://localhost:3000 for dev)

### 3. Set Up MongoDB Atlas

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to `.env.local`

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at:
- Frontend: http://localhost:3000
- Admin Panel: http://localhost:3000/admin

### 5. Create Admin User

On first run, navigate to http://localhost:3000/admin and create your admin account.

## 📁 Project Structure

```
velocity/
├── src/
│   ├── app/
│   │   ├── (frontend)/          # Customer-facing pages
│   │   │   ├── page.tsx         # Homepage
│   │   │   ├── inventory/       # Inventory listing & detail
│   │   │   └── contact/         # Contact page
│   │   ├── (payload)/           # Admin panel routes
│   │   ├── layout.tsx           # Root layout
│   │   └── globals.css          # Global styles
│   ├── collections/
│   │   ├── Users.ts             # User collection (admin/editor roles)
│   │   ├── Media.ts             # Media collection (images)
│   │   └── Vehicles.ts          # Vehicle collection
│   ├── hooks/
│   │   └── vinDecoder.ts        # VIN decoding hook (NHTSA API)
│   ├── components/
│   │   ├── ui/                  # Shadcn UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── VehicleCard.tsx
│   │   ├── VehicleGallery.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── SpecTable.tsx
│   │   └── ContactForm.tsx
│   └── lib/
│       ├── utils.ts             # Utility functions
│       └── payload.ts           # Payload client
├── payload.config.ts            # Payload CMS configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind configuration
└── package.json
```

## 🎨 Admin Panel Usage

### Adding a New Vehicle

1. Navigate to http://localhost:3000/admin
2. Go to "Vehicles" collection
3. Click "Create New"
4. Enter the 17-character VIN
5. Watch as make, model, year, and body type auto-populate!
6. Add price, mileage, and upload photos
7. Save

### User Roles

- **Admin**: Full access (developers)
- **Editor**: Manage vehicles and media (dealers/sales team)

## 🔧 Key Files to Customize

- **Collections**: `src/collections/*.ts` - Modify data schemas
- **VIN Decoder**: `src/hooks/vinDecoder.ts` - Customize VIN decoding logic
- **Styling**: `src/app/globals.css` - Adjust color scheme
- **Footer**: `src/components/Footer.tsx` - Update dealership info

## 📝 API Routes

Payload CMS automatically creates REST and GraphQL APIs:

- REST: `http://localhost:3000/api/*`
- GraphQL: `http://localhost:3000/api/graphql`

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```
DATABASE_URI=your_mongodb_atlas_connection_string
PAYLOAD_SECRET=your_secret_key_min_32_chars
NEXT_PUBLIC_SERVER_URL=https://your-domain.com
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com)
- [NHTSA vPIC API Documentation](https://vpic.nhtsa.dot.gov/api/)

## 🤝 Support

For issues or questions:
1. Check the documentation links above
2. Review the code comments
3. Consult Payload CMS community

## 📄 License

ISC

---

Built with ❤️ using Next.js 15 + Payload CMS 3.0
