'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  Plus, 
  BookOpen,
  Users,
  Clock,
  Calendar,
  Edit,
  MoreHorizontal
} from 'lucide-react';

export default function CoursesManagement() {
  const [searchTerm, setSearchTerm] = useState('');

  const courses = [
    {
      id: 1,
      name: 'Mathématiques Avancées',
      description: 'Cours de mathématiques pour Terminale S',
      teacher: 'Prof. Martin',
      teacherInitials: 'PM',
      level: 'Terminale S',
      students: 28,
      duration: '2h',
      schedule: 'Lun-Mer-Ven 10:00',
      progress: 75,
      status: 'active',
      startDate: '2024-09-01',
      endDate: '2024-06-30'
    },
    {
      id: 2,
      name: 'Physique Quantique',
      description: 'Introduction à la physique quantique',
      teacher: 'Prof. Durand',
      teacherInitials: 'PD',
      level: 'Terminale S',
      students: 24,
      duration: '2h',
      schedule: 'Mar-Jeu 14:00',
      progress: 60,
      status: 'active',
      startDate: '2024-09-01',
      endDate: '2024-06-30'
    },
    {
      id: 3,
      name: 'Littérature Française',
      description: 'Étude des grands auteurs français',
      teacher: 'Prof. Moreau',
      teacherInitials: 'PM',
      level: 'Première L',
      students: 32,
      duration: '3h',
      schedule: 'Lun-Jeu 09:00',
      progress: 45,
      status: 'active',
      startDate: '2024-09-01',
      endDate: '2024-06-30'
    },
    {
      id: 4,
      name: 'Histoire Contemporaine',
      description: 'Histoire du XXe siècle',
      teacher: 'Prof. Lambert',
      teacherInitials: 'PL',
      level: 'Terminale ES',
      students: 26,
      duration: '2h',
      schedule: 'Mar-Ven 11:00',
      progress: 30,
      status: 'draft',
      startDate: '2024-09-01',
      endDate: '2024-06-30'
    }
  ];

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.teacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.level.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Actif</Badge>;
      case 'draft':
        return <Badge variant="secondary">Brouillon</Badge>;
      case 'completed':
        return <Badge className="bg-blue-100 text-blue-800">Terminé</Badge>;
      default:
        return <Badge variant="secondary">Inconnu</Badge>;
    }
  };

  const getLevelColor = (level: string) => {
    if (level.includes('Terminale')) return 'bg-red-100 text-red-800';
    if (level.includes('Première')) return 'bg-orange-100 text-orange-800';
    if (level.includes('Seconde')) return 'bg-blue-100 text-blue-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Cours</h1>
          <p className="text-gray-600 mt-2">Créez et gérez les cours de votre établissement</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nouveau Cours
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Cours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-green-600">+8 ce mois</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Cours Actifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-gray-600">91% du total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Étudiants Inscrits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,456</div>
            <p className="text-xs text-green-600">+127 ce mois</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Taux de Completion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-green-600">+5% ce semestre</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher un cours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-lg">{course.name}</CardTitle>
                  </div>
                  <CardDescription className="text-sm mb-3">
                    {course.description}
                  </CardDescription>
                  <div className="flex items-center space-x-4">
                    <Badge className={getLevelColor(course.level)}>
                      {course.level}
                    </Badge>
                    {getStatusBadge(course.status)}
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Teacher Info */}
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-gray-600 text-white text-sm">
                    {course.teacherInitials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-gray-900">{course.teacher}</p>
                  <p className="text-xs text-gray-600">Professeur</p>
                </div>
              </div>

              {/* Course Stats */}
              <div className="grid grid-cols-3 gap-4 py-3 border-t border-b">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Users className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold">{course.students}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Étudiants</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Clock className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold">{course.duration}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Durée</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Calendar className="h-4 w-4 text-gray-600" />
                    <span className="text-sm font-semibold">{course.progress}%</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">Progression</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progression du cours</span>
                  <span className="font-medium">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>

              {/* Schedule */}
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>Planning: {course.schedule}</span>
              </div>

              {/* Actions */}
              <div className="flex justify-between pt-3">
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-1" />
                  Modifier
                </Button>
                <Button size="sm">
                  Voir Détails
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}