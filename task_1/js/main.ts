interface Teacher {
    firstName: string;
    lastName: string;
    fullTimeEmployee: boolean;
    yearsOfExperience?: number; // ? means that this property is optional
    location: string;
    // Add the possibility to add any attribute to the Teacher object
    [key: string]: any;
}

interface Directors extends Teacher {
    numberOfReports: number;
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
