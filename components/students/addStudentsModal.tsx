"use client";
// import { Button } from "react-day-picker";
import { Label } from "recharts";
import {
  DialogHeader,
  DialogFooter,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { BACK_API, getAllClassDegres } from "@/api";
import { queryClient } from "@/provider/queryProvider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { ClassDegre } from "@/type";

interface AddStudentsProps {
  editingStudent?: boolean;
  student?:{
    id:string;
    firstName:string;
    lastName:string;
    adress:string;
    fatherName:string;
    motherName:string;
    contact:string;
    classDegre:string;
  }
}

const formSchema = z.object({
  firstName: z.string().min(1, { message: "required" }),
  lastName: z.string().min(1, { message: "required" }),
  adress: z.string().min(1, { message: "required" }),
  fatherName: z.string().min(1, { message: "required" }),
  motherName: z.string().min(1, { message: "required" }),
  contact: z.string().min(1, { message: "required" }),
  classDegreId: z.string().min(1, { message: "required" }),
});


export default function AddStudentModale({ editingStudent,student }: AddStudentsProps) {

  const { data } = useQuery({
    queryKey: ["classDegre"],
    queryFn: getAllClassDegres,
  });

  const classDegreId = data?.find(
    (item: ClassDegre) => item.name === student?.classDegre
  )?.id;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName:student?.firstName ?? "",
      lastName:student?.lastName ?? "",
      adress: student?.adress ?? "",
      fatherName: student?.fatherName ?? "",
      motherName: student?.motherName ?? "",
      contact: student?.contact ?? "",
      classDegreId: classDegreId ?? "",
    },
  });



  const mutationUpdate = useMutation({
          mutationFn:(value: z.infer<typeof formSchema>) => axios.put(`${BACK_API}/student/${student?.id}`,value),
          onSuccess:() => {
              queryClient.invalidateQueries({
                  queryKey:["student"]
              })
              alert("Mise à jours avec succee")
          },
          onError: () => {
              alert("Erreur lors de la mise à jour !");
            },
      })

  const mutation = useMutation({
    mutationFn: (values: z.infer<typeof formSchema>) =>
      axios.post(`${BACK_API}/student`, values),
    onSuccess: () => {
      form.reset();
      queryClient.invalidateQueries({
        queryKey: ["student"],
      });
    },
    onError: (error) => {
      console.error("Erreur lors de l'ajout de l'étudiant:", error);
    },
  });

  function handleSubmit(values: z.infer<typeof formSchema>) {
    if(editingStudent){
      mutationUpdate.mutate(values);
    }else{
      mutation.mutate(values);
    }
    
  }

  return (
    <DialogContent className="sm:max-w-[500px] max-h-screen">
      <DialogHeader>
        <DialogTitle>
          {editingStudent ? "Modifier l'etudiant(e)" : "Nouveau etudiant(e)"}
        </DialogTitle>
        <DialogDescription>
          {editingStudent
            ? "Modifiez les informations de l'etudiant(e)"
            : "Ajoutez un nouveau professeur à votre établissement"}
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div className="grid gap-4 py-4"></div>
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Entrer Nom</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Entrer le prenom</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="adress"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{"Entrer l'adress"}</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="fatherName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom du père</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="motherName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nom de la mere</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="contact"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="classDegreId"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => field.onChange(value)}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Sélectionner une classe" />
                </SelectTrigger>
                <SelectContent>
                  {/* <SelectItem value="">Aucun Class</SelectItem> */}
                  {data?.map((classDegre: ClassDegre) => (
                    <SelectItem key={classDegre.id} value={classDegre.id}>
                      {classDegre.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              // <FormItem>
              //   <FormLabel>Selectionner la class</FormLabel>
              //   <FormControl>
              //     <Input type="text" {...field} />
              //   </FormControl>
              //   <FormMessage />
              // </FormItem>
            )}
          />
          <DialogFooter>
            <Button type="submit">
              {editingStudent ? "Mettre à jour" : "Créer"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
