import { Report, User, Notification, AnalyticsData, Category, Assignment, SystemLog, Barangay } from '../types';

// Mock Users
export const mockCitizen: User = {
  id: 'CIT-001',
  name: 'Juan Dela Cruz',
  email: 'juan.delacruz@email.com',
  role: 'citizen',
  barangay: 'Barangay Commonwealth',
  status: 'active',
  dateCreated: new Date('2024-01-15'),
  phoneNumber: '+63 917 123 4567'
};

export const mockStaff: User = {
  id: 'STAFF-001',
  name: 'Maria Santos',
  email: 'maria.santos@qc.gov.ph',
  role: 'staff',
  department: 'Public Works Department',
  status: 'active',
  dateCreated: new Date('2023-06-10'),
  phoneNumber: '+63 917 234 5678'
};

export const mockWorker: User = {
  id: 'WORK-001',
  name: 'Pedro Reyes',
  email: 'pedro.reyes@qc.gov.ph',
  role: 'worker',
  department: 'Field Operations',
  status: 'active',
  dateCreated: new Date('2023-08-20'),
  phoneNumber: '+63 917 345 6789'
};

export const mockAdmin: User = {
  id: 'ADMIN-001',
  name: 'Administrator',
  email: 'admin@qc.gov.ph',
  role: 'admin',
  department: 'IT Department',
  status: 'active',
  dateCreated: new Date('2023-01-01'),
  phoneNumber: '+63 917 456 7890'
};

// All Mock Users Array
export const mockUsers: User[] = [
  mockCitizen,
  mockStaff,
  mockWorker,
  mockAdmin,
  // Additional Citizens
  {
    id: 'CIT-002',
    name: 'Ana Garcia',
    email: 'ana.garcia@email.com',
    role: 'citizen',
    barangay: 'Barangay Project 6',
    status: 'active',
    dateCreated: new Date('2024-02-20'),
    phoneNumber: '+63 917 111 2222'
  },
  {
    id: 'CIT-003',
    name: 'Carlos Mendoza',
    email: 'carlos.m@email.com',
    role: 'citizen',
    barangay: 'Barangay Fairview',
    status: 'active',
    dateCreated: new Date('2024-03-10'),
    phoneNumber: '+63 917 222 3333'
  },
  // Additional Staff
  {
    id: 'STAFF-002',
    name: 'Rosa Aquino',
    email: 'rosa.aquino@qc.gov.ph',
    role: 'staff',
    department: 'Public Works Department',
    status: 'active',
    dateCreated: new Date('2023-07-15'),
    phoneNumber: '+63 917 333 4444'
  },
  {
    id: 'STAFF-003',
    name: 'Miguel Torres',
    email: 'miguel.torres@qc.gov.ph',
    role: 'staff',
    department: 'Infrastructure Division',
    status: 'active',
    dateCreated: new Date('2023-09-01'),
    phoneNumber: '+63 917 444 5555'
  },
  // Additional Workers
  {
    id: 'WORK-002',
    name: 'Jose Cruz',
    email: 'jose.cruz@qc.gov.ph',
    role: 'worker',
    department: 'Field Operations',
    status: 'active',
    dateCreated: new Date('2023-10-05'),
    phoneNumber: '+63 917 555 6666'
  },
  {
    id: 'WORK-003',
    name: 'Ramon Diaz',
    email: 'ramon.diaz@qc.gov.ph',
    role: 'worker',
    department: 'Maintenance Team',
    status: 'active',
    dateCreated: new Date('2023-11-20'),
    phoneNumber: '+63 917 666 7777'
  },
  // Additional Admin
  {
    id: 'ADMIN-002',
    name: 'Lisa Ramos',
    email: 'lisa.ramos@qc.gov.ph',
    role: 'admin',
    department: 'IT Department',
    status: 'active',
    dateCreated: new Date('2023-02-15'),
    phoneNumber: '+63 917 777 8888'
  }
];

