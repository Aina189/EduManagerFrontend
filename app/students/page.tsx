'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import StudentsManagement from '@/components/students/StudentsManagement';

export default function StudentsPage() {
  return (
    <DashboardLayout>
      <StudentsManagement />
    </DashboardLayout>
  );
}