# TugonQC Quick Start Guide

## 🚀 System Overview

TugonQC is a comprehensive citizen reporting platform for Quezon City with **4 distinct portals** and a complete workflow from report submission to resolution.

---

## 👥 USER ROLES & CAPABILITIES

### 1. **CITIZEN** 🟢
**What they can do:**
- Submit infrastructure problem reports
- Upload photos and mark location
- Track report status in real-time
- View complete timeline of updates
- Receive notifications at each step
- See assigned worker information
- View completion proof photos

**Access:**
- Login at: `/login`
- Dashboard: Citizen Portal
- Key Pages: Submit Report, My Reports, Notifications

---

### 2. **STAFF** 🔵
**What they can do:**
- View **ALL reports** from all barangays (no filter!)
- Validate or reject pending reports
- Assign workers using department + barangay filters
- Track in-progress work
- Review completed work
- Approve and resolve reports
- Return work to workers for revision
- Send notifications to citizens and workers

**Access:**
- Login at: `/login` with staff account
- Dashboard: Staff Portal
- Key Pages: All Reports, Assign Worker, Report Details

**Important:** Staff do NOT have barangay restrictions - they manage the entire city.

---

### 3. **WORKER** 🟡
**What they can do:**
- View assigned tasks (filtered by their name)
- Accept and start work
- Add progress updates
- Upload completion proof photos
- Submit completed work for staff review
- Respond to revision requests
- Track performance metrics

**Access:**
- Login at: `/login` with worker account
- Dashboard: Worker Portal  
- Key Pages: My Tasks, Task Details, Task History

**Important:** Workers are assigned based on their department AND barangay.

---

### 4. **ADMIN** 🔴
**What they can do:**
- Create staff accounts (no barangay/department needed)
- Create worker accounts (requires department + barangay)
- Manage all users (edit, delete, suspend)
- View system statistics
- Manage categories and barangays
- System oversight

**Access:**
- Login at: `/login` with admin account
- Dashboard: Admin Portal
- Key Pages: Manage Users, Manage Categories, Manage Barangays

---

## 🔄 COMPLETE WORKFLOW

### Step-by-Step Process:

```
1. CITIZEN SUBMITS REPORT 📝
   ↓
   • Report created in database
   • Status: pending
   • ALL STAFF receive notification
   
2. STAFF VALIDATES REPORT ✅
   ↓
   • Status: pending → validated
   • Validation notes added
   • CITIZEN receives notification
   
3. STAFF ASSIGNS WORKER 👷
   ↓
   • Filters workers by department + barangay
   • Selects appropriate worker
   • Status: validated → assigned
   • WORKER receives notification
   • CITIZEN receives notification
   
4. WORKER ACCEPTS TASK ▶️
   ↓
   • Status: assigned → in-progress
   • CITIZEN receives notification
   • Work begins
   
5. WORKER ADDS UPDATES 📊
   ↓
   • Progress notes added to timeline
   • CITIZEN receives notification
   • Everyone stays informed
   
6. WORKER SUBMITS FOR REVIEW 📸
   ↓
   • Uploads completion proof photo
   • Adds completion notes
   • Status: in-progress → for-review
   • CITIZEN receives notification
   • ALL STAFF receive notification
   
7a. STAFF APPROVES & RESOLVES ✅
    ↓
    • Status: for-review → resolved
    • CITIZEN receives notification (resolved)
    • WORKER receives notification (approved)
    • Case closed!
    
7b. STAFF RETURNS TO WORKER 🔄
    ↓
    • Status: for-review → in-progress
    • Adds revision notes
    • WORKER receives notification with feedback
    • Worker makes corrections
    • Resubmits for review
```

---

## 🔑 KEY FEATURES

### For Citizens:
✅ **Easy Reporting** - Take photo, mark location, describe issue
✅ **Real-time Tracking** - See exactly where your report is in the process
✅ **Complete Timeline** - View every action taken on your report
✅ **Instant Notifications** - Get notified at every step
✅ **Transparency** - See who's working on your issue

### For Staff:
✅ **City-wide View** - See ALL reports from ALL barangays
✅ **Smart Assignment** - Filter workers by department + barangay
✅ **Quality Control** - Review and approve completed work
✅ **Flexible Actions** - Validate, assign, approve, or request revisions
✅ **Complete History** - Full timeline for every report

### For Workers:
✅ **Clear Tasks** - See all assigned work in one place
✅ **Progress Tracking** - Update status as you work
✅ **Photo Documentation** - Upload proof of completion
✅ **Performance Metrics** - Track your completion rate
✅ **Direct Feedback** - Receive specific revision requests

### For Admins:
✅ **User Management** - Create and manage all accounts
✅ **Flexible Setup** - Staff = citywide, Workers = department-specific
✅ **Real Statistics** - All counts from actual database
✅ **System Control** - Manage categories and locations

---

## 📱 NOTIFICATION SYSTEM

### Who Gets Notified When:

| Action | Citizen | Staff | Worker |
|--------|---------|-------|--------|
| Report Submitted | - | ✅ ALL | - |
| Report Validated | ✅ | - | - |
| Report Invalidated | ✅ | - | - |
| Worker Assigned | ✅ | - | ✅ |
| Task Accepted | ✅ | - | - |
| Progress Update | ✅ | - | - |
| Work Submitted | ✅ | ✅ ALL | - |
| Report Resolved | ✅ | - | ✅ |
| Revision Needed | - | - | ✅ |

