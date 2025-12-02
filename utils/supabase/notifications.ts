import { notificationDB } from './database';
import { Notification } from '../../types';

/**
 * Helper function to create a notification
 */
export async function createNotification(
  userId: string,
  title: string,
  message: string,
  type: 'info' | 'success' | 'warning' | 'error' = 'info',
  reportId?: string
): Promise<void> {
  try {
    const notification: Notification = {
      id: `NOT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId,
      reportId,
      title,
      message,
      type,
      read: false,
      timestamp: new Date(),
      link: reportId ? `/report/${reportId}` : undefined
    };

    await notificationDB.create(notification);
  } catch (error) {
    console.error('Error creating notification:', error);
  }
}

/**
 * Notify staff when a new report is submitted
 */
export async function notifyStaffNewReport(reportId: string, category: string): Promise<void> {
  try {
    // Get all staff users
    const { userDB } = await import('./database');
    const staffUsers = await userDB.getByRole('staff');

    for (const staff of staffUsers) {
      await createNotification(
        staff.id,
        'New Report Submitted',
        `A new ${category} report has been submitted and is pending validation.`,
        'info',
        reportId
      );
    }
  } catch (error) {
    console.error('Error notifying staff:', error);
  }
}

/**
 * Notify citizen when their report is validated
 */
export async function notifyCitizenReportValidated(userId: string, reportId: string): Promise<void> {
  await createNotification(
    userId,
    'Report Validated',
    'Your report has been validated by staff and will be assigned to a worker shortly.',
    'success',
    reportId
  );
}

/**
 * Notify citizen when a worker is assigned
 */
export async function notifyCitizenWorkerAssigned(
  userId: string,
  reportId: string,
  workerName: string
): Promise<void> {
  await createNotification(
    userId,
    'Worker Assigned',
    `${workerName} has been assigned to work on your report.`,
    'info',
    reportId
  );
}

/**
 * Notify worker when assigned to a report
 */
export async function notifyWorkerNewAssignment(
  workerId: string,
  reportId: string,
  category: string
): Promise<void> {
  await createNotification(
    workerId,
    'New Task Assigned',
    `You have been assigned a new ${category} task.`,
    'info',
    reportId
  );
}

/**
 * Notify staff when worker submits work for review
 */
export async function notifyStaffWorkForReview(
  staffId: string,
  reportId: string,
  workerName: string
): Promise<void> {
  await createNotification(
    staffId,
    'Work Ready for Review',
    `${workerName} has completed work and submitted it for your review.`,
    'info',
    reportId
  );
}

/**
 * Notify citizen when their report is resolved
 */
export async function notifyCitizenReportResolved(userId: string, reportId: string): Promise<void> {
  await createNotification(
    userId,
    'Report Resolved',
    'Your report has been resolved. Thank you for using TugonQC!',
    'success',
    reportId
  );
}

/**
 * Notify worker when work is rejected
 */
export async function notifyWorkerWorkRejected(
  workerId: string,
  reportId: string,
  reason: string
): Promise<void> {
  await createNotification(
    workerId,
    'Work Needs Revision',
    `Your work on this task needs revision: ${reason}`,
    'warning',
    reportId
  );
}
