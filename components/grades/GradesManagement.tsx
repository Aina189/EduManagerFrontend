'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  Plus, 
  Filter,
  TrendingUp,
  TrendingDown,
  Award,
  BarChart3,
  Download
} from 'lucide-react';

export default function GradesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');

  const grades = [
    {
      id: 1,
      studentName: 'Marie Dubois',
      course: 'Mathématiques',
      assignment: 'Contrôle #3 - Dérivées',
      grade: 16,
      maxGrade: 20,
      date: '2024-03-10',
      type: 'Contrôle',
      coefficient: 2,
      status: 'graded'
    },
    {
      id: 2,
      studentName: 'Jean Martin',
      course: 'Physique',
      assignment: 'TP Optique',
      grade: 14,
      maxGrade: 20,
      date: '2024-03-08',
      type: 'TP',
      coefficient: 1,
      status: 'graded'
    },
    {
      id: 3,
      studentName: 'Sarah Durand',
      course: 'Français',
      assignment: 'Commentaire Littéraire',
      grade: 17,
      maxGrade: 20,
      date: '2024-03-05',
      type: 'Devoir',
      coefficient: 2,
      status: 'graded'
    },
    {
      id: 4,
      studentName: 'Pierre Moreau',
      course: 'Mathématiques',
      assignment: 'Quiz Fonctions',
      grade: null,
      maxGrade: 20,
      date: '2024-03-12',
      type: 'Quiz',
      coefficient: 1,
      status: 'pending'
    }
  ];

  const courseStats = [
    { course: 'Mathématiques', average: 14.8, students: 156, trend: 'up', change: '+0.5' },
    { course: 'Physique', average: 13.2, students: 142, trend: 'down', change: '-0.3' },
    { course: 'Français', average: 15.6, students: 168, trend: 'up', change: '+0.8' },
    { course: 'Anglais', average: 14.1, students: 151, trend: 'up', change: '+0.2' }
  ];

  const filteredGrades = grades.filter(grade => {
    const matchesSearch = grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grade.assignment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCourse = selectedCourse === 'all' || grade.course === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  const getGradeColor = (grade: number | null, maxGrade: number) => {
    if (grade === null) return 'text-gray-400';
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-blue-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getGradeBadge = (grade: number | null, maxGrade: number) => {
    if (grade === null) return <Badge variant="secondary">En attente</Badge>;
    const percentage = (grade / maxGrade) * 100;
    if (percentage >= 80) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
    if (percentage >= 60) return <Badge className="bg-blue-100 text-blue-800">Bien</Badge>;
    if (percentage >= 40) return <Badge className="bg-orange-100 text-orange-800">Passable</Badge>;
    return <Badge className="bg-red-100 text-red-800">Insuffisant</Badge>;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Contrôle': return 'bg-red-100 text-red-800';
      case 'Devoir': return 'bg-blue-100 text-blue-800';
      case 'TP': return 'bg-green-100 text-green-800';
      case 'Quiz': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Notes</h1>
          <p className="text-gray-600 mt-2">Saisissez et consultez les notes des étudiants</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle Note
          </Button>
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {courseStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.course}
              </CardTitle>
              <div className="flex items-center space-x-1">
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
                <span className={`text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.average}/20</div>
              <p className="text-xs text-gray-600">{stat.students} étudiants</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="grades" className="space-y-6">
        <TabsList>
          <TabsTrigger value="grades">Notes Individuelles</TabsTrigger>
          <TabsTrigger value="analytics">Analyses</TabsTrigger>
          <TabsTrigger value="reports">Bulletins</TabsTrigger>
        </TabsList>

        <TabsContent value="grades" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Rechercher étudiant ou devoir..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filtrer par matière" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les matières</SelectItem>
                      <SelectItem value="Mathématiques">Mathématiques</SelectItem>
                      <SelectItem value="Physique">Physique</SelectItem>
                      <SelectItem value="Français">Français</SelectItem>
                      <SelectItem value="Anglais">Anglais</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Plus de filtres
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Grades Table */}
          <Card>
            <CardHeader>
              <CardTitle>Liste des Notes</CardTitle>
              <CardDescription>
                Toutes les évaluations récentes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredGrades.map((grade) => (
                  <div key={grade.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h4 className="font-medium text-gray-900">{grade.studentName}</h4>
                        <Badge className={getTypeColor(grade.type)}>
                          {grade.type}
                        </Badge>
                        <span className="text-sm text-gray-600">Coeff. {grade.coefficient}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <p className="font-medium">{grade.assignment}</p>
                        <p>{grade.course} • {grade.date}</p>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className={`text-2xl font-bold ${getGradeColor(grade.grade, grade.maxGrade)}`}>
                        {grade.grade !== null ? `${grade.grade}/${grade.maxGrade}` : '—'}
                      </div>
                      {getGradeBadge(grade.grade, grade.maxGrade)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Distribution des Notes
                </CardTitle>
                <CardDescription>
                  Répartition des notes par tranche
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { range: '16-20', count: 156, percentage: 35, color: 'bg-green-500' },
                    { range: '12-16', count: 189, percentage: 42, color: 'bg-blue-500' },
                    { range: '8-12', count: 87, percentage: 19, color: 'bg-orange-500' },
                    { range: '0-8', count: 18, percentage: 4, color: 'bg-red-500' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-16 text-sm font-medium">{item.range}</div>
                      <div className="flex-1 bg-gray-200 rounded-full h-4 relative">
                        <div 
                          className={`${item.color} h-4 rounded-full`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                      <div className="w-16 text-sm text-gray-600">{item.count}</div>
                      <div className="w-12 text-sm text-gray-600">{item.percentage}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Top Performances
                </CardTitle>
                <CardDescription>
                  Meilleurs résultats par matière
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { student: 'Marie Dubois', course: 'Mathématiques', average: 18.5 },
                    { student: 'Sarah Durand', course: 'Français', average: 17.8 },
                    { student: 'Pierre Moreau', course: 'Physique', average: 17.2 },
                    { student: 'Jean Martin', course: 'Anglais', average: 16.9 }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{item.student}</p>
                        <p className="text-sm text-gray-600">{item.course}</p>
                      </div>
                      <div className="text-lg font-bold text-green-600">
                        {item.average}/20
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Génération de Bulletins</CardTitle>
              <CardDescription>
                Créez et téléchargez les bulletins de notes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-24 flex flex-col">
                  <Award className="h-8 w-8 mb-2" />
                  Bulletin Individuel
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <BarChart3 className="h-8 w-8 mb-2" />
                  Bulletin de Classe
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <Download className="h-8 w-8 mb-2" />
                  Export Excel
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}