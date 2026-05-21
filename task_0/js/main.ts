// Write an interface named Student
interface Student {
    firstName: string;
    lastName: string;
    age: number;
    location: string;
}

// Create two students object that implement the Student interface
const student1: Student = {
    firstName: 'John',
    lastName: 'Doe',
    age: 20,
    location: 'New York'
};

const student2: Student = {
    firstName: 'Olivia',
    lastName: 'Benson',
    age: 30,
    location: 'New York'
};

// Store the students variable in an array
const studentsList: Student[] = [student1, student2]

// Create a table element and add a header row with the column names "First Name" and "Location"
const table = document.createElement('table')

const headerRow = document.createElement('tr');

const firstNameHeader = document.createElement('th');
firstNameHeader.textContent = 'First Name';

const locationHeader = document.createElement('th');
locationHeader.textContent = 'Location';

headerRow.appendChild(firstNameHeader);
headerRow.appendChild(locationHeader);

table.appendChild(headerRow);

/* 
Browse the students array and for each student,
create a new table row with their first name and location
and append it to the table
*/
studentsList.forEach((student: Student) => {
    const row = document.createElement('tr');

    const firstNameCell = document.createElement('td');
    firstNameCell.textContent = student.firstName;

    const locationCell = document.createElement('td');
    locationCell.textContent = student.location;

    row.appendChild(firstNameCell);
    row.appendChild(locationCell);

    table.appendChild(row);
});

// Append the table to the document body
document.body.appendChild(table);
