"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Mail,
  Phone,
  Calendar,
  Edit,
  Trash2,
  PersonStanding,
  Locate,
} from "lucide-react";
import { StudentGet, StudentSet } from "@/type";
import { getAllStudents, useDeleteStudentMutation } from "@/api";
import { Dialog } from "../ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";
import AddStudentModale from "./addStudentsModal";
import { useQuery } from "@tanstack/react-query";
import AlertDialogComponent from "../basic_components/alertDialog";

export default function StudentsManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // const students = [
  //   { id: 1, firstName: 'Marie', lastName: 'Dubois', email: 'marie.dubois@email.fr', phone: '06 12 34 56 78', class: 'Terminale S', average: 16.2, status: 'active', address: 'Paris, France', birthDate: '2005-03-15' },
  //   { id: 2, firstName: 'Jean', lastName: 'Martin', email: 'jean.martin@email.fr', phone: '06 98 76 54 32', class: 'Première ES', average: 14.8, status: 'active', address: 'Lyon, France', birthDate: '2006-07-22' },
  //   { id: 3, firstName: 'Sarah', lastName: 'Durand', email: 'sarah.durand@email.fr', phone: '06 45 67 89 01', class: 'Seconde', average: 13.5, status: 'inactive', address: 'Marseille, France', birthDate: '2007-11-08' },
  //   { id: 4, firstName: 'Pierre', lastName: 'Moreau', email: 'pierre.moreau@email.fr', phone: '06 23 45 67 89', class: 'Terminale L', average: 15.7, status: 'active', address: 'Toulouse, France', birthDate: '2005-01-30' },
  // ];

  const { data } = useQuery({ queryKey: ["student"], queryFn: getAllStudents });

  const deleteMutation = useDeleteStudentMutation();

  const filteredStudents = data?.filter((student: StudentGet) =>
    `${student.firstName} ${student.lastName}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // const getStatusBadge = (status: string) => {
  //   return status === "active" ? (
  //     <Badge className="bg-green-100 text-green-800">Actif</Badge>
  //   ) : (
  //     <Badge variant="secondary">Inactif</Badge>
  //   );
  // };

  // const getAverageColor = (average: number) => {
  //   if (average >= 16) return "text-green-600";
  //   if (average >= 12) return "text-blue-600";
  //   if (average >= 10) return "text-orange-600";
  //   return "text-red-600";
  // };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName[0]}${lastName[0]}`;
  };

  function handleDeleteStudent(id: string) {
      deleteMutation.mutate(id);
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Gestion des Étudiants
          </h1>
          <p className="text-gray-600 mt-2">
            Gérez les profils et informations des étudiants
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button onClick={() => setIsEditing(false)}>
              <Plus className="h-4 w-4 mr-2" />
              Nouvel Étudiant
            </Button>
          </DialogTrigger>
          <AddStudentModale editingStudent={isEditing} />
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Étudiants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.length}</div>
            <p className="text-xs text-green-600">+12 ce mois</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Étudiants Actifs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,198</div>
            <p className="text-xs text-gray-600">96.1% du total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Moyenne Générale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14.6</div>
            <p className="text-xs text-green-600">+0.3 ce semestre</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Nouveaux Inscrits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-gray-600">Cette semaine</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher un étudiant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filtres
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Students List */}
      <Tabs defaultValue="grid" className="space-y-6">
        <TabsList>
          <TabsTrigger value="grid">Vue Grille</TabsTrigger>
          <TabsTrigger value="list">Vue Liste</TabsTrigger>
        </TabsList>

        <TabsContent value="grid">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents?.map((student: StudentGet) => (
              <Card
                key={student.id}
                className="hover:shadow-xl transition-shadow h-fit rounded-2xl border border-gray-200"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback className="bg-blue-600 text-white">
                          {getInitials(student.firstName, student.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-base">
                          {student.firstName} {student.lastName}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {student.classDegre || "Non assigné"}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-5 w-5 text-gray-500" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="text-sm text-gray-700 space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-blue-500" />
                    <span>{student.contact}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Locate className="w-4 h-4 text-green-500" />
                    <span>{student.adress}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <PersonStanding className="w-4 h-4 text-orange-500" />
                    <span>{student.fatherName}</span>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <div className="flex space-x-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setIsEditing(true)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <AddStudentModale
                        editingStudent={isEditing}
                        student={student}
                      />
                    </Dialog>

                    <AlertDialogComponent
                      onAccept={() => handleDeleteStudent(student.id)}
                      title="Supprimer l'étudiant"
                      description="Êtes-vous sûr de vouloir supprimer cette etudiant?"
                      valueAccept="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </AlertDialogComponent>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {filteredStudents?.map((student: StudentGet) => (
                  <div
                    key={student.id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarFallback className="bg-blue-600 text-white">
                            {getInitials(student.firstName, student.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {student.firstName} {student.lastName}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center">
                              <Mail className="h-4 w-4 mr-1" />
                              {student.classDegre}
                            </span>
                            <span className="flex items-center">
                              <Phone className="h-4 w-4 mr-1" />
                              {student.contact}
                            </span>
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {student.fatherName}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {/* <div className="text-right">
                          <p className="font-medium text-gray-900">{student.classDegre}</p>
                          <p className={`text-sm font-semibold ${getAverageColor(student.average)}`}>
                            Moyenne: {student.average}/20
                          </p>
                        </div>
                        {getStatusBadge(student.status)} */}
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setIsEditing(true)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <AddStudentModale
                              editingStudent={isEditing}
                              student={student}
                            />
                          </Dialog>

                          <AlertDialogComponent
                            onAccept={() => handleDeleteStudent(student.id)}
                            title="Supprimer l'étudiant"
                            description="Êtes-vous sûr de vouloir supprimer cette etudiant?"
                            valueAccept="Supprimer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </AlertDialogComponent>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
