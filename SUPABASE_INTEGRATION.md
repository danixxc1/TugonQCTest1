# TugonQC - Supabase Database Integration

## ✅ Successfully Integrated

### Database Architecture

The TugonQC system is now fully integrated with Supabase using a **KV (Key-Value) Store** approach that provides:

- **Persistent data storage** in Supabase
- **Real-time database operations** through API endpoints
- **Complete CRUD functionality** for all entities
- **Scalable architecture** for production deployment

### Database Structure

#### Key-Value Prefixes
```
user:{id}         → User accounts (Citizen, Staff, Worker, Admin)
report:{id}       → Citizen-submitted reports
category:{id}     → Issue categories (Road Damage, Streetlight, etc.)
barangay:{id}     → Barangay/district information
notification:{id} → User notifications
assignment:{id}   → Worker task assignments
```

### Backend API Endpoints

**Server URL**: `https://{projectId}.supabase.co/functions/v1/make-server-ce6490c5`

#### User Endpoints
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users/by-email` - Get user by email
- `POST /users` - Create new user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

#### Report Endpoints
- `GET /reports` - Get all reports
- `GET /reports/:id` - Get report by ID
- `GET /reports/user/:userId` - Get reports by user ID
- `POST /reports` - Create new report
- `PUT /reports/:id` - Update report

#### Category Endpoints
- `GET /categories` - Get all categories
- `POST /categories` - Create new category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

#### Barangay Endpoints
- `GET /barangays` - Get all barangays
- `POST /barangays` - Create new barangay
- `PUT /barangays/:id` - Update barangay
- `DELETE /barangays/:id` - Delete barangay

#### Notification Endpoints
- `GET /notifications/user/:userId` - Get user notifications
- `POST /notifications` - Create notification
- `PUT /notifications/:id/read` - Mark notification as read
- `PUT /notifications/user/:userId/read-all` - Mark all as read

#### Assignment Endpoints
- `GET /assignments` - Get all assignments
- `GET /assignments/report/:reportId` - Get assignment by report ID
- `POST /assignments` - Create assignment
- `PUT /assignments/:id` - Update assignment

#### Initialization Endpoints
- `POST /init` - Initialize database with mock data
- `GET /init/status` - Check if database is initialized
- `GET /health` - Health check endpoint

### Frontend Integration

#### Database Service Layer (`/utils/supabase/database.ts`)

```typescript
// User operations
import { userDB } from '/utils/supabase/database';

await userDB.getAll();
await userDB.getById(id);
await userDB.getByEmail(email);
await userDB.create(user);
await userDB.update(id, updates);
await userDB.delete(id);

// Report operations
import { reportDB } from '/utils/supabase/database';

await reportDB.getAll();
await reportDB.getById(id);
await reportDB.getByUserId(userId);
await reportDB.create(report);
await reportDB.update(id, updates);

// Similar patterns for category, barangay, notification, assignment
```

#### Authentication Service (`/utils/supabase/auth.ts`)

```typescript
import { authService } from '/utils/supabase/auth';

// Login
const result = await authService.login(email, password);

// Register
const result = await authService.register(name, email, password, barangay);

// Logout
authService.logout();

// Get current user
const user = authService.getCurrentUser();

// Check authentication
const isAuth = authService.isAuthenticated();
```

#### Notification Helpers (`/utils/supabase/notifications.ts`)

```typescript
import { 
  createNotification,
  notifyStaffNewReport,
  notifyCitizenReportValidated,
  notifyCitizenWorkerAssigned,
  notifyWorkerNewAssignment,
  notifyStaffWorkForReview,
  notifyCitizenReportResolved
} from '/utils/supabase/notifications';

// These functions automatically create and send notifications
await notifyStaffNewReport(reportId, category);
await notifyCitizenWorkerAssigned(userId, reportId, workerName);
```

### Workflow Implementation

#### 1. Citizen Report Submission
```typescript
// Create report
const report = await reportDB.create({
  id: generateReportId(),
  userId,
  categoryId,
  description,
  status: 'pending',
  // ... other fields
});

// Notify staff
await notifyStaffNewReport(report.id, categoryName);
```

#### 2. Staff Validation
```typescript
// Update report status
await reportDB.update(reportId, {
  status: 'validated',
  validatedBy: staffId,
  validatedAt: new Date()
});

// Notify citizen
await notifyCitizenReportValidated(citizenId, reportId);
```

#### 3. Worker Assignment
```typescript
// Create assignment
const assignment = await assignmentDB.create({
  id: generateAssignmentId(),
  reportId,
  staffId,
  workerId,
  instructions,
  dateAssigned: new Date()
});

// Update report
await reportDB.update(reportId, {
  status: 'assigned',
  assignedTo: workerName,
  assignedAt: new Date()
});

