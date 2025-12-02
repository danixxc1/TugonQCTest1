# 🚀 TugonQC - QUICKSTART GUIDE

## Get TugonQC Running in 10 Minutes!

---

## ⚡ STEP 1: Setup Supabase (5 minutes)

### 1.1 Create Supabase Project
1. Go to https://supabase.com
2. Sign up / Login
3. Click "New Project"
4. Fill in:
   - Name: `TugonQC`
   - Database Password: (save this!)
   - Region: `Southeast Asia (Singapore)`
5. Wait 2 minutes for project to initialize

### 1.2 Get Your Credentials
1. Go to **Project Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **Project ID**: The `xxxxx` part before `.supabase.co`
   - **anon public key**: Long string starting with `eyJ...`
   - **service_role secret**: Long string starting with `eyJ...` (⚠️ KEEP SECRET!)

### 1.3 Create Database Table
1. Go to **SQL Editor** in Supabase
2. Click **"New Query"**
3. Paste this SQL:

```sql
-- Create the key-value store table
CREATE TABLE IF NOT EXISTS kv_store_ce6490c5 (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster searches
CREATE INDEX IF NOT EXISTS kv_store_key_prefix_idx 
ON kv_store_ce6490c5 (key text_pattern_ops);

-- Enable Row Level Security
ALTER TABLE kv_store_ce6490c5 ENABLE ROW LEVEL SECURITY;

-- Allow service role full access
CREATE POLICY "Allow service role full access"
  ON kv_store_ce6490c5
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
```

4. Click **"Run"**
5. You should see "Success. No rows returned"

---

## ⚡ STEP 2: Update Your App (2 minutes)

### 2.1 Update info.tsx
Open `/utils/supabase/info.tsx` and replace with your credentials:

```typescript
export const projectId = 'YOUR_PROJECT_ID_HERE';  // e.g., 'abcdefghijk'
export const publicAnonKey = 'YOUR_ANON_PUBLIC_KEY_HERE';  // Starts with eyJ...
```

**Example:**
```typescript
export const projectId = 'xyzvlmnopqrs';
export const publicAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

---

## ⚡ STEP 3: Deploy Edge Function (3 minutes)

### Option A: Using Supabase CLI (Recommended)

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link your project
supabase link --project-ref YOUR_PROJECT_ID

# Deploy the Edge Function
supabase functions deploy make-server-ce6490c5

# Set environment secrets
supabase secrets set SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
supabase secrets set SUPABASE_ANON_KEY=YOUR_ANON_KEY
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
supabase secrets set SUPABASE_DB_URL=YOUR_DB_CONNECTION_STRING
```

### Option B: Manual Deployment

1. Go to Supabase Dashboard → **Edge Functions**
2. Click **"Create a new function"**
3. Name: `make-server-ce6490c5`
4. Copy contents from `/supabase/functions/server/index.tsx`
5. Paste into the editor
6. Click **"Deploy"**
7. Go to **Settings** → **Secrets**
8. Add these secrets:
   - `SUPABASE_URL`: `https://YOUR_PROJECT_ID.supabase.co`
   - `SUPABASE_ANON_KEY`: Your anon key
   - `SUPABASE_SERVICE_ROLE_KEY`: Your service role key
   - `SUPABASE_DB_URL`: Get from Project Settings → Database → Connection String

---

## ⚡ STEP 4: Test Your Setup (1 minute)

### 4.1 Test Health Check
Open browser console (F12) and run:

```javascript
fetch('https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-ce6490c5/health')
  .then(r => r.json())
  .then(console.log);
```

You should see:
```json
{
  "status": "healthy",
  "timestamp": "2024-..."
}
```

### 4.2 Initialize Database
Run this in browser console:

```javascript
fetch('https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-ce6490c5/init', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_ANON_KEY'
  }
})
  .then(r => r.json())
  .then(console.log);
```

You should see:
```json
{
  "success": true,
  "message": "Database initialized successfully"
}
```

---

## ⚡ STEP 5: Create Admin Account (1 minute)

### Method 1: Quick Edit (EASIEST)

1. Open `/pages/RegisterPage.tsx`
2. Find the form fields (around line 100-150)
3. Add this after the phone field:

```tsx
<div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Role (Temporary for Admin Creation)
  </label>
  <select
    value={formData.role || 'citizen'}
    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0038A8]"
  >
    <option value="citizen">Citizen</option>
    <option value="admin">Admin</option>
  </select>
</div>
```

4. Go to your app's register page
5. Fill in the form
6. Select "Admin" from the role dropdown
7. Click "Create Account"
8. **Remove the code you just added** (important for security)