// Mock Categories
export const mockCategories: Category[] = [
  {
    id: 'CAT-001',
    name: 'Road Damage',
    description: 'Potholes, cracks, and damaged road surfaces',
    icon: 'construction',
    color: '#CE1126',
    active: true
  },
  {
    id: 'CAT-002',
    name: 'Streetlight',
    description: 'Broken or malfunctioning street lights',
    icon: 'lightbulb',
    color: '#FCD116',
    active: true
  },
  {
    id: 'CAT-003',
    name: 'Drainage',
    description: 'Clogged or damaged drainage systems',
    icon: 'water',
    color: '#0038A8',
    active: true
  },
  {
    id: 'CAT-004',
    name: 'Flooding',
    description: 'Areas prone to flooding or water accumulation',
    icon: 'waves',
    color: '#17a2b8',
    active: true
  },
  {
    id: 'CAT-005',
    name: 'Garbage',
    description: 'Uncollected garbage or illegal dumping',
    icon: 'trash',
    color: '#28a745',
    active: true
  },
  {
    id: 'CAT-006',
    name: 'Sidewalk',
    description: 'Damaged or obstructed sidewalks',
    icon: 'footsteps',
    color: '#6c757d',
    active: true
  },
  {
    id: 'CAT-007',
    name: 'Traffic Sign',
    description: 'Missing or damaged traffic signs',
    icon: 'traffic-sign',
    color: '#ffc107',
    active: true
  },
  {
    id: 'CAT-008',
    name: 'Other',
    description: 'Other infrastructure concerns',
    icon: 'alert',
    color: '#333333',
    active: true
  }
];

