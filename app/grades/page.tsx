'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import GradesManagement from '@/components/grades/GradesManagement';

export default function GradesPage() {
  return (
    <DashboardLayout>
      <GradesManagement />
    </DashboardLayout>
  );
}