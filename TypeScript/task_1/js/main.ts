interface Teacher {
    firstName: string;
    lastName: string;
    fullTimeEmployee: boolean;
    yearsOfExperience?: number; // ? means that this property is optional
    location: string;
    // Add the possibility to add any attribute to the Teacher object
    [key: string]: any;
};

interface Directors extends Teacher {
    numberOfReports: number;
};

interface printTeacherFunction {
    (firstName: string, lastName: string): string;
};

// Store in the variable printTeacher the function
const printTeacher = (firstName: string, lastName: string): string => {
  // Returns the first letter of the first name followed by a dot and the last name
  return `${firstName[0]}. ${lastName}`; 
};

class StudentClass {
  firstName: string;
  lastName: string;

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  workOnHomework(): string {
    return 'Currently working'
  }

  displayName(): string {
    return `${this.firstName}`;
  }
}

// Constuctor of the class described through an interface
interface StudentClassInterface {
  workOnHomework(): string;
  displayName(): string;
}

// Class described through an interface
interface StudentClassConstructor {
  new (firstName: string, lastName: string): StudentClassInterface;
}

const teacher1: Teacher = {
    firstName: "Chuck",
    lastName: "Norris",
    fullTimeEmployee: true,
    yearsOfExperience: 50,
    location: "Dallas",
    status: "active",
};

console.log(teacher1);
console.log(printTeacher(teacher1.firstName, teacher1.lastName));


const teacher2: Teacher = {
    firstName: "Jane",
    lastName: "Smith",
    fullTimeEmployee: false,
    yearsOfExperience: 5,
    location: "Los Angeles",
    mobile: "123-456-7890",
};

console.log(teacher2);


const teacher3: Teacher = {
  firstName: 'John',
  fullTimeEmployee: false,
  yearsOfExperience: 1,
  lastName: 'Doe',
  location: 'London',
  contract: false,
};

console.log(teacher3);

const teacher4: Teacher = {
  firstName: 'Jane',
  fullTimeEmployee: true,
  lastName: 'Rizzoli',
  location: 'Boston',
  contract: true,
  profession: 'Detective',
};

console.log(teacher4);

const director1: Directors = {
  firstName: 'John',
  lastName: 'Doe',
  location: 'London',
  fullTimeEmployee: true,
  numberOfReports: 17,
};

console.log(director1);

const student1 = new StudentClass('Maura', 'Isles');
console.log(student1.workOnHomework());
console.log(student1.displayName());