// Mock Barangays
export const mockBarangays: Barangay[] = [
  {
    id: 'BRG-001',
    name: 'Commonwealth',
    district: 'District 1',
    population: 198285,
    area: '7.8 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-002',
    name: 'Batasan Hills',
    district: 'District 2',
    population: 161409,
    area: '4.5 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-003',
    name: 'Fairview',
    district: 'District 1',
    population: 139387,
    area: '5.2 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-004',
    name: 'Novaliches Proper',
    district: 'District 1',
    population: 115986,
    area: '3.9 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-005',
    name: 'Cubao',
    district: 'District 4',
    population: 98432,
    area: '2.1 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-006',
    name: 'Project 6',
    district: 'District 3',
    population: 87654,
    area: '1.8 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-007',
    name: 'Kamuning',
    district: 'District 3',
    population: 76543,
    area: '1.5 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-008',
    name: 'Bagong Pag-asa',
    district: 'District 2',
    population: 65432,
    area: '2.3 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-009',
    name: 'Diliman',
    district: 'District 3',
    population: 54321,
    area: '4.8 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-010',
    name: 'Libis',
    district: 'District 4',
    population: 48765,
    area: '2.7 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-011',
    name: 'Payatas',
    district: 'District 2',
    population: 42876,
    area: '3.1 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  },
  {
    id: 'BRG-012',
    name: 'Tandang Sora',
    district: 'District 1',
    population: 39654,
    area: '2.9 km²',
    active: true,
    dateCreated: new Date('2024-01-01')
  }
];

// Mock Reports
export const mockReports: Report[] = [
  {
    id: 'RPT-2024-001',
    userId: 'CIT-001',
    userName: 'Juan Dela Cruz',
    userBarangay: 'Barangay Commonwealth',
    categoryId: 'CAT-001',
    categoryName: 'Road Damage',
    description: 'Large pothole on Commonwealth Avenue near Ever Gotesco. Approximately 2 feet wide and 6 inches deep. Causing traffic slowdown and potential vehicle damage.',
    photoUrl: 'https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?w=800',
    latitude: 14.6919,
    longitude: 121.0583,
    address: 'Commonwealth Avenue, Barangay Commonwealth, Quezon City',
    status: 'in-progress',
    createdAt: new Date('2024-11-25T08:30:00'),
    updatedAt: new Date('2024-11-27T14:20:00'),
    validatedBy: 'Maria Santos',
    validatedAt: new Date('2024-11-25T10:15:00'),
    assignedTo: 'Pedro Reyes',
    assignedAt: new Date('2024-11-25T11:00:00'),
    updates: [
      {
        id: 'UPD-001',
        reportId: 'RPT-2024-001',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'validated',
        notes: 'Report validated. Critical road safety issue confirmed.',
        timestamp: new Date('2024-11-25T10:15:00')
      },
      {
        id: 'UPD-002',
        reportId: 'RPT-2024-001',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'assigned',
        notes: 'Assigned to Pedro Reyes for immediate repair.',
        timestamp: new Date('2024-11-25T11:00:00')
      },
      {
        id: 'UPD-003',
        reportId: 'RPT-2024-001',
        userId: 'WORK-001',
        userName: 'Pedro Reyes',
        userRole: 'worker',
        status: 'in-progress',
        notes: 'On site. Beginning repair work. Materials secured.',
        timestamp: new Date('2024-11-27T14:20:00')
      }
    ]
  },
  {
    id: 'RPT-2024-002',
    userId: 'CIT-002',
    userName: 'Ana Garcia',
    userBarangay: 'Barangay Batasan Hills',
    categoryId: 'CAT-002',
    categoryName: 'Streetlight',
    description: 'Multiple streetlights not working along Batasan Road. Area is very dark at night, creating safety concerns for pedestrians.',
    photoUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800',
    latitude: 14.6780,
    longitude: 121.1103,
    address: 'Batasan Road, Barangay Batasan Hills, Quezon City',
    status: 'resolved',
    createdAt: new Date('2024-11-20T19:45:00'),
    updatedAt: new Date('2024-11-24T16:30:00'),
    validatedBy: 'Maria Santos',
    validatedAt: new Date('2024-11-21T09:00:00'),
    assignedTo: 'Pedro Reyes',
    assignedAt: new Date('2024-11-21T10:00:00'),
    resolvedAt: new Date('2024-11-24T16:30:00'),
    proofPhotoUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    proofNotes: 'All 5 streetlights have been successfully repaired and tested. Replaced faulty wiring and installed new LED bulbs. All lights are now operational.',
    updates: [
      {
        id: 'UPD-004',
        reportId: 'RPT-2024-002',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'validated',
        notes: 'Validated. 5 streetlights affected.',
        timestamp: new Date('2024-11-21T09:00:00')
      },
      {
        id: 'UPD-005',
        reportId: 'RPT-2024-002',
        userId: 'WORK-001',
        userName: 'Pedro Reyes',
        userRole: 'worker',
        status: 'in-progress',
        notes: 'Electrician team dispatched. Testing circuits.',
        timestamp: new Date('2024-11-22T08:30:00')
      },
      {
        id: 'UPD-006',
        reportId: 'RPT-2024-002',
        userId: 'WORK-001',
        userName: 'Pedro Reyes',
        userRole: 'worker',
        status: 'for-review',
        notes: 'All 5 streetlights repaired and tested. Uploaded verification photos.',
        photoUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
        timestamp: new Date('2024-11-24T15:00:00')
      },
      {
        id: 'UPD-007',
        reportId: 'RPT-2024-002',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'resolved',
        notes: 'Work verified and approved. Issue resolved.',
        timestamp: new Date('2024-11-24T16:30:00')
      }
    ]
  },
  {
    id: 'RPT-2024-003',
    userId: 'CIT-003',
    userName: 'Carlos Mendoza',
    userBarangay: 'Barangay Fairview',
    categoryId: 'CAT-003',
    categoryName: 'Drainage',
    description: 'Severely clogged drainage causing flooding during rain. Water reaches knee-level depth.',
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800',
    latitude: 14.7204,
    longitude: 121.0584,
    address: 'Regalado Avenue, Barangay Fairview, Quezon City',
    status: 'pending',
    createdAt: new Date('2024-11-28T06:15:00'),
    updatedAt: new Date('2024-11-28T06:15:00'),
    updates: []
  },
  {
    id: 'RPT-2024-004',
    userId: 'CIT-001',
    userName: 'Juan Dela Cruz',
    userBarangay: 'Barangay Commonwealth',
    categoryId: 'CAT-005',
    categoryName: 'Garbage',
    description: 'Uncollected garbage accumulating for over a week. Strong odor and attracting pests.',
    photoUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800',
    latitude: 14.6760,
    longitude: 121.0437,
    address: 'Tandang Sora Avenue, Barangay Commonwealth, Quezon City',
    status: 'validated',
    createdAt: new Date('2024-11-27T07:30:00'),
    updatedAt: new Date('2024-11-27T15:00:00'),
    updates: [
      {
        id: 'UPD-008',
        reportId: 'RPT-2024-004',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'validated',
        notes: 'Validated. Coordinating with sanitation department for immediate collection.',
        timestamp: new Date('2024-11-27T15:00:00')
      }
    ]
  },
  {
    id: 'RPT-2024-005',
    userId: 'CIT-004',
    userName: 'Lisa Morales',
    userBarangay: 'Barangay Cubao',
    categoryId: 'CAT-007',
    categoryName: 'Traffic Sign',
    description: 'Traffic light at major intersection not working. Causing severe congestion and near-miss accidents.',
    photoUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800',
    latitude: 14.6191,
    longitude: 121.0520,
    address: 'EDSA corner Aurora Boulevard, Barangay Cubao, Quezon City',
    status: 'assigned',
    createdAt: new Date('2024-11-26T16:20:00'),
    updatedAt: new Date('2024-11-27T08:30:00'),
    updates: [
      {
        id: 'UPD-009',
        reportId: 'RPT-2024-005',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'validated',
        notes: 'Critical traffic safety issue. High priority.',
        timestamp: new Date('2024-11-26T17:00:00')
      },
      {
        id: 'UPD-010',
        reportId: 'RPT-2024-005',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'assigned',
        notes: 'Assigned to traffic management team. Deploy traffic enforcers immediately.',
        timestamp: new Date('2024-11-27T08:30:00')
      }
    ]
  },
  {
    id: 'RPT-2024-006',
    userId: 'CIT-002',
    userName: 'Ana Garcia',
    userBarangay: 'Barangay Project 6',
    categoryId: 'CAT-006',
    categoryName: 'Sidewalk',
    description: 'Broken sidewalk slabs creating tripping hazard. Several pedestrians have already stumbled. Elderly residents are avoiding this path.',
    photoUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
    latitude: 14.6298,
    longitude: 121.0486,
    address: 'N. Domingo Street, Barangay Project 6, Quezon City',
    status: 'for-review',
    createdAt: new Date('2024-11-23T09:15:00'),
    updatedAt: new Date('2024-11-28T15:45:00'),
    updates: [
      {
        id: 'UPD-011',
        reportId: 'RPT-2024-006',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'validated',
        notes: 'Report validated. Safety hazard confirmed. Multiple broken slabs need replacement.',
        timestamp: new Date('2024-11-23T11:00:00')
      },
      {
        id: 'UPD-012',
        reportId: 'RPT-2024-006',
        userId: 'STAFF-001',
        userName: 'Maria Santos',
        userRole: 'staff',
        status: 'assigned',
        notes: 'Assigned to Jose Cruz. Please coordinate with barangay for pedestrian rerouting during repair.',
        timestamp: new Date('2024-11-23T14:00:00')
      },
      {
        id: 'UPD-013',
        reportId: 'RPT-2024-006',
        userId: 'WORK-002',
        userName: 'Jose Cruz',
        userRole: 'worker',
        status: 'in-progress',
        notes: 'Started repair work. Removed broken slabs. Preparing new concrete.',
        timestamp: new Date('2024-11-26T08:00:00')
      },
      {
        id: 'UPD-014',
        reportId: 'RPT-2024-006',
        userId: 'WORK-002',
        userName: 'Jose Cruz',
        userRole: 'worker',
        status: 'for-review',
        notes: 'Work completed. All 8 broken slabs replaced and leveled. Uploaded before/after photos for verification.',
        photoUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
        timestamp: new Date('2024-11-28T15:45:00')
      }
    ]
  }
];

// Mock Assignments
export const mockAssignments: Assignment[] = [
  {
    id: 'ASG-001',
    reportId: 'RPT-2024-001',
    staffId: 'STAFF-001',
    staffName: 'Maria Santos',
    workerId: 'WORK-001',
    workerName: 'Pedro Reyes',
    instructions: 'High priority road repair. Secure area and complete within 48 hours. Coordinate with traffic management.',
    dateAssigned: new Date('2024-11-25T11:00:00'),
    estimatedCompletion: new Date('2024-11-27T17:00:00'),
    status: 'in-progress'
  },
  {
    id: 'ASG-002',
    reportId: 'RPT-2024-002',
    staffId: 'STAFF-001',
    staffName: 'Maria Santos',
    workerId: 'WORK-001',
    workerName: 'Pedro Reyes',
    instructions: 'Repair 5 streetlights on Batasan Road. Test all repairs before marking complete.',
    dateAssigned: new Date('2024-11-21T10:00:00'),
    estimatedCompletion: new Date('2024-11-24T17:00:00'),
    status: 'completed'
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'NOT-001',
    userId: 'CIT-001',
    reportId: 'RPT-2024-001',
    title: 'Report In Progress',
    message: 'Your report #RPT-2024-001 is now being worked on by our field team.',
    type: 'info',
    read: false,
    timestamp: new Date('2024-11-27T14:20:00'),
    link: '/citizen/myreports/RPT-2024-001'
  },
  {
    id: 'NOT-002',
    userId: 'CIT-002',
    reportId: 'RPT-2024-002',
    title: 'Report Resolved',
    message: 'Your report #RPT-2024-002 has been successfully resolved. Thank you for helping improve Quezon City!',
    type: 'success',
    read: false,
    timestamp: new Date('2024-11-24T16:30:00'),
    link: '/citizen/myreports/RPT-2024-002'
  },
  {
    id: 'NOT-003',
    userId: 'WORK-001',
    reportId: 'RPT-2024-001',
    title: 'New Task Assigned',
    message: 'You have been assigned to work on report #RPT-2024-001 - Road Damage at Commonwealth Avenue.',
    type: 'warning',
    read: true,
    timestamp: new Date('2024-11-25T11:00:00'),
    link: '/worker/tasks/RPT-2024-001'
  }
];

// Mock Analytics
export const mockAnalytics: AnalyticsData = {
  totalReports: 534,
  pendingReports: 23,
  inProgressReports: 67,
  resolvedReports: 444,
  avgResponseTime: 2.3,
  avgResolutionTime: 5.7,
  reportsByCategory: [
    { category: 'Road Damage', count: 145, color: '#CE1126' },
    { category: 'Streetlight', count: 89, color: '#FCD116' },
    { category: 'Drainage', count: 102, color: '#0038A8' },
    { category: 'Flooding', count: 67, color: '#17a2b8' },
    { category: 'Garbage', count: 87, color: '#28a745' },
    { category: 'Sidewalk', count: 23, color: '#6c757d' },
    { category: 'Traffic Sign', count: 15, color: '#ffc107' },
    { category: 'Other', count: 6, color: '#333333' }
  ],
  reportsByBarangay: [
    { barangay: 'Commonwealth', count: 89 },
    { barangay: 'Batasan Hills', count: 76 },
    { barangay: 'Fairview', count: 65 },
    { barangay: 'Novaliches', count: 58 },
    { barangay: 'Cubao', count: 54 },
    { barangay: 'Project 6', count: 42 },
    { barangay: 'Kamuning', count: 38 },
    { barangay: 'Bagong Pag-asa', count: 35 },
    { barangay: 'Diliman', count: 33 },
    { barangay: 'Libis', count: 44 }
  ],
  monthlyTrends: [
    { month: 'Jun', submitted: 78, resolved: 71 },
    { month: 'Jul', submitted: 95, resolved: 88 },
    { month: 'Aug', submitted: 112, resolved: 105 },
    { month: 'Sep', submitted: 88, resolved: 82 },
    { month: 'Oct', submitted: 134, resolved: 120 },
    { month: 'Nov', submitted: 167, resolved: 145 }
  ],
  reportsByStatus: [
    { status: 'Pending', count: 23, color: '#ffc107' },
    { status: 'Validated', count: 12, color: '#17a2b8' },
    { status: 'Assigned', count: 18, color: '#0038A8' },
    { status: 'In Progress', count: 67, color: '#FCD116' },
    { status: 'For Review', count: 14, color: '#CE1126' },
    { status: 'Resolved', count: 400, color: '#28a745' }
  ],
  workerPerformance: [
    { name: 'Pedro Reyes', completed: 87, pending: 3 },
    { name: 'Carlos Santos', completed: 65, pending: 5 },
    { name: 'Anna Cruz', completed: 54, pending: 2 },
    { name: 'Jose Garcia', completed: 48, pending: 4 },
    { name: 'Maria Lopez', completed: 42, pending: 1 }
  ]
};

// Mock System Logs
export const mockSystemLogs: SystemLog[] = [
  {
    id: 'LOG-001',
    userId: 'ADMIN-001',
    userName: 'Administrator',
    action: 'User Created',
    details: 'Created new staff account for Maria Santos',
    timestamp: new Date('2024-11-28T09:15:00'),
    ipAddress: '192.168.1.100'
  },
  {
    id: 'LOG-002',
    userId: 'STAFF-001',
    userName: 'Maria Santos',
    action: 'Report Validated',
    details: 'Validated report RPT-2024-003',
    timestamp: new Date('2024-11-28T09:30:00'),
    ipAddress: '192.168.1.105'
  },
  {
    id: 'LOG-003',
    userId: 'WORK-001',
    userName: 'Pedro Reyes',
    action: 'Status Update',
    details: 'Updated RPT-2024-001 to In Progress',
    timestamp: new Date('2024-11-27T14:20:00'),
    ipAddress: '192.168.1.110'
  }
];

export const barangays = [
  'Alicia', 'Amihan', 'Apolonio Samson', 'Aurora', 'Baesa',
  'Bagbag', 'Bagong Lipunan ng Crame', 'Bagong Pag-asa', 'Bagong Silangan',
  'Bahay Toro', 'Balingasa', 'Batasan Hills', 'Blue Ridge A', 'Blue Ridge B',
  'Commonwealth', 'Culiat', 'Cubao', 'Diliman', 'Fairview', 'Kamuning',
  'Libis', 'Novaliches', 'Project 6', 'Teachers Village'
];

export const mockWorkers: User[] = [
  mockWorker,
  {
    id: 'WORK-002',
    name: 'Carlos Santos',
    email: 'carlos.santos@qc.gov.ph',
    role: 'worker',
    department: 'Field Operations',
    status: 'active',
    dateCreated: new Date('2023-09-15'),
    phoneNumber: '+63 917 567 8901'
  },
  {
    id: 'WORK-003',
    name: 'Anna Cruz',
    email: 'anna.cruz@qc.gov.ph',
    role: 'worker',
    department: 'Field Operations',
    status: 'active',
    dateCreated: new Date('2023-10-05'),
    phoneNumber: '+63 917 678 9012'
  }
];

export const mockStaffUsers: User[] = [
  mockStaff,
  {
    id: 'STAFF-002',
    name: 'Roberto Tan',
    email: 'roberto.tan@qc.gov.ph',
    role: 'staff',
    department: 'Traffic Management',
    status: 'active',
    dateCreated: new Date('2023-07-20'),
    phoneNumber: '+63 917 789 0123'
  }
];