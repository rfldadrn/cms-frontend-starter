# CMS Frontend - Multi-Tenant Company Profile

Frontend untuk CMS Engine yang sudah dibuat.

## 🚀 Quick Start

### 1. Setup Project

```bash
# Create Next.js project
npx create-next-app@latest cms-frontend
cd cms-frontend

# Install Supabase
npm install @supabase/supabase-js
```

### 2. Copy Files

Copy semua file dari folder `cms-frontend-starter` ke project Next.js Anda:

```
cms-frontend/
├── src/
│   ├── app/
│   │   └── [companyCode]/
│   │       └── page.tsx          # ← Copy ini
│   ├── lib/
│   │   └── supabase.ts           # ← Copy ini
│   └── types/
│       └── database.ts           # ← Copy ini
└── .env.local                    # ← Buat file ini
```

### 3. Setup Environment Variables

Rename `.env.local.example` ke `.env.local` dan isi:

```env
NEXT_PUBLIC_SUPABASE_URL=https://quwziwvgrlezvxhulidf.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
```

Cara dapat anon key:
1. Buka Supabase Dashboard
2. Settings → API
3. Copy "anon public" key

### 4. Run Development Server

```bash
npm run dev
```

### 5. Test

Buka browser:
- http://localhost:3000/toko-jahit-abc
- http://localhost:3000/toko-komputer-xyz

## 📁 Struktur File

```
src/
├── app/
│   └── [companyCode]/
│       └── page.tsx              # Public company profile page
├── lib/
│   └── supabase.ts               # Supabase client
└── types/
    └── database.ts               # TypeScript types
```

## 🎨 Features

✅ Dynamic routing berdasarkan company_code  
✅ Server-side rendering dengan App Router  
✅ Display company info, offerings, contact  
✅ Responsive design dengan Tailwind CSS  
✅ TypeScript support  

## 🔗 API Endpoints

Base URL: https://quwziwvgrlezvxhulidf.supabase.co/rest/v1/

- `GET /companies` - List companies
- `GET /company_profiles` - List profiles
- `GET /offerings` - List offerings

## 📚 Next Steps

1. ✅ Setup basic frontend (DONE)
2. ⏳ Add admin dashboard
3. ⏳ Add authentication
4. ⏳ Add CRUD forms
5. ⏳ Deploy to Vercel

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Backend**: Supabase
- **Language**: TypeScript
- **Deployment**: Vercel (recommended)

## 📖 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
