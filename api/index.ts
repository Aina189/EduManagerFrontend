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