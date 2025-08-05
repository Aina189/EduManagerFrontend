import { queryClient } from "@/provider/queryProvider";
import { StudentSet } from "@/type";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const BACK_API ="http://localhost:8080/api";

export async function getAllStudents(){
    try{
        const respons = await axios.get(`${BACK_API}/student`);
    return respons.data;
    }catch{
        console.log('Erreur serveur');
    }
}

export async function getAllClassDegres(){
    try{
        const respons =  await axios.get(`${BACK_API}/classdegre`);
        return respons.data;
    }catch{
        console.log('Erreur serveur');
    }
}

export async function getAllProfessors(){
    try{
        const respons = await axios.get(`${BACK_API}/professor`);
        return respons.data;
    }catch{
        console.log('Erreur serveur');
    }
}


export const useDeletProfessorMutation = () => {
  const deleteProfessor = (id: string) => {
    return axios.delete(`${BACK_API}/professor/${id}`);
  };
  return useMutation({
    mutationFn: deleteProfessor,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["teachers"], // Recharger la liste après suppression
      });
      alert("Professeur supprimé avec succès !");
    },
    onError: () => {
      alert("Erreur lors de la suppression !");
    },
  });
}
  
export const useDeleteClassMutation = () => {
  const deleteClass = (id: string) => {
    return axios.delete(`${BACK_API}/classdegre/${id}`);
  };
    return useMutation({
      mutationFn: deleteClass,
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["classDegre"], // Recharger la liste après suppression
        });
        alert("Classe supprimée avec succès !");
      },
      onError: () => {
        alert("Erreur lors de la suppression !");
      },
    });
  };

const deleteStudent = (id: string) => {
    return axios.delete(`${BACK_API}/student/${id}`);
  }
export const useDeleteStudentMutation = () => {
    return useMutation({
        mutationFn: deleteStudent,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["student"]
            })
            alert("Suppression avec succès")
        },
        onError: () => {
            alert("Erreur lors de la suppression !");
          },
    })
  }

const updateStudent = (id: string, student:StudentSet) => {
    return axios.put(`${BACK_API}/student/${id}`,student)
  }

//   export const useUpdateStudentMutation = () => {
//     return useMutation({
//         mutationFn:(id:string,student:StudentSet) => updateStudent(id,student),
//         onSuccess:() => {
//             queryClient.invalidateQueries({
//                 queryKey:["student"]
//             })
//             alert("Mise à jours avec succee")
//         },
//         onError: () => {
//             alert("Erreur lors de la suppression !");
//           },
//     })
//   }