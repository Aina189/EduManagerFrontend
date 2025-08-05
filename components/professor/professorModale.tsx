import z from "zod";
import { Button } from "../ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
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
import { BACK_API } from "@/api";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/provider/queryProvider";

interface ProfessorModaleProps {
  editingTeacher?: boolean;
  professorData?: {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    contact: string;
    adress: string;
    password?: string;
  };
}

const formSchema = z.object({
  firstName: z.string().min(1, "Le prénom est requis"),
  lastName: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  contact: z.string().min(1, "Le contact est requis"),
  adress: z.string().min(1, "L'adresse est requise"),
  password: z.string().optional(),
});

export default function ProfessorModale({
  editingTeacher,
  professorData,
}: ProfessorModaleProps) {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: professorData?.id || "",
      firstName: professorData?.firstName || "",
      lastName: professorData?.lastName || "",
      email: professorData?.email || "",
      contact: professorData?.contact || "",
      adress: professorData?.adress || "",
      password: professorData?.password || "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: z.infer<typeof formSchema>) => {
      if (editingTeacher && professorData?.id) {
        return axios.put(`${BACK_API}/professor/${professorData.id}`, data);
      }else if (!editingTeacher) {
        return axios.post(`${BACK_API}/professor`, data);
      }
      throw new Error("Invalid operation");
    },
    onSuccess: () => {
        queryClient.invalidateQueries({
            queryKey: ["teachers"],
        });
      alert(editingTeacher ? "Professeur mis à jour avec succès !" : "Professeur créé avec succès !");
      form.reset();
    }
    });

  function handleSubmit() {
    form.handleSubmit((data) => {
      mutation.mutate(data);
    })();
  }

  return (
    <DialogContent className="sm:max-w-[500px]">
      <DialogHeader>
        <DialogTitle>
          {editingTeacher ? "Modifier le professeur" : "Nouveau professeur"}
        </DialogTitle>
        <DialogDescription>
          {editingTeacher
            ? "Modifiez les informations du professeur"
            : "Ajoutez un nouveau professeur à votre établissement"}
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              
              <div className="grid gap-2">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénom</FormLabel>
                    <FormControl>
                      <Input
                        id="firstName"
                        {...field}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        required
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              </div>
              <div className="grid gap-2">
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input
                          id="lastName"
                          {...field}
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          required
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        id="email"
                        type="email"
                        {...field}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        required
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact</FormLabel>
                    <FormControl>
                      <Input
                        id="contact"
                        {...field}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        required
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="adress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adresse</FormLabel>
                    <FormControl>
                      <Input
                        id="adress"
                        {...field}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        required
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-2">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mot de passe</FormLabel>
                    <FormControl>
                      <Input
                        id="password"
                        type="password"
                        {...field}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        required={!editingTeacher} // Password is required only when creating a new teacher
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">
              {editingTeacher ? "Mettre à jour" : "Créer"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