### Method 2: SQL Update

1. Register normally as a citizen first
2. Go to Supabase SQL Editor
3. Run:

```sql
-- Find your user (look for your email)
SELECT key, value->>'email', value->>'role' 
FROM kv_store_ce6490c5 
WHERE key LIKE 'user:%'
ORDER BY value->>'createdAt' DESC;

-- Copy your user ID from the 'key' column (after 'user:')
-- Then update your role:
UPDATE kv_store_ce6490c5
SET value = jsonb_set(value, '{role}', '"admin"')
WHERE key = 'user:YOUR_USER_ID_HERE';
```

---

## ✅ STEP 6: Test Everything! (3 minutes)

### 6.1 Login as Admin
1. Go to your TugonQC app
2. Login with your admin credentials
3. You should see the Admin dashboard

### 6.2 Create Staff Account
1. Click "User Management"
2. Click "Add Staff"
3. Fill in:
   - Name: `Test Staff`
   - Email: `staff@test.com`
   - Password: `test123`
   - Department: `Public Works Department`
4. Click "Create Account"

### 6.3 Create Worker Account
1. Stay in "User Management"
2. Switch to "Field Workers" tab
3. Click "Add Worker"
4. Fill in:
   - Name: `Test Worker`
   - Email: `worker@test.com`
   - Password: `test123`
   - Department: `Field Operations`
5. Click "Create Account"

### 6.4 Test Citizen Flow
1. Logout
2. Click "Register"
3. Create a citizen account
4. Login as citizen
5. Click "Report Issue"
6. Fill in the form and submit
7. Check dashboard - you should see your report!

### 6.5 Test Staff Flow
1. Logout
2. Login as staff (`staff@test.com` / `test123`)
3. Go to "All Reports"
4. Click on the citizen's report
5. Click "Validate Report"
6. Go to "Assign Worker"
7. Select the report and assign to the worker
8. Success! The workflow is working!

---

## 🎉 YOU'RE DONE!

Your TugonQC system is now fully operational!

---

## 🆘 TROUBLESHOOTING

### "Failed to fetch" Error
- ✅ Check that Edge Function is deployed
- ✅ Verify `projectId` in `/utils/supabase/info.tsx`
- ✅ Check that environment secrets are set

### "Unauthorized" Error
- ✅ Verify `publicAnonKey` in `/utils/supabase/info.tsx`
- ✅ Check that RLS policy exists on kv_store table

### "User not found" After Login
- ✅ Make sure database is initialized (run init endpoint)
- ✅ Check that user was created successfully in Supabase

### Can't Create Staff/Worker Accounts
- ✅ Make sure you're logged in as admin
- ✅ Check browser console for error messages
- ✅ Verify service role key is set in Supabase secrets

### Reports Not Showing
- ✅ Refresh the page
- ✅ Check browser console for errors
- ✅ Verify report was created (check Supabase kv_store table)

---

## 📚 NEED MORE HELP?

Check these files:
- `/SUPABASE_SETUP_GUIDE.md` - Detailed Supabase setup
- `/FINAL_STATUS.md` - Complete system overview
- `/UPDATE_SUMMARY.md` - What's been updated
- `/COMPLETION_GUIDE.md` - Finishing touches

---

## 🚀 NEXT STEPS

Now that your system is running:

1. **Customize Categories**
   - Go to Admin → Manage Categories
   - Add/edit categories specific to Quezon City

2. **Add Barangays**
   - Go to Admin → Manage Barangays
   - Add all 142 barangays of Quezon City

3. **Invite Users**
   - Create staff accounts for your team
   - Create worker accounts for field personnel
   - Share registration link with citizens

4. **Monitor Analytics**
   - Check Staff → Analytics
   - View Admin → Dashboard
   - Track system performance

5. **Customize Design**
   - Update colors in `/styles/globals.css` if needed
   - Add your logo to header
   - Customize branding

---

## 🎯 SYSTEM OVERVIEW

**What You Have:**
- ✅ Citizen can report issues with photos
- ✅ Staff can validate and assign reports
- ✅ Workers can complete assigned tasks
- ✅ Admin can manage users and categories
- ✅ Real-time notifications
- ✅ Full analytics dashboard
- ✅ Responsive mobile design
- ✅ Complete audit trail

**Technologies:**
- React + TypeScript
- Tailwind CSS v4
- Supabase (PostgreSQL + Edge Functions)
- Hono (web server)
- Recharts (analytics)
- Sonner (notifications)

---

**Congratulations! TugonQC is ready to improve Quezon City! 🎉**
