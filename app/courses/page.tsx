'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import CoursesManagement from '@/components/courses/CoursesManagement';

export default function CoursesPage() {
  return (
    <DashboardLayout>
      <CoursesManagement />
    </DashboardLayout>
  );
}