// Notify worker and citizen
await notifyWorkerNewAssignment(workerId, reportId, category);
await notifyCitizenWorkerAssigned(citizenId, reportId, workerName);
```

#### 4. Worker Completion
```typescript
// Update report
await reportDB.update(reportId, {
  status: 'for-review',
  proofPhotoUrl,
  proofNotes
});

// Notify staff
await notifyStaffWorkForReview(staffId, reportId, workerName);
```

#### 5. Staff Finalization
```typescript
// Mark as resolved
await reportDB.update(reportId, {
  status: 'resolved',
  resolvedAt: new Date()
});

// Notify citizen
await notifyCitizenReportResolved(citizenId, reportId);
```

### Initialization Process

The database automatically initializes with mock data on first load:

1. **Check if initialized**: `GET /init/status`
2. **If not initialized**: `POST /init` with mock data
3. **Mock data includes**:
   - 11 users (Citizens, Staff, Workers, Admins)
   - 6 sample reports demonstrating full workflow
   - 8 categories
   - 12 barangays
   - Multiple notifications

### Demo Accounts

Ready-to-use demo accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| Citizen | `citizen@demo.com` | `demo123` |
| Staff | `staff@demo.com` | `demo123` |
| Worker | `worker@demo.com` | `demo123` |
| Admin | `admin@demo.com` | `demo123` |

### Session Management

- **Persistent sessions**: Users stay logged in across page refreshes
- **localStorage**: Current user stored in `tugonqc_current_user`
- **Automatic routing**: Auto-redirects to appropriate dashboard on page load

### Data Flow Summary

```
┌─────────────┐
│   Citizen   │
└──────┬──────┘
       │ Submit Report
       ▼
┌─────────────┐
│  Database   │ ← Store report (status: pending)
└──────┬──────┘
       │ Notify
       ▼
┌─────────────┐
│    Staff    │
└──────┬──────┘
       │ Validate & Assign
       ▼
┌─────────────┐
│  Database   │ ← Update report + Create assignment
└──────┬──────┘
       │ Notify
       ▼
┌─────────────┐
│   Worker    │
└──────┬──────┘
       │ Complete Work
       ▼
┌─────────────┐
│  Database   │ ← Update with proof (status: for-review)
└──────┬──────┘
       │ Notify
       ▼
┌─────────────┐
│    Staff    │
└──────┬──────┘
       │ Review & Resolve
       ▼
┌─────────────┐
│  Database   │ ← Final update (status: resolved)
└──────┬──────┘
       │ Notify
       ▼
┌─────────────┐
│   Citizen   │ ← Receives resolution notification
└─────────────┘
```

### Production Deployment

#### Current Setup (Development)
- ✅ KV store using Supabase database
- ✅ Edge functions for API
- ✅ Automatic initialization
- ✅ Session persistence
- ✅ Demo accounts

#### For Production Enhancement
1. **Add password hashing** (bcrypt)
2. **Implement JWT authentication**
3. **Add API rate limiting**
4. **Set up database backups**
5. **Add image upload to Supabase Storage**
6. **Implement email notifications**
7. **Add audit logging**
8. **Set up monitoring and alerts**

### Error Handling

All database operations include try-catch blocks and return appropriate error messages:

```typescript
try {
  const user = await userDB.getById(id);
  // Success
} catch (error) {
  console.error('Error getting user:', error);
  // Handle error
}
```

### Performance Considerations

- **Indexed by prefix**: Fast retrieval using key prefixes
- **Batched operations**: Multiple operations can be performed efficiently
- **Cached in frontend**: Current user data cached in localStorage
- **Lazy loading**: Data loaded only when needed

## 🎯 Current Status

✅ **Database Layer**: Complete with all CRUD operations  
✅ **Authentication**: Login, logout, registration, session management  
✅ **API Endpoints**: Full REST-like API implemented  
✅ **Notification System**: Automated notifications for all workflow steps  
✅ **Initialization**: Automatic database setup with mock data  
✅ **Error Handling**: Comprehensive error management  
✅ **TypeScript**: Fully typed for type safety  

## 📝 Next Steps

To update a page to use the database:

1. **Import the database service**:
   ```typescript
   import { reportDB, userDB } from '../utils/supabase/database';
   ```

2. **Fetch data**:
   ```typescript
   const [reports, setReports] = useState([]);
   
   useEffect(() => {
     async function loadReports() {
       const data = await reportDB.getAll();
       setReports(data);
     }
     loadReports();
   }, []);
   ```

3. **Update data**:
   ```typescript
   await reportDB.update(reportId, { status: 'resolved' });
   ```

4. **Create notifications**:
   ```typescript
   await notifyCitizenReportResolved(citizenId, reportId);
   ```

---

**Status**: ✅ Supabase Integration Complete  
**Last Updated**: December 2024  
**Version**: 1.0.0
