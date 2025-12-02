# 🚀 TugonQC - Supabase Setup Guide

## Prerequisites
- A Supabase account (sign up at https://supabase.com)
- Your project credentials ready

## Step 1: Get Your Supabase Credentials

1. Go to https://supabase.com and sign in
2. Create a new project or select an existing one
3. Go to **Project Settings** → **API**
4. Copy the following values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **Project ID** (the part before `.supabase.co`)
   - **Anon/Public Key** (anon public key)
   - **Service Role Key** (service_role secret key) ⚠️ **Keep this secret!**

## Step 2: Update Your Project Info File

Update `/utils/supabase/info.tsx` with your credentials:

```typescript
export const projectId = 'your-project-id-here';
export const publicAnonKey = 'your-anon-public-key-here';
```

## Step 3: Deploy the Edge Function

### Option A: Using Supabase CLI (Recommended)

1. Install Supabase CLI:
   ```bash
   npm install -g supabase
   ```

2. Login to Supabase:
   ```bash
   supabase login
   ```

3. Link your project:
   ```bash
   supabase link --project-ref your-project-id
   ```

4. Deploy the Edge Function:
   ```bash
   supabase functions deploy make-server-ce6490c5
   ```

5. Set environment secrets:
   ```bash
   supabase secrets set SUPABASE_URL=https://your-project-id.supabase.co
   supabase secrets set SUPABASE_ANON_KEY=your-anon-key
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   supabase secrets set SUPABASE_DB_URL=postgresql://postgres:[YOUR-PASSWORD]@db.your-project-id.supabase.co:5432/postgres
   ```

### Option B: Using Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to **Edge Functions**
3. Click **"New Function"**
4. Name it: `make-server-ce6490c5`
5. Copy the contents of `/supabase/functions/server/index.tsx` and `/supabase/functions/server/routes.tsx`
6. Deploy the function

## Step 4: Configure Environment Variables in Supabase

Go to **Edge Functions** → **Settings** → **Secrets** and add:

| Variable Name | Value | Notes |
|--------------|-------|-------|
| `SUPABASE_URL` | `https://your-project-id.supabase.co` | Your project URL |
| `SUPABASE_ANON_KEY` | `eyJhb...` | Your anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhb...` | ⚠️ Your service role key (KEEP SECRET!) |
| `SUPABASE_DB_URL` | `postgresql://postgres:[PASSWORD]@db.your-project-id.supabase.co:5432/postgres` | Get from Project Settings → Database |

## Step 5: Create the Database Table

The system uses Supabase's key-value store table. Run this SQL in your Supabase SQL Editor:

```sql
-- Create the key-value store table
CREATE TABLE IF NOT EXISTS kv_store_ce6490c5 (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster prefix searches
CREATE INDEX IF NOT EXISTS kv_store_key_prefix_idx ON kv_store_ce6490c5 (key text_pattern_ops);

-- Enable Row Level Security (RLS)
ALTER TABLE kv_store_ce6490c5 ENABLE ROW LEVEL SECURITY;

-- Create policy to allow service role full access
CREATE POLICY "Allow service role full access"
  ON kv_store_ce6490c5
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
```

## Step 6: Initialize the Database with Mock Data

1. After deploying, open your TugonQC app
2. The app will automatically initialize the database with mock data on first load
3. You should see in the console:
   ```
   Initializing database with mock data...
   Database initialized successfully
   ```

## Step 7: Verify Everything Works

Test these in your browser console:

```javascript
// Test health check
fetch('https://your-project-id.supabase.co/functions/v1/make-server-ce6490c5/health')
  .then(r => r.json())
  .then(console.log);

// Test getting categories
fetch('https://your-project-id.supabase.co/functions/v1/make-server-ce6490c5/categories', {
  headers: {
    'Authorization': 'Bearer your-anon-key'
  }
})
  .then(r => r.json())
  .then(console.log);
```

## Architecture Overview

```
┌─────────────────────┐
│   React Frontend    │
│    (TugonQC App)    │
└──────────┬──────────┘
           │
           │ HTTP Requests
           │ (Authorization: Bearer token)
           ▼
┌─────────────────────┐
│  Supabase Edge      │
│  Function (Hono)    │
│  /make-server-      │
│  ce6490c5/*         │
└──────────┬──────────┘
           │
           │ SQL Queries
           ▼
┌─────────────────────┐
│  PostgreSQL DB      │
│  kv_store_ce6490c5  │
│  (Key-Value Store)  │
└─────────────────────┘
```

## API Endpoints

All endpoints are prefixed with `/make-server-ce6490c5`:

### Health Check
- `GET /health` - Check if server is running

### Users
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users/by-email` - Get user by email
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Reports
- `GET /reports` - Get all reports
- `GET /reports/:id` - Get report by ID
- `GET /reports/user/:userId` - Get reports by user
- `POST /reports` - Create report
- `PUT /reports/:id` - Update report

### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

### Barangays
- `GET /barangays` - Get all barangays
- `POST /barangays` - Create barangay
- `PUT /barangays/:id` - Update barangay
- `DELETE /barangays/:id` - Delete barangay

### Notifications
- `GET /notifications/user/:userId` - Get user notifications
- `POST /notifications` - Create notification
- `PUT /notifications/:id/read` - Mark as read
- `PUT /notifications/user/:userId/read-all` - Mark all as read

### Assignments
- `GET /assignments` - Get all assignments
- `GET /assignments/report/:reportId` - Get assignment by report
- `POST /assignments` - Create assignment
- `PUT /assignments/:id` - Update assignment

### Initialization
- `GET /init/status` - Check if database is initialized
- `POST /init` - Initialize database with mock data

## Troubleshooting

### Error: "Failed to fetch"
- ✅ Check that Edge Function is deployed
- ✅ Verify SUPABASE_URL in `/utils/supabase/info.tsx`
- ✅ Check that environment variables are set in Supabase

### Error: "404 - Not Found"
- ✅ Verify Edge Function name is exactly `make-server-ce6490c5`
- ✅ Check that routes are properly mounted in `index.tsx`

### Error: "401 - Unauthorized"
- ✅ Verify `publicAnonKey` in `/utils/supabase/info.tsx`
- ✅ Check Authorization header is being sent

### Error: Database connection issues
- ✅ Verify `SUPABASE_SERVICE_ROLE_KEY` environment variable
- ✅ Check that kv_store table exists
- ✅ Verify RLS policies are correct

### CORS Errors
- ✅ Check that CORS middleware is enabled in Edge Function
- ✅ Verify `origin: "*"` in cors configuration

## Demo Accounts

After initialization, these accounts are available:

| Email | Password | Role |
|-------|----------|------|
| citizen@demo.com | demo123 | Citizen |
| staff@demo.com | demo123 | Staff |
| worker@demo.com | demo123 | Worker |
| admin@demo.com | demo123 | Admin |

## Next Steps

Once Supabase is set up:
1. ✅ Test login with demo accounts
2. ✅ Submit a test report as citizen
3. ✅ Validate it as staff
4. ✅ Assign to worker
5. ✅ Complete as worker
6. ✅ Resolve as staff

## Security Notes

⚠️ **IMPORTANT:**
- Never commit `SUPABASE_SERVICE_ROLE_KEY` to version control
- Keep service role key in Supabase secrets only
- Only use anon key in frontend code
- Service role key should only be used in Edge Functions

## Support

If you encounter issues:
1. Check the browser console for errors
2. Check Supabase Edge Function logs
3. Verify all environment variables are set
4. Test endpoints manually using the console commands above
