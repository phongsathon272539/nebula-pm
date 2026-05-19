# Nebula — Project Management App

Full-stack project management application with Supabase backend and Vercel deployment.

## 🚀 Quick Start

### 1. Setup Supabase (5 min)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. In the SQL Editor, paste the contents of `supabase.sql`
4. Copy your **Project URL** and **Anon Key** from Settings → API

### 2. Setup Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add environment variables:
   - `SUPABASE_URL` → from Supabase
   - `SUPABASE_ANON_KEY` → from Supabase
   - `JWT_SECRET` → create a random string (e.g., `your-secret-key`)
4. Deploy!

### 3. Demo Login

Use these test accounts:
- **Admin**: `admin@acme.studio` / `admin123`
- **Member**: `june@acme.studio` / `member123`
- **Member**: `diego@acme.studio` / `member123`

## 📁 Project Structure

```
/
├── api/
│   ├── auth.js          # Login, token validation
│   ├── projects.js      # CRUD projects
│   ├── tasks.js         # CRUD tasks
│   ├── admin.js         # Admin endpoints
│   └── utils/
│       ├── db.js        # Supabase client
│       └── jwt.js       # Token handling
├── public/
│   └── index.html       # Nebula.html (deployed here)
├── supabase.sql         # Database schema
├── vercel.json          # Vercel config
└── package.json
```

## 🔧 Development

### Local Testing

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local`:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_key
   JWT_SECRET=your_secret
   ```

3. Run local dev server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`

## 📊 Database Schema

- **users** — authentication & roles
- **projects** — project metadata
- **tasks** — tasks with status, priority, assignee
- **members** — team members
- **audit_logs** — admin audit trail
- **activity** — activity feed
- **notifications** — user notifications

## 🔐 Features

- ✅ JWT authentication
- ✅ Role-based access (Admin/Member/Viewer)
- ✅ Project & task CRUD
- ✅ Drag-and-drop kanban (saves to DB)
- ✅ Admin panel with member management
- ✅ Audit logging
- ✅ Dark/light mode
- ✅ Real-time updates (via Supabase)

## 🌐 Deployment

### Vercel Auto-Deploy
- Push to GitHub → Vercel auto-deploys
- Custom domain support
- HTTPS by default

### Database Persistence
- All data stored in Supabase PostgreSQL
- 500MB free tier
- Upgrade as needed

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 💡 Tips

- Vercel functions timeout at 10s (adjust as needed)
- Supabase free tier has rate limits (plenty for small teams)
- JWT tokens expire in 7 days (refresh on login)
- Use Supabase dashboard to inspect/debug data

## 🆘 Troubleshooting

**"Unauthorized" on login**
- Check JWT_SECRET matches in Vercel env
- Verify Supabase URL/key in env

**"CORS" errors**
- CORS headers are set in all API functions
- Check browser console for exact error

**Data not saving**
- Check Supabase connection in `.env`
- Verify row-level security policies aren't blocking

## 📝 License

Open source. Do what you want!
