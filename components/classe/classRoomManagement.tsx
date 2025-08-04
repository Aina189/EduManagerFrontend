"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ClassDegre, Classroom, ClassroomWithTeacher, Teacher } from "@/type";
import { useQuery } from "@tanstack/react-query";
import { getAllClassDegres } from "@/api";
import AddClass from "./addClassModal";


interface ClassroomManagementProps {
  teachers: Teacher[];
}


export function ClassroomManagement({ teachers }: ClassroomManagementProps) {
  // const [classrooms, setClassrooms] = useState<ClassroomWithTeacher[]>([
  //   {
  //     id: "1",
  //     name: "Salle A1",
  //     capacity: 30,
  //     building: "Bâtiment A",
  //     floor: 1,
  //     teacherId: "1",
  //     description: "Salle équipée d'un vidéoprojecteur",
  //     teacher: teachers.find(t => t.id === "1")
  //   },
  //   {
  //     id: "2",
  //     name: "Laboratoire B2",
  //     capacity: 25,
  //     building: "Bâtiment B", 
  //     floor: 2,
  //     teacherId: "2",
  //     description: "Laboratoire de sciences",
  //     teacher: teachers.find(t => t.id === "2")
  //   }
  // ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<Classroom | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState<ClassDegre>();

  // const resetForm = () => {
  //   setFormData({

  //   });
  //   setEditingClassroom(null);
  // };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
    
  //   const teacher = teachers.find(t => t.id === formData.teacherId);
    
  //   if (editingClassroom) {
  //     setClassrooms(prev => prev.map(classroom => 
  //       classroom.id === editingClassroom.id 
  //         ? {
  //             ...classroom,
  //             name: formData.name,
  //             capacity: parseInt(formData.capacity),
  //             building: formData.building,
  //             floor: parseInt(formData.floor),
  //             teacherId: formData.teacherId || undefined,
  //             description: formData.description,
  //             teacher
  //           }
  //         : classroom
  //     ));
  //   } else {
  //     const newClassroom: ClassroomWithTeacher = {
  //       id: Date.now().toString(),
  //       name: formData.name,
  //       capacity: parseInt(formData.capacity),
  //       building: formData.building,
  //       floor: parseInt(formData.floor),
  //       teacherId: formData.teacherId || undefined,
  //       description: formData.description,
  //       teacher
  //     };
  //     setClassrooms(prev => [...prev, newClassroom]);
  //   }
    
  //   setIsDialogOpen(false);
  //   resetForm();
  // };

  // const handleEdit = (classroom: ClassDegre) => {
  //   setEditingClassroom(classroom);
  //   setFormData({
  //     name: classroom.name,
  //     capacity: classroom.capacity.toString(),
  //     building: classroom.building,
  //     floor: classroom.floor.toString(),
  //     teacherId: classroom.teacherId || "",
  //     description: classroom.description || ""
  //   });
  //   setIsDialogOpen(true);
  // };

  // const handleDelete = (id: string) => {
  //   setClassrooms(prev => prev.filter(classroom => classroom.id !== id));
  // };

  const {data} = useQuery({
    queryKey: ["classDegre"],
    queryFn:getAllClassDegres
  })

  const filteredClassrooms = data?.filter((classroom:ClassDegre) =>
    classroom.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function resetForm(){

  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Gestion des Classes
            </CardTitle>
            <CardDescription>
              Gérez les salles de classe et leurs assignations
            </CardDescription>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Nouvelle Classe
              </Button>
            </DialogTrigger>
            <AddClass editingClassroom={false}/>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 mb-4">
          <Input
            placeholder="Rechercher une classe..."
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
                <TableHead>Capacité</TableHead>
                <TableHead>Nombre etudiant</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClassrooms?.map((classroom:ClassDegre) => (
                <TableRow key={classroom.id}>
                  <TableCell className="font-medium">{classroom.name}</TableCell>
                  
                  <TableCell>
                    <Badge variant="secondary">{classroom.placeNumber} places</Badge>
                  </TableCell>
                  {/* <TableCell>
                    {classroom.teacher ? (
                      <div>
                        <div className="font-medium">
                          {classroom.teacher.firstName} {classroom.teacher.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {classroom.teacher.subject}
                        </div>
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Non assigné</span>
                    )}
                  </TableCell> */}
                  <TableCell className="max-w-[200px] truncate">
                    
                    <Badge variant="secondary">{classroom.students || "-"} étudiants</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        //onClick={() => handleEdit(classroom)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        //onClick={() => handleDelete(classroom.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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