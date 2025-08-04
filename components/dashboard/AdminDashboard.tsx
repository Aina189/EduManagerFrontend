'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  TrendingUp, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    { title: 'Total Étudiants', value: '1,247', icon: Users, trend: '+12%', color: 'text-blue-600' },
    { title: 'Professeurs', value: '89', icon: GraduationCap, trend: '+3%', color: 'text-green-600' },
    { title: 'Cours Actifs', value: '156', icon: BookOpen, trend: '+8%', color: 'text-purple-600' },
    { title: 'Taux de Réussite', value: '87%', icon: TrendingUp, trend: '+5%', color: 'text-orange-600' },
  ];

  const recentActivities = [
    { type: 'success', message: 'Nouveau cours de Mathématiques créé', time: 'Il y a 2h' },
    { type: 'warning', message: '5 étudiants en attente d\'approbation', time: 'Il y a 4h' },
    { type: 'info', message: 'Rapport mensuel généré', time: 'Il y a 6h' },
    { type: 'success', message: '12 nouveaux étudiants inscrits', time: 'Hier' },
  ];

  const upcomingEvents = [
    { title: 'Conseil d\'administration', date: '15 Mars', time: '14:00' },
    { title: 'Remise des diplômes', date: '20 Mars', time: '10:00' },
    { title: 'Réunion parents-professeurs', date: '25 Mars', time: '18:00' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case 'info': return <Clock className="h-4 w-4 text-blue-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Administrateur</h1>
        <p className="text-gray-600 mt-2">Aperçu général de l'établissement scolaire</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {stat.trend} ce mois
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Activités Récentes</CardTitle>
            <CardDescription>
              Dernières actions dans le système
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.message}
                    </p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Événements à Venir
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-gray-900">{event.title}</h4>
                  <p className="text-sm text-gray-600">{event.date} à {event.time}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Voir tous les événements
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance par Niveau</CardTitle>
            <CardDescription>
              Taux de réussite par classe
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { level: 'Terminale', rate: 92, students: 156 },
              { level: 'Première', rate: 88, students: 189 },
              { level: 'Seconde', rate: 85, students: 203 },
              { level: 'Troisième', rate: 83, students: 167 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.level}</span>
                  <span className="text-gray-600">{item.rate}% ({item.students} étudiants)</span>
                </div>
                <Progress value={item.rate} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions Rapides</CardTitle>
            <CardDescription>
              Raccourcis vers les fonctions principales
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button className="h-20 flex flex-col">
              <Users className="h-6 w-6 mb-2" />
              Gérer Étudiants
            </Button>
            <Button variant="outline" className="h-20 flex flex-col">
              <GraduationCap className="h-6 w-6 mb-2" />
              Gérer Professeurs
            </Button>
            <Button variant="outline" className="h-20 flex flex-col">
              <BookOpen className="h-6 w-6 mb-2" />
              Créer Cours
            </Button>
            <Button variant="outline" className="h-20 flex flex-col">
              <Calendar className="h-6 w-6 mb-2" />
              Planifier Événement
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}