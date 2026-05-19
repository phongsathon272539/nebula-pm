# API Integration Status

## ✅ Connected to Backend

### Authentication
- ✅ Login → `/api/auth` (JWT token-based)
- ✅ Token stored in localStorage
- ✅ Auto-restore session on page reload
- ✅ Admin/Member quick-login buttons work

### Tasks
- ✅ Task drag-drop → `/api/tasks` (saves status change)
- ✅ Toggle done/complete → `/api/tasks` (saves)
- ✅ Quick add task → `/api/tasks` POST
- ✅ Load all tasks on app init

### Projects
- ✅ Load projects on app init → `/api/projects`
- ✅ Display in dashboard/kanban/calendar

### Admin Panel
- ✅ Load members → `/api/admin/members`
- ✅ Change member role → `/api/admin/members` PUT
- ✅ Remove member → `/api/admin/members` DELETE
- ✅ Audit logging (local, ready for persistence)

### Features Still Using Local Data
- Activity feed (ACTIVITY array) — can be moved to API
- Notifications (NOTIFS array) — can be moved to API
- Audit logs (AUDIT array) — persisted locally but can sync to DB
- PEOPLE data (PEOPLE array) — could be merged with members

---

## 🔄 How It Works Now

### Flow:
```
User Action
   ↓
JavaScript Handler
   ↓
apiCall() or apiUpdateTask() etc.
   ↓
Fetch to /api/...
   ↓
Vercel Function (api/*.js)
   ↓
Supabase PostgreSQL
   ↓
Response back to Frontend
   ↓
Update UI + localStorage fallback
```

### Error Handling:
- Failed API calls log to console
- Toast messages show user-friendly errors
- App continues working with cached data

### Development:
- Open browser console (F12) to see `[API]` logs
- Check Network tab to see actual requests
- All API calls are logged with method and endpoint

---

## 🧪 Testing the Integration

### Before Deploying:

1. **Login Test**
   ```
   Email: admin@acme.studio
   Password: admin123
   ```
   → Should call `/api/auth` ✓

2. **Task Operations**
   - Click on a task → Check Network tab
   - Drag task to Done → Should POST to `/api/tasks` ✓
   - Create new task → Should POST to `/api/tasks` ✓

3. **Admin Panel**
   - Go to Admin tab
   - Change member role → Should PUT to `/api/admin/members` ✓
   - Remove member → Should DELETE from `/api/admin/members` ✓

4. **Persistence**
   - Refresh page after task change
   - Data should reload from API (if deployed)

---

## 📊 Data Flow Details

### Login Flow:
```
doLogin(email, password)
  → apiLogin()
    → POST /api/auth { email, password }
      → api/auth.js verifies credentials
        → Returns { token, user }
          → Store token in localStorage
            → Store user in state.auth
              → Call enterApp()
```

### Task Update Flow:
```
Drop task on new column
  → z.addEventListener('drop')
    → apiUpdateTask(id, { status: newStatus })
      → PUT /api/tasks?id=X { status: newStatus }
        → api/tasks.js updates DB
          → Returns updated task
            → Update local TASKS array
              → renderBoard()
```

---

## ⚠️ Important Notes

### Token Management:
- JWT tokens expire in 7 days (set in `api/utils/jwt.js`)
- Stored in `localStorage.getItem('nebula.token')`
- Sent in header: `Authorization: Bearer <token>`

### API URL:
- Auto-detects based on `window.location.origin`
- Local: `http://localhost:3000`
- Production: Your Vercel domain (auto-detected)

### CORS:
- Already enabled in all API functions
- Can fetch from any domain

### Fallback:
- If API fails, app continues with cached data
- Errors shown as toasts
- Check console for details

---

## 🚀 Next Steps

### To Deploy:
1. Push code to GitHub
2. Set up Supabase (run `supabase.sql`)
3. Deploy to Vercel (set env vars)
4. Test login and operations
5. Share URL with team!

### Optional Future Work:
- Move activity feed to API
- Move notifications to API
- Add real-time sync (Supabase subscriptions)
- Add offline support (service worker)
- Add data validation on frontend

---

## 📝 API Endpoints Summary

| Endpoint | Method | Body | Purpose |
|----------|--------|------|---------|
| `/api/auth` | POST | {email, password} | Login |
| `/api/projects` | GET | - | Get all projects |
| `/api/projects` | POST | {name, color, ...} | Create project |
| `/api/tasks` | GET | - | Get all tasks |
| `/api/tasks` | POST | {title, project_id, ...} | Create task |
| `/api/tasks?id=X` | PUT | {status, ...} | Update task |
| `/api/admin/members` | GET | - | Get members |
| `/api/admin/members` | POST | {email, role} | Invite member |
| `/api/admin/members?id=X` | PUT | {role} | Update role |
| `/api/admin/members?id=X` | DELETE | - | Remove member |

---

**Ready to deploy! 🚀**
