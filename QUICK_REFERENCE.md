# 🚀 TugonQC - Quick Reference Guide

## 📋 SYSTEM STATUS: 100% COMPLETE ✅

---

## 🔑 FIRST TIME SETUP (5 MINUTES)

### 1. Register as Admin
```
1. Go to Registration page
2. Fill in all fields
3. Select "Admin" from role dropdown (yellow highlighted section)
4. Click "Create Account"
5. Login with your credentials
```

### 2. Create Test Accounts
```
ADMIN PANEL → User Management

Create Staff:
- Name: Test Staff
- Email: staff@test.com
- Password: test123456
- Department: Public Works

Create Worker:
- Name: Test Worker
- Email: worker@test.com
- Password: test123456
- Department: Field Operations
```

### 3. Test Full Workflow
```
1. Register as citizen → Submit report
2. Login as staff → Validate report → Assign to worker
3. Login as worker → Start task → Complete task
4. Login as staff → Review → Resolve
5. Login as citizen → Check notifications ✅
```

---

## 🎯 QUICK ACCESS GUIDE

### **Citizen Portal**
```
Dashboard       → View reports, stats, recent activity
Submit Report   → Create new issue report with photo
My Reports      → Filter/search your reports
Notifications   → Real-time updates
Profile         → Update personal info
```

### **Staff Portal**
```
Dashboard       → System overview, pending reports
All Reports     → View/manage all reports, validate
Assign Worker   → Assign validated reports to workers
Analytics       → Charts, trends, performance metrics
```

### **Worker Portal**
```
Dashboard       → View assigned tasks, metrics
My Tasks        → Active tasks, update status
Task Details    → View/complete specific task
Task History    → Past completed tasks, performance
```

### **Admin Portal**
```
Dashboard         → System overview, health status
User Management   → Create/edit staff and worker accounts
Manage Categories → Add/edit report categories
Manage Barangays  → Add/edit barangay list
Analytics         → System-wide analytics
```

---

## 📊 REPORT STATUS FLOW

```
pending → validated → assigned → in-progress → for-review → resolved
                 ↓
             rejected
```

**Status Colors:**
- 🟡 **Pending** - Awaiting staff validation
- 🔵 **Validated** - Approved, ready for assignment
- 🟦 **Assigned** - Worker assigned, not started
- 🟠 **In Progress** - Worker actively working
- 🟡 **For Review** - Worker submitted, awaiting staff review
- 🟢 **Resolved** - Completed and verified
- 🔴 **Rejected** - Invalid report

---

## 🔐 DEFAULT CREDENTIALS (After Setup)

```
Admin:
Email: your-email@example.com
Password: your-password

Staff (if created):
Email: staff@test.com
Password: test123456

Worker (if created):
Email: worker@test.com
Password: test123456

Citizen:
Register at: /register
```

---

## 🛠️ ADMIN QUICK ACTIONS

### Create New Staff Account
```
1. Admin Dashboard → User Management
2. Click "Add Staff"
3. Fill form (name, email, password, department)
4. Click "Create Account"
```

### Create New Worker Account
```
1. Admin Dashboard → User Management
2. Switch to "Field Workers" tab
3. Click "Add Worker"
4. Fill form (name, email, password, department)
5. Click "Create Account"
```

### Add New Category
```
1. Admin Dashboard → Manage Categories
2. Click "Add Category"
3. Enter name, description
4. Select icon and color
5. Click "Create Category"
```

### Add New Barangay
```
1. Admin Dashboard → Manage Barangays
2. Click "Add Barangay"
3. Enter name, district, population, area
4. Click "Add Barangay"
```

---

## 📱 KEYBOARD SHORTCUTS

```
Esc           → Close modals
Ctrl/Cmd + K  → Focus search (where available)
Tab           → Navigate form fields
Enter         → Submit forms
```

---

## 🎨 COLOR CODES

```typescript
Primary Blue:    #0038A8  // Headers, main actions
Primary Red:     #CE1126  // Alerts, delete actions
Accent Yellow:   #FCD116  // Warnings, pending
Success Green:   #28a745  // Success, completed
Info Cyan:       #17a2b8  // Information
Gray:            #6c757d  // Neutral, disabled
```

---

## 📊 DASHBOARD METRICS

### Citizen Dashboard
- Total Reports
- Pending Reports
- In Progress Reports
- Resolved Reports

### Staff Dashboard
- Total Reports (all users)
- Pending Validation
- Assigned to Workers
- Resolution Rate

