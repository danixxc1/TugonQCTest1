import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// ============================================
// USER ROUTES
// ============================================

// Get all users
app.get("/users", async (c) => {
  try {
    const users = await kv.getByPrefix("user:");
    return c.json({ success: true, data: users });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get user by ID
app.get("/users/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const user = await kv.get(`user:${id}`);
    
    if (!user) {
      return c.json({ success: false, error: "User not found" }, 404);
    }
    
    return c.json({ success: true, data: user });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get user by email
app.post("/users/by-email", async (c) => {
  try {
    const { email } = await c.req.json();
    const users = await kv.getByPrefix("user:");
    const user = users.find((u: any) => u.email === email);
    
    if (!user) {
      return c.json({ success: false, error: "User not found" }, 404);
    }
    
    return c.json({ success: true, data: user });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Create user
app.post("/users", async (c) => {
  try {
    const user = await c.req.json();
    await kv.set(`user:${user.id}`, user);
    return c.json({ success: true, data: user });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update user
app.put("/users/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`user:${id}`);
    
    if (!existing) {
      return c.json({ success: false, error: "User not found" }, 404);
    }
    
    const updated = { ...existing, ...updates };
    await kv.set(`user:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Delete user
app.delete("/users/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`user:${id}`);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// REPORT ROUTES
// ============================================

// Get all reports
app.get("/reports", async (c) => {
  try {
    const reports = await kv.getByPrefix("report:");
    return c.json({ success: true, data: reports });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get report by ID
app.get("/reports/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const report = await kv.get(`report:${id}`);
    
    if (!report) {
      return c.json({ success: false, error: "Report not found" }, 404);
    }
    
    return c.json({ success: true, data: report });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get reports by user ID
app.get("/reports/user/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const reports = await kv.getByPrefix("report:");
    const userReports = reports.filter((r: any) => r.userId === userId);
    return c.json({ success: true, data: userReports });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Create report
app.post("/reports", async (c) => {
  try {
    const report = await c.req.json();
    await kv.set(`report:${report.id}`, report);
    return c.json({ success: true, data: report });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update report
app.put("/reports/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`report:${id}`);
    
    if (!existing) {
      return c.json({ success: false, error: "Report not found" }, 404);
    }
    
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() };
    await kv.set(`report:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// CATEGORY ROUTES
// ============================================

// Get all categories
app.get("/categories", async (c) => {
  try {
    const categories = await kv.getByPrefix("category:");
    return c.json({ success: true, data: categories });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Create category
app.post("/categories", async (c) => {
  try {
    const category = await c.req.json();
    await kv.set(`category:${category.id}`, category);
    return c.json({ success: true, data: category });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update category
app.put("/categories/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`category:${id}`);
    
    if (!existing) {
      return c.json({ success: false, error: "Category not found" }, 404);
    }
    
    const updated = { ...existing, ...updates };
    await kv.set(`category:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Delete category
app.delete("/categories/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`category:${id}`);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// BARANGAY ROUTES
// ============================================

// Get all barangays
app.get("/barangays", async (c) => {
  try {
    const barangays = await kv.getByPrefix("barangay:");
    return c.json({ success: true, data: barangays });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Create barangay
app.post("/barangays", async (c) => {
  try {
    const barangay = await c.req.json();
    await kv.set(`barangay:${barangay.id}`, barangay);
    return c.json({ success: true, data: barangay });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update barangay
app.put("/barangays/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`barangay:${id}`);
    
    if (!existing) {
      return c.json({ success: false, error: "Barangay not found" }, 404);
    }
    
    const updated = { ...existing, ...updates };
    await kv.set(`barangay:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Delete barangay
app.delete("/barangays/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`barangay:${id}`);
    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// NOTIFICATION ROUTES
// ============================================

// Get notifications by user ID
app.get("/notifications/user/:userId", async (c) => {
  try {
    const userId = c.req.param("userId");
    const notifications = await kv.getByPrefix("notification:");
    const userNotifications = notifications.filter((n: any) => n.userId === userId);
    // Sort by timestamp descending
    userNotifications.sort((a: any, b: any) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return c.json({ success: true, data: userNotifications });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Create notification
app.post("/notifications", async (c) => {
  try {
    const notification = await c.req.json();
    await kv.set(`notification:${notification.id}`, notification);
    return c.json({ success: true, data: notification });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Mark notification as read
app.put("/notifications/:id/read", async (c) => {
  try {
    const id = c.req.param("id");
    const existing = await kv.get(`notification:${id}`);
    
    if (!existing) {
      return c.json({ success: false, error: "Notification not found" }, 404);
    }
    
    const updated = { ...existing, read: true };
    await kv.set(`notification:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Mark all notifications as read for a user
app.put("/notifications/user/:userId/read-all", async (c) => {
  try {
    const userId = c.req.param("userId");
    const notifications = await kv.getByPrefix("notification:");
    const userNotifications = notifications.filter((n: any) => n.userId === userId && !n.read);
    
    for (const notif of userNotifications) {
      await kv.set(`notification:${notif.id}`, { ...notif, read: true });
    }
    
    return c.json({ success: true });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// ASSIGNMENT ROUTES
// ============================================

// Get all assignments
app.get("/assignments", async (c) => {
  try {
    const assignments = await kv.getByPrefix("assignment:");
    return c.json({ success: true, data: assignments });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Get assignment by report ID
app.get("/assignments/report/:reportId", async (c) => {
  try {
    const reportId = c.req.param("reportId");
    const assignments = await kv.getByPrefix("assignment:");
    const assignment = assignments.find((a: any) => a.reportId === reportId);
    
    if (!assignment) {
      return c.json({ success: false, error: "Assignment not found" }, 404);
    }
    
    return c.json({ success: true, data: assignment });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Create assignment
app.post("/assignments", async (c) => {
  try {
    const assignment = await c.req.json();
    await kv.set(`assignment:${assignment.id}`, assignment);
    return c.json({ success: true, data: assignment });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Update assignment
app.put("/assignments/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const existing = await kv.get(`assignment:${id}`);
    
    if (!existing) {
      return c.json({ success: false, error: "Assignment not found" }, 404);
    }
    
    const updated = { ...existing, ...updates };
    await kv.set(`assignment:${id}`, updated);
    return c.json({ success: true, data: updated });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// ============================================
// INITIALIZATION ROUTE
// ============================================

// Initialize database with mock data
app.post("/init", async (c) => {
  try {
    const { users, reports, categories, barangays, notifications, assignments } = await c.req.json();
    
    // Check if already initialized
    const existingCategories = await kv.getByPrefix("category:");
    if (existingCategories.length > 0) {
      return c.json({ success: true, message: "Already initialized" });
    }
    
    // Store users
    for (const user of users) {
      await kv.set(`user:${user.id}`, user);
    }
    
    // Store reports
    for (const report of reports) {
      await kv.set(`report:${report.id}`, report);
    }
    
    // Store categories
    for (const category of categories) {
      await kv.set(`category:${category.id}`, category);
    }
    
    // Store barangays
    for (const barangay of barangays) {
      await kv.set(`barangay:${barangay.id}`, barangay);
    }
    
    // Store notifications
    for (const notification of notifications) {
      await kv.set(`notification:${notification.id}`, notification);
    }
    
    // Store assignments if provided
    if (assignments) {
      for (const assignment of assignments) {
        await kv.set(`assignment:${assignment.id}`, assignment);
      }
    }
    
    return c.json({ success: true, message: "Database initialized successfully" });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

// Check if database is initialized
app.get("/init/status", async (c) => {
  try {
    const categories = await kv.getByPrefix("category:");
    const initialized = categories.length > 0;
    return c.json({ success: true, initialized });
  } catch (error) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

export default app;
