export interface Teacher {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subject: string;
    hireDate: string;
  }
  
  export interface Classroom {
    id: string;
    name: string;
    capacity: number;
    building: string;
    floor: number;
    teacherId?: string;
    description?: string;
  }
  
  export interface ClassroomWithTeacher extends Classroom {
    teacher?: Teacher;
  }

  export interface StudentGet {
    id: string;
    firstName: string;
    lastName:string;
    adress:string;
    fatherName:string;
    motherName:string;
    contact:string;
    classDegre:string;
  }

  export interface StudentSet {
    id: string;
    firstName: string;
    lastName:string;
    adress:string;
    fatherName:string;
    motherName:string;
    contact:string;
    classDegreId:string;
  }

  export interface ClassDegre {
    id:string;
    name:string;
    placeNumber:number;
    students:number
  }