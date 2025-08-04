'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  Users
} from 'lucide-react';

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'agenda'>('month');

  const events = [
    {
      id: 1,
      title: 'Cours de Mathématiques',
      type: 'course',
      startTime: '08:00',
      endTime: '10:00',
      date: '2024-03-15',
      location: 'Salle 101',
      participants: 28,
      teacher: 'Prof. Martin'
    },
    {
      id: 2,
      title: 'Réunion Parents-Professeurs',
      type: 'meeting',
      startTime: '18:00',
      endTime: '20:00',
      date: '2024-03-18',
      location: 'Amphithéâtre',
      participants: 150,
      teacher: 'Équipe Pédagogique'
    },
    {
      id: 3,
      title: 'Contrôle de Physique',
      type: 'exam',
      startTime: '14:00',
      endTime: '16:00',
      date: '2024-03-20',
      location: 'Salle 205',
      participants: 24,
      teacher: 'Prof. Durand'
    },
    {
      id: 4,
      title: 'Sortie Éducative - Musée',
      type: 'trip',
      startTime: '09:00',
      endTime: '17:00',
      date: '2024-03-22',
      location: 'Musée des Sciences',
      participants: 45,
      teacher: 'Prof. Lambert'
    },
    {
      id: 5,
      title: 'Remise des Diplômes',
      type: 'ceremony',
      startTime: '10:00',
      endTime: '12:00',
      date: '2024-03-25',
      location: 'Grand Amphithéâtre',
      participants: 200,
      teacher: 'Direction'
    }
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'course': return 'bg-blue-100 text-blue-800';
      case 'exam': return 'bg-red-100 text-red-800';
      case 'meeting': return 'bg-green-100 text-green-800';
      case 'trip': return 'bg-purple-100 text-purple-800';
      case 'ceremony': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventTypeLabel = (type: string) => {
    switch (type) {
      case 'course': return 'Cours';
      case 'exam': return 'Examen';
      case 'meeting': return 'Réunion';
      case 'trip': return 'Sortie';
      case 'ceremony': return 'Cérémonie';
      default: return 'Événement';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(currentDate.getMonth() - 1);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  // Générer les jours du mois
  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Jours du mois précédent
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Jours du mois courant
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${(currentDate.getMonth() + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  const upcomingEvents = events
    .filter(event => new Date(event.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendrier Scolaire</h1>
          <p className="text-gray-600 mt-2">Planifiez et visualisez les événements</p>
        </div>
        <div className="flex space-x-3">
          <div className="flex border rounded-lg">
            <Button 
              variant={view === 'month' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setView('month')}
            >
              Mois
            </Button>
            <Button 
              variant={view === 'week' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setView('week')}
            >
              Semaine
            </Button>
            <Button 
              variant={view === 'agenda' ? 'default' : 'ghost'} 
              size="sm"
              onClick={() => setView('agenda')}
            >
              Agenda
            </Button>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouvel Événement
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl capitalize">
                  {formatDate(currentDate)}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigateMonth('prev')}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setCurrentDate(new Date())}
                  >
                    Aujourd'hui
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => navigateMonth('next')}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {view === 'month' && (
                <div className="grid grid-cols-7 gap-1">
                  {/* En-têtes des jours */}
                  {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-medium text-gray-600 border-b">
                      {day}
                    </div>
                  ))}
                  
                  {/* Jours du mois */}
                  {getDaysInMonth().map((day, index) => {
                    const dayEvents = day ? getEventsForDate(day) : [];
                    const isToday = day && 
                      new Date().getDate() === day && 
                      new Date().getMonth() === currentDate.getMonth() &&
                      new Date().getFullYear() === currentDate.getFullYear();
                    
                    return (
                      <div 
                        key={index} 
                        className={`min-h-[80px] p-1 border border-gray-200 ${
                          day ? 'bg-white hover:bg-gray-50' : 'bg-gray-50'
                        } ${isToday ? 'bg-blue-50 border-blue-300' : ''}`}
                      >
                        {day && (
                          <>
                            <div className={`text-sm font-medium mb-1 ${
                              isToday ? 'text-blue-600' : 'text-gray-900'
                            }`}>
                              {day}
                            </div>
                            <div className="space-y-1">
                              {dayEvents.slice(0, 2).map((event) => (
                                <div 
                                  key={event.id}
                                  className="text-xs p-1 rounded truncate"
                                  style={{ backgroundColor: '#e0f2fe' }}
                                >
                                  {event.startTime} {event.title}
                                </div>
                              ))}
                              {dayEvents.length > 2 && (
                                <div className="text-xs text-gray-500">
                                  +{dayEvents.length - 2} autres
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {view === 'agenda' && (
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="text-center min-w-[60px]">
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric' })}
                        </div>
                        <div className="text-xs text-gray-600">
                          {new Date(event.date).toLocaleDateString('fr-FR', { month: 'short' })}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-gray-900">{event.title}</h4>
                          <Badge className={getEventTypeColor(event.type)}>
                            {getEventTypeLabel(event.type)}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {event.startTime} - {event.endTime}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {event.location}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {event.participants} participants
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{event.teacher}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Événements à Venir
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-gray-900 truncate">
                        {event.title}
                      </h4>
                      <Badge className={getEventTypeColor(event.type)} size="sm">
                        {getEventTypeLabel(event.type)}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600 space-y-1">
                      <p className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(event.date).toLocaleDateString('fr-FR')}
                      </p>
                      <p className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {event.startTime} - {event.endTime}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Statistiques</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div>
                <div className="text-2xl font-bold text-blue-600">18</div>
                <p className="text-sm text-gray-600">Cours cette semaine</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">5</div>
                <p className="text-sm text-gray-600">Événements à venir</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">3</div>
                <p className="text-sm text-gray-600">Examens prévus</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}