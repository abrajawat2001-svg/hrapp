export type UserRole = 'Employee' | 'Manager' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  photoUrl: string;
}

export type LeaveType = 'Casual' | 'Sick' | 'Earned';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  userDepartment: string;
  leaveType: LeaveType;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: LeaveStatus;
  appliedAt: Date;
}

export interface Attendance {
  id: string;
  userId: string;
  checkInTime: Date;
  location?: { latitude: number; longitude: number };
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  postedBy: string;
  postedAt: Date;
}
