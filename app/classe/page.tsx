"use client"

import { ClassroomManagement } from '@/components/classe/classRoomManagement'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { Teacher } from '@/type';
import React, { useState } from 'react'

const ClassesPage = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([
      {
        id: "1",
        firstName: "Marie",
        lastName: "Dupont",
        email: "marie.dupont@example.com",
        phone: "01 23 45 67 89",
        subject: "Mathématiques",
        hireDate: "2020-09-01"
      },
      {
        id: "2",
        firstName: "Pierre",
        lastName: "Martin",
        email: "pierre.martin@example.com",
        phone: "01 98 76 54 32",
        subject: "Sciences",
        hireDate: "2019-09-01"
      },
      {
        id: "3",
        firstName: "Sophie",
        lastName: "Bernard",
        email: "sophie.bernard@example.com",
        phone: "01 11 22 33 44",
        subject: "Français",
        hireDate: "2021-09-01"
      }
    ]);

  return (
    <DashboardLayout>
        <ClassroomManagement teachers={teachers}/>
    </DashboardLayout>
  )
}

export default ClassesPage