import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import z, { number } from "zod";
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
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { BACK_API } from "@/api";
import { queryClient } from "@/provider/queryProvider";
import { useEffect } from "react";

interface AddClassProps {
  editingClassroom: boolean;
  classroom?: {
    id: string;
    name: string;
    placeNumber: number;
  };
}

const formSchema = z.object({
  name: z.string().min(1, "Reqired"),
  placeNumber: z.number().min(0, "Reqired"),
});

export default function AddClass({ editingClassroom, classroom }: AddClassProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: editingClassroom ? classroom?.name : "",
      placeNumber: editingClassroom ? classroom?.placeNumber ?? 0 : 0,
    },
  });

  useEffect(() => {
    if (editingClassroom && classroom) {
      form.reset({
        name: classroom.name,
        placeNumber: classroom.placeNumber,
      });
      console.log("Reset form with classroom data:", classroom);
    }
    else {
      console.log("Reset form to default values");
    }
  }, [classroom, editingClassroom, form]);
  

  const mutation = useMutation({
    mutationFn :(value: z.infer<typeof formSchema>)=>
        axios.post(`${BACK_API}/classdegre`,value),
    onSuccess:()=>{
        queryClient.invalidateQueries({
            queryKey:["classDegre"]
        })
        form.reset();
        alert('Succes')
    },
    onError:()=>{
        alert('erreur d\'ajout')
    }
  })

  const mutationUpdate = useMutation({
    mutationFn: (value: z.infer<typeof formSchema>) =>
      axios.put(`${BACK_API}/classdegre/${classroom?.id}`, value),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["classDegre"],
      });
      form.reset();
      alert("Mise à jour réussie");
    },
    onError: () => {
      alert("Erreur de mise à jour");
    },
  });

  function handleSubmit(values: z.infer<typeof formSchema>) {
    if (editingClassroom) {
      return mutationUpdate.mutate(values);
    }else{
      return mutation.mutate(values)
    }
  }


  return (
    <DialogContent className="sm:max-w-[500px]">
      <DialogHeader>
        <DialogTitle>
          {editingClassroom ? "Modifier la classe" : "Nouvelle classe"}
        </DialogTitle>
        <DialogDescription>
          {editingClassroom
            ? "Modifiez les informations de la classe"
            : "Ajoutez une nouvelle classe à votre établissement"}
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <div className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Entrer Nom</FormLabel>
                  <FormControl>
                    <Input type="text" defaultValue={classroom?.name} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="placeNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Capacité</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} onChange={(e)=>{field.onChange(Number(e.target.value))}}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <DialogFooter>
            <Button type="submit">
              {editingClassroom ? "Mettre à jour" : "Créer"}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
