'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Users, 
  Clock, 
  Calendar,
  FileText,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export default function TeacherDashboard() {
  const myCourses = [
    { name: 'Mathématiques Terminale S', students: 28, progress: 75, nextClass: 'Aujourd\'hui 14:00' },
    { name: 'Algèbre Première S', students: 24, progress: 60, nextClass: 'Demain 10:00' },
    { name: 'Géométrie Seconde', students: 32, progress: 45, nextClass: 'Vendredi 09:00' },
  ];

  const pendingTasks = [
    { task: 'Corriger les devoirs de Terminale S', priority: 'high', dueDate: 'Aujourd\'hui' },
    { task: 'Préparer le cours sur les dérivées', priority: 'medium', dueDate: 'Demain' },
    { task: 'Saisir les notes du contrôle', priority: 'high', dueDate: 'Vendredi' },
    { task: 'Réunion avec les parents d\'élèves', priority: 'low', dueDate: 'Lundi prochain' },
  ];

  const recentSubmissions = [
    { student: 'Marie Dubois', assignment: 'Devoir Mathématiques #3', submitted: 'Il y a 2h', status: 'pending' },
    { student: 'Jean Martin', assignment: 'Exercices Algèbre', submitted: 'Il y a 4h', status: 'pending' },
    { student: 'Sarah Durand', assignment: 'Contrôle Géométrie', submitted: 'Hier', status: 'graded' },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Urgent';
      case 'medium': return 'Moyen';
      case 'low': return 'Faible';
      default: return 'Normal';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Professeur</h1>
        <p className="text-gray-600 mt-2">Gérez vos cours et suivez vos étudiants</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Mes Cours
            </CardTitle>
            <BookOpen className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-600">Cours actifs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Étudiants Total
            </CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84</div>
            <p className="text-xs text-gray-600">Tous niveaux</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Devoirs à Corriger
            </CardTitle>
            <FileText className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-gray-600">En attente</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Prochains Cours
            </CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-gray-600">Aujourd'hui</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Courses */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Mes Cours</CardTitle>
            <CardDescription>
              Aperçu de vos cours et prochaines séances
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myCourses.map((course, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-gray-900">{course.name}</h4>
                    <Badge variant="outline">{course.students} étudiants</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Progression du programme</span>
                      <span>{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-sm text-gray-600 flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Prochain cours: {course.nextClass}
                    </span>
                    <Button size="sm" variant="outline">Gérer</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Tâches en Attente</CardTitle>
            <CardDescription>
              Vos prochaines échéances
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pendingTasks.map((item, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-medium text-gray-900">{item.task}</p>
                    <Badge className={getPriorityColor(item.priority)}>
                      {getPriorityLabel(item.priority)}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600">Échéance: {item.dueDate}</p>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="outline">
              Voir toutes les tâches
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <CardTitle>Soumissions Récentes</CardTitle>
          <CardDescription>
            Derniers devoirs remis par vos étudiants
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentSubmissions.map((submission, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  {submission.status === 'pending' ? (
                    <AlertCircle className="h-5 w-5 text-orange-500" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{submission.student}</p>
                    <p className="text-sm text-gray-600">{submission.assignment}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{submission.submitted}</p>
                  <Badge variant={submission.status === 'pending' ? 'secondary' : 'default'}>
                    {submission.status === 'pending' ? 'À corriger' : 'Corrigé'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}