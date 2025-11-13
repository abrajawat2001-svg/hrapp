import type { User, LeaveRequest, Attendance, Announcement, UserRole } from './types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Alex Doe',
    email: 'alex.doe@example.com',
    role: 'Employee',
    department: 'Engineering',
    photoUrl: 'https://picsum.photos/seed/user1/200/200',
  },
  {
    id: 'user-2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'Manager',
    department: 'Engineering',
    photoUrl: 'https://picsum.photos/seed/user2/200/200',
  },
  {
    id: 'user-3',
    name: 'Sam Wilson',
    email: 'sam.wilson@example.com',
    role: 'Admin',
    department: 'HR',
    photoUrl: 'https://picsum.photos/seed/user3/200/200',
  },
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 'leave-1',
    userId: 'user-1',
    userName: 'Alex Doe',
    userDepartment: 'Engineering',
    leaveType: 'Casual',
    startDate: new Date('2024-08-10'),
    endDate: new Date('2024-08-12'),
    reason: 'Family event.',
    status: 'Approved',
    appliedAt: new Date('2024-07-20'),
  },
  {
    id: 'leave-2',
    userId: 'user-1',
    userName: 'Alex Doe',
    userDepartment: 'Engineering',
    leaveType: 'Sick',
    startDate: new Date('2024-09-01'),
    endDate: new Date('2024-09-01'),
    reason: 'Feeling unwell.',
    status: 'Pending',
    appliedAt: new Date('2024-08-31'),
  },
  {
    id: 'leave-3',
    userId: 'user-2',
    userName: 'Jane Smith',
    userDepartment: 'Engineering',
    leaveType: 'Earned',
    startDate: new Date('2024-09-15'),
    endDate: new Date('2024-09-20'),
    reason: 'Vacation',
    status: 'Approved',
    appliedAt: new Date('2024-08-01'),
  },
  {
    id: 'leave-4',
    userId: 'user-1',
    userName: 'Alex Doe',
    userDepartment: 'Engineering',
    leaveType: 'Casual',
    startDate: new Date('2023-12-24'),
    endDate: new Date('2023-12-26'),
    reason: 'Holiday break.',
    status: 'Rejected',
    appliedAt: new Date('2023-12-01'),
  },
];

export const mockAttendance: Attendance[] = [
  {
    id: 'att-1',
    userId: 'user-1',
    checkInTime: new Date(new Date().setDate(new Date().getDate() - 1)),
    location: { latitude: 34.0522, longitude: -118.2437 },
  },
  {
    id: 'att-2',
    userId: 'user-1',
    checkInTime: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
  {
    id: 'att-3',
    userId: 'user-2',
    checkInTime: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
];

export const mockAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    title: 'New Company Policy on Remote Work',
    body: 'We are excited to announce a new flexible remote work policy. Please refer to the HR portal for more details.',
    postedBy: 'Sam Wilson',
    postedAt: new Date('2024-08-01T10:00:00Z'),
  },
  {
    id: 'ann-2',
    title: 'Quarterly All-Hands Meeting',
    body: 'The Q3 all-hands meeting is scheduled for September 15th at 2:00 PM. A calendar invite has been sent to all employees.',
    postedBy: 'Jane Smith',
    postedAt: new Date('2024-07-28T14:30:00Z'),
  },
  {
    id: 'ann-3',
    title: 'Office Renovation Update',
    body: 'The renovation of the 3rd floor will commence next Monday. Please be mindful of the construction crew and any temporary access changes.',
    postedBy: 'Sam Wilson',
    postedAt: new Date('2024-07-25T09:00:00Z'),
  },
];

// Mock current user - switch role to test RBAC
export const mockCurrentUser: User = mockUsers[0]; // Change index to 1 for Manager, 2 for Admin
