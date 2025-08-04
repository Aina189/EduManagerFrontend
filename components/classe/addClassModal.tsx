import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "../ui/label";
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

interface AddClassProps {
  editingClassroom: boolean;
}

const formSchema = z.object({
  name: z.string().min(1, "Reqired"),
  placeNumber: z.number().min(0, "Reqired"),
});

export default function AddClass({ editingClassroom }: AddClassProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      placeNumber: 0,
    },
  });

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

  function handleSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values)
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
                    <Input type="text" {...field} />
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
            
           
              {/* <Select
                      value={formData.teacherId}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, teacherId: value }))}
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Sélectionner un professeur" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Aucun professeur</SelectItem>
                        {teachers.map((teacher) => (
                          <SelectItem key={teacher.id} value={teacher.id}>
                            {teacher.firstName} {teacher.lastName} - {teacher.subject}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select> */}
     
            {/* <div className="grid grid-cols-4 items-start gap-4">
                    <Label htmlFor="description" className="text-right mt-2">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="col-span-3"
                      placeholder="Description optionnelle..."
                    />
                  </div> */}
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