All notifications include:
- Clear title and message
- Link to relevant report
- Timestamp
- Type indicator (info/success/warning/error)

---

## 🎯 REPORT STATUSES

```
pending       🟡 Waiting for staff validation
validated     🔵 Approved, awaiting worker assignment
assigned      🟣 Worker assigned, not yet started
in-progress   🔵 Worker actively working on it
for-review    🟠 Completed, awaiting staff approval
resolved      🟢 Completed and approved
rejected      🔴 Invalidated by staff
```

---

## 🔧 ADMIN SETUP GUIDE

### Creating Staff Members:
1. Go to Admin Portal → Manage Users
2. Click "Add Staff"
3. Enter: Name, Email, Password, Phone (optional)
4. **DO NOT** select barangay or department
5. Staff can now manage ALL reports citywide

### Creating Workers:
1. Go to Admin Portal → Manage Users
2. Click "Add Worker"
3. Enter: Name, Email, Password, Phone
4. **MUST SELECT:** Department + Barangay
5. Worker will receive tasks based on these criteria

---

## 📊 STAFF ASSIGNMENT GUIDE

### How to Assign Workers:

1. **Navigate to Report:**
   - Go to All Reports
   - Click on a validated report
   - Click "Assign to Worker"

2. **Filter Workers:**
   - Select Department (e.g., "Public Works Department")
   - Select Barangay (e.g., report's barangay)
   - Only workers matching BOTH appear in dropdown

3. **Make Assignment:**
   - Choose worker from filtered list
   - Add instructions for worker
   - Set estimated completion days
   - Click "Assign Task to Worker"

4. **Automatic Actions:**
   - Report status → assigned
   - Worker gets notification
   - Citizen gets notification
   - Assignment record created

---

## 💻 TECHNICAL NOTES

### Database Integration:
- ✅ 100% Supabase integration
- ✅ No localStorage fallbacks
- ✅ Real-time data sync
- ✅ All CRUD operations functional

### Key Collections:
- `users` - All accounts (citizen, staff, worker, admin)
- `reports` - All citizen reports with updates array
- `assignments` - Worker task assignments
- `notifications` - All system notifications
- `categories` - Issue types
- `barangays` - Location data

### Report Updates Array:
Each report contains an `updates` array storing:
- Timestamp of each action
- User who performed action
- Status at that time
- Notes/comments
- Optional photo URL
- Creates complete audit trail

---

## 🎨 DESIGN SYSTEM

### Primary Colors:
- Blue (`#0038A8`) - Main brand, staff actions
- Red (`#CE1126`) - Urgent items, danger actions
- Yellow (`#FCD116`) - Warnings, in-progress items (subtle accent)

### Status Colors:
- Green - Resolved, completed, success
- Blue - In progress, info
- Yellow - Pending, warnings
- Red - Rejected, errors
- Purple - For review
- Gray - Inactive, neutral

---

## 🚨 TROUBLESHOOTING

### "Worker not receiving tasks"
→ Check that worker has correct barangay AND department set
→ Staff must filter by matching barangay + department when assigning

### "Staff can't see reports"
→ Staff should see ALL reports - no filter needed
→ Check staff account does NOT have barangay restriction

### "Notifications not appearing"
→ Check database connection
→ Verify notification creation in database
→ Check user ID matches in notification

### "Report stuck in status"
→ Check staff has taken appropriate action
→ Verify buttons are visible for current status
→ Check database updates are being written

---

## 📖 BEST PRACTICES

### For Citizens:
- Take clear photos showing the problem
- Provide detailed descriptions
- Mark accurate location
- Check notifications regularly

### For Staff:
- Validate reports promptly
- Assign appropriate workers based on issue type
- Review completed work thoroughly
- Provide specific feedback when returning work

### For Workers:
- Accept tasks quickly
- Add progress updates regularly
- Take clear before/after photos
- Include detailed completion notes

### For Admins:
- Assign workers to appropriate barangays
- Keep user information up to date
- Monitor system usage and statistics
- Review and approve categories as needed

---

## 📞 SUPPORT

For technical support or questions:
- Review `/SYSTEM_COMPLETE.md` for implementation details
- Check `/IMPLEMENTATION_PROGRESS.md` for feature status
- Refer to individual page documentation in `/pages/`

---

## ✅ SYSTEM STATUS

**Current Version:** 1.0.0
**Status:** Production Ready ✅
**Last Updated:** December 1, 2025

**Features Complete:**
- ✅ 4 User Portals (Citizen, Staff, Worker, Admin)
- ✅ Complete Workflow (Submit → Validate → Assign → Complete → Resolve)
- ✅ Real-time Notifications (All triggers working)
- ✅ Database Integration (100% Supabase)
- ✅ Department + Barangay Filtering (Staff assignment)
- ✅ Timeline Tracking (Complete audit trail)
- ✅ Photo Upload (Reports and proof)
- ✅ Location Mapping (OpenStreetMap integration)

**Ready for:** Production Deployment 🚀

---

*"Making Quezon City better, one report at a time"* 🏙️✨
