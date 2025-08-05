"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, User, Mail, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Professor } from "@/type";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { BACK_API, getAllProfessors, useDeletProfessorMutation } from "@/api";
import ProfessorModale from "./professorModale";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import AlertDialogComponent from "../basic_components/alertDialog";

export function TeacherManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingTeacher, setEditingTeacher] = useState(false);

  const { data } = useQuery({
    queryKey: ["teachers"],
    queryFn: getAllProfessors,
  });

  const deleteMutation = useDeletProfessorMutation();

  const filteredTeachers = data?.filter(
    (teacher: Professor) =>
      teacher.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelet(id: string) {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce professeur ?")) {
      deleteMutation.mutate(id);
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Gestion des Professeurs
            </CardTitle>
            <CardDescription>
              Gérez les informations des professeurs
            </CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button onClick={() => setEditingTeacher(false)}>
                <Plus className="h-4 w-4 mr-2" />
                Nouveau Professeur
              </Button>
            </DialogTrigger>
            <ProfessorModale editingTeacher={editingTeacher} />
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 mb-4">
          <Input
            placeholder="Rechercher un professeur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
        </div>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Adress</TableHead>
                <TableHead>email</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeachers?.map((teacher: Professor) => (
                <TableRow key={teacher.id}>
                  <TableCell className="font-medium">
                    {teacher.firstName} {teacher.lastName}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        {teacher.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3 text-muted-foreground" />
                        {teacher.contact}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{teacher.adress}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {teacher.email}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setEditingTeacher(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <ProfessorModale
                          professorData={teacher}
                          editingTeacher={editingTeacher}
                        />
                      </Dialog>
                      <AlertDialogComponent
                        onAccept={() => handleDelet(teacher.id)}
                        title="Supprimer le professeur"
                        description="Êtes-vous sûr de vouloir supprimer ce professeur ?"
                        valueAccept="Supprimer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </AlertDialogComponent>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