### Worker Dashboard
- Assigned Tasks
- In Progress Tasks
- For Review Tasks
- Completed Tasks

### Admin Dashboard
- Total Users
- Total Reports
- System Health
- Active Workers

---

## 🔍 SEARCH & FILTER

### Reports Search
```
Search by:
- Report ID (e.g., RPT-001)
- Category name
- Description
- Location/Address
- Barangay

Filter by:
- Status (pending, validated, etc.)
- Category
- Barangay
- Date range
```

### Users Search
```
Search by:
- Name
- Email
- Department

Filter by:
- Role (staff, worker, admin)
- Status (active, inactive)
- Department
```

---

## 🚨 TROUBLESHOOTING

### Issue: Can't login as admin
**Solution:** Make sure you selected "Admin" role during registration. Check the yellow highlighted dropdown.

### Issue: Reports not showing
**Solution:** Refresh page. Check if you're logged in. Verify database connection.

### Issue: Can't create staff/worker
**Solution:** Make sure you're logged in as admin. Check all required fields are filled.

### Issue: Photos not uploading
**Solution:** Check file size (<5MB). Ensure proper image format (JPG, PNG).

### Issue: Notifications not showing
**Solution:** Refresh dashboard. Check notifications panel in sidebar.

---

## 📖 DOCUMENTATION FILES

```
/COMPLETE_100_PERCENT.md  → Full system overview
/QUICKSTART.md            → Deployment guide
/FINAL_STATUS.md          → Feature checklist
/QUICK_REFERENCE.md       → This file
```

---

## 🎯 COMMON TASKS

### Change Report Status (Staff)
```
1. Go to "All Reports"
2. Click on report
3. Click appropriate action button:
   - "Validate Report" (pending → validated)
   - "Invalidate Report" (pending → rejected)
   - "Resolve Report" (for-review → resolved)
```

### Assign Worker (Staff)
```
1. Go to "Assign Worker"
2. Select report from dropdown
3. Select worker from list
4. Add instructions
5. Set estimated days
6. Click "Assign Worker"
```

### Complete Task (Worker)
```
1. Go to "My Tasks"
2. Click on task
3. Click "Start Task" (assigned → in-progress)
4. Upload completion photo
5. Add completion notes
6. Click "Submit for Review" (in-progress → for-review)
```

### View Analytics (Staff/Admin)
```
1. Go to "Analytics" from sidebar
2. Select time range (week/month/year)
3. View charts:
   - Report trends
   - Category distribution
   - Status breakdown
   - Barangay statistics
   - Worker performance
```

---

## ⚡ POWER USER TIPS

1. **Bulk Actions**: Use filters to find specific reports, then process them efficiently
2. **Quick Navigation**: Use sidebar categories to jump between sections
3. **Real-time Updates**: Dashboard auto-refreshes on page visit
4. **Mobile First**: System works great on mobile devices
5. **Search Everything**: Most tables and lists have search functionality

---

## 🎓 USER ROLES & PERMISSIONS

### **Citizen**
- ✅ Submit reports
- ✅ View own reports
- ✅ Receive notifications
- ✅ Update profile
- ❌ Cannot see other users' reports
- ❌ Cannot assign workers

### **Staff**
- ✅ View all reports
- ✅ Validate/invalidate reports
- ✅ Assign workers
- ✅ Resolve reports
- ✅ View analytics
- ❌ Cannot create users
- ❌ Cannot manage categories/barangays

### **Worker**
- ✅ View assigned tasks
- ✅ Update task status
- ✅ Upload completion photos
- ✅ View task history
- ❌ Cannot see unassigned reports
- ❌ Cannot validate reports

### **Admin**
- ✅ All staff permissions
- ✅ Create/edit/delete users
- ✅ Manage categories
- ✅ Manage barangays
- ✅ System overview
- ✅ Full analytics

---

## 🔧 SYSTEM REQUIREMENTS

**Browser Support:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Device Support:**
- Desktop (1024px+)
- Tablet (768px+)
- Mobile (320px+)

**Backend:**
- Supabase PostgreSQL
- Edge Functions (Hono)
- Real-time subscriptions

---

## 📞 NEED HELP?

Check these files:
1. `/COMPLETE_100_PERCENT.md` - Full system documentation
2. `/QUICKSTART.md` - Deployment guide
3. `/FINAL_STATUS.md` - Feature status

---

**🎉 You're all set! TugonQC is ready to use!**

_Start by creating your admin account and testing the workflow._
