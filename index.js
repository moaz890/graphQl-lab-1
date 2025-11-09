const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
let students = [
  {
    id: "1",
    name: "Ahmed Hassan",
    email: "ahmed@iti.edu",
    age: 22,
    major: "Computer Science"
  },
  {
    id: "2",
    name: "Fatma Ali",
    email: "fatma@iti.edu",
    age: 21,
    major: "Information Systems"
  }
];

let courses = [
  {
    id: "1",
    title: "Data Structures",
    code: "CS201",
    credits: 3,
    instructor: "Dr. Mohamed"
  },
  {
    id: "2",
    title: "Database Systems",
    code: "CS301",
    credits: 4,
    instructor: "Dr. Sarah"
  }
];

let enrollments = {
  "1": ["1", "2"],  // Ahmed enrolled in both courses
  "2": ["2"]        // Fatma enrolled in Database Systems
};










const typeDefs = gql`
  type User {
      id: ID!
      email: String!
  }

    type AuthPayload {
        token: String!
        user: User!
    }
    type Student {
        id: ID!
        name: String!
        age: Int!
        email: String!
        major: String!
        courses: [Course!]!
    }

    type Course {
        id: ID!
        title: String!
        code: String!
        credits: Int!
        instructor: String!
        students: [Student!]!
    }

    type Query {
        students: [Student!]!
        courses: [Course!]!
        student(id: ID!): Student
        course(id: ID!): Course
        searchStudentsByMajor(major: String!): [Student!]!
    }
        
    
    type Mutation {
        addStudent(name: String!, age: Int!, email: String!, major: String!): Student!
        addCourse(title: String!, code: String!, credits: Int!, instructor: String!): Course!
        updateStudent(id: ID!, name: String, age: Int, email: String, major: String): Student!
        updateCourse(id: ID!, title: String, code: String, credits: Int, instructor: String): Course!
        deleteStudent(id: ID!): Boolean!
        deleteCourse(id: ID!): Boolean!
        
        
    }
`;

const resolvers = {
    Query: {
        students: () => students,
        courses: () => courses,
        student: (_, { id }) => students.find(student => student.id === id),
        course: (_, { id }) => courses.find(course => course.id === id),
        searchStudentsByMajor: (_, { major }) => students.filter(student => student.major === major)    
    },

    Mutation:{
      addCourse: (_, { title, code, credits, instructor }) => {
        if(!user) throw new Error("Unauthorized");
        const newCourse = {
          id: String(courses.length + 1),
          title,
          code,
          credits,
          instructor
        };
        courses.push(newCourse);
        return newCourse;
      },
      addStudent: (_, { name, age, email, major }) => {
        const newStudent = {
          id: String(students.length + 1),
          name,
          age,
          email,
          major
        };
        students.push(newStudent);
        return newStudent;
      },
      updateStudent: (_, { id, name, age, email, major }) => {
        const student = students.find(student => student.id === id);
        if (!student) throw new Error("Student not found");
        if (name !== undefined) student.name = name;
        if (age !== undefined) student.age = age;
        if (email !== undefined) student.email = email;
        if (major !== undefined) student.major = major;
        return student;
      },
      updateCourse: (_, { id, title, code, credits, instructor }) => {
        const course = courses.find(course => course.id === id);
        if (!course) throw new Error("Course not found");
        if (title !== undefined) course.title = title;
        if (code !== undefined) course.code = code;
        if (credits !== undefined) course.credits = credits;
        if (instructor !== undefined) course.instructor = instructor;
        return course;
      },
      deleteStudent: (_, { id }) => {
        const index = students.findIndex(student => student.id === id);
        if (index === -1) throw new Error("Student not found");
        students.splice(index, 1);
        return true;
      },
      deleteCourse: (_, { id }) => {
        const index = courses.findIndex(course => course.id === id);
        if (index === -1) throw new Error("Course not found");
        courses.splice(index, 1);
        return true;
      }
    }
}

async function start() {
    const app =express();
    const server = new ApolloServer({
        resolvers,
        typeDefs,
        
    });

    await server.start();
    server.applyMiddleware({ app, path: "/graphql"});

    app.listen(3000, () => {
        console.log(`Server is running on http://localhost:3000/graphql`);
    })
}

start()


// Cluster ID: grql-lab-1
/* Wz4yYXyuZxUh7YLr */
