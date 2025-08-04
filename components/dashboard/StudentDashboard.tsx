'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Clock, 
  Calendar,
  FileText,
  Award,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export default function StudentDashboard() {
  const enrolledCourses = [
    { name: 'Mathématiques', teacher: 'Prof. Martin', progress: 78, grade: 'A-', nextAssignment: 'Devoir #4 - 18 Mars' },
    { name: 'Physique', teacher: 'Prof. Durand', progress: 65, grade: 'B+', nextAssignment: 'TP Optique - 20 Mars' },
    { name: 'Français', teacher: 'Prof. Moreau', progress: 82, grade: 'A', nextAssignment: 'Dissertation - 22 Mars' },
    { name: 'Anglais', teacher: 'Prof. Smith', progress: 71, grade: 'B', nextAssignment: 'Oral - 25 Mars' },
  ];

  const upcomingAssignments = [
    { title: 'Devoir Mathématiques #4', course: 'Mathématiques', dueDate: '18 Mars', priority: 'high' },
    { title: 'TP Optique', course: 'Physique', dueDate: '20 Mars', priority: 'medium' },
    { title: 'Dissertation Français', course: 'Français', dueDate: '22 Mars', priority: 'medium' },
    { title: 'Présentation Anglais', course: 'Anglais', dueDate: '25 Mars', priority: 'low' },
  ];

  const recentGrades = [
    { course: 'Mathématiques', assignment: 'Contrôle #3', grade: '16/20', date: '10 Mars' },
    { course: 'Physique', assignment: 'TP Mécanique', grade: '14/20', date: '08 Mars' },
    { course: 'Français', assignment: 'Commentaire', grade: '17/20', date: '05 Mars' },
  ];

  const weekSchedule = [
    { day: 'Lundi', courses: ['Mathématiques 08:00', 'Physique 10:00', 'Français 14:00'] },
    { day: 'Mardi', courses: ['Anglais 09:00', 'Mathématiques 11:00', 'Histoire 15:00'] },
    { day: 'Mercredi', courses: ['Physique 08:00', 'Français 10:00'] },
    { day: 'Jeudi', courses: ['Mathématiques 09:00', 'Anglais 14:00', 'Sport 16:00'] },
    { day: 'Vendredi', courses: ['Histoire 08:00', 'Physique 10:00', 'Français 14:00'] },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getGradeColor = (grade: string) => {
    const numGrade = parseFloat(grade.split('/')[0]);
    if (numGrade >= 16) return 'text-green-600';
    if (numGrade >= 12) return 'text-blue-600';
    if (numGrade >= 10) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mon Espace Étudiant</h1>
        <p className="text-gray-600 mt-2">Suivez votre progression académique</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Cours Inscrits
            </CardTitle>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-gray-600">Ce semestre</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Moyenne Générale
            </CardTitle>
            <Award className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15.2/20</div>
            <p className="text-xs text-green-600 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              +0.5 ce mois
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Devoirs à Rendre
            </CardTitle>
            <FileText className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-gray-600">Cette semaine</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Progression
            </CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">74%</div>
            <p className="text-xs text-gray-600">Semestre</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrolled Courses */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Mes Cours</CardTitle>
            <CardDescription>
              Progression dans vos matières
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {enrolledCourses.map((course, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium text-gray-900">{course.name}</h4>
                      <p className="text-sm text-gray-600">{course.teacher}</p>
                    </div>
                    <Badge variant="outline" className="text-lg font-semibold">
                      {course.grade}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Progression</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm text-gray-600">
                      <AlertCircle className="h-4 w-4 inline mr-1" />
                      Prochain devoir: {course.nextAssignment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assignments */}
        <Card>
          <CardHeader>
            <CardTitle>Devoirs à Rendre</CardTitle>
            <CardDescription>
              Vos prochaines échéances
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingAssignments.map((assignment, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-medium text-gray-900">{assignment.title}</h4>
                    <Badge className={getPriorityColor(assignment.priority)+"sm"}>
                      {assignment.priority === 'high' ? 'Urgent' : assignment.priority === 'medium' ? 'Moyen' : 'Normal'}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{assignment.course}</p>
                  <p className="text-xs text-gray-600">Échéance: {assignment.dueDate}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle>Notes Récentes</CardTitle>
            <CardDescription>
              Vos dernières évaluations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGrades.map((grade, index) => (
                <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{grade.assignment}</h4>
                    <p className="text-sm text-gray-600">{grade.course}</p>
                    <p className="text-xs text-gray-500">{grade.date}</p>
                  </div>
                  <div className={`text-xl font-bold ${getGradeColor(grade.grade)}`}>
                    {grade.grade}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Voir toutes les notes
            </Button>
          </CardContent>
        </Card>

        {/* Week Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Planning de la Semaine
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weekSchedule.map((day, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-gray-900 mb-1">{day.day}</h4>
                  <div className="space-y-1">
                    {day.courses.map((course, courseIndex) => (
                      <p key={courseIndex} className="text-sm text-gray-600">{course}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}