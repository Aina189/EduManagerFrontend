
  export interface Classroom {
    id: string;
    name: string;
    capacity: number;
    building: string;
    floor: number;
    teacherId?: string;
    description?: string;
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

  export interface Professor {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    contact: string;
    adress: string;
    password: string;
  }