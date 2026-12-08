import { Injectable,NotFoundException } from '@nestjs/common';
import { CreateCourseDTO } from './DTOs/create-course-dto.js';
import {UpdateCourseDTO} from './DTOs/update-course-dto.js'



export interface coursesType {
    id: number
    title: string
    description: string
    instructor: string
    category: string
    duration: number
};


@Injectable()
export class CoursesService {

    private courses:coursesType[]=[
        {
            id: 1,
            title: 'NestJS Fundamentals',
            description: 'Learn how to build scalable and efficient server-side applications with NestJS and TypeScript.',
            instructor: 'Ahmed Hassan',
            category: 'Backend Development',
            duration: 12,
        },
        {
            id: 2,
            title: 'Database Design & PostgreSQL',
            description: 'Master relational database modeling, SQL queries, indexing, and optimization techniques.',
            instructor: 'Sara Mahmoud',
            category: 'Databases',
            duration: 15,
        },
        {
            id: 3,
            title: 'Embedded C & Microcontrollers',
            description: 'Hands-on guide to bare-metal programming, registers, and peripheral drivers.',
            instructor: 'Omar Tarek',
            category: 'Embedded Systems',
            duration: 20,
        },
    ]

    Create({title,description,instructor,category,duration}:CreateCourseDTO){
        const newCourse:coursesType = {
            id: this.courses.length +1,
            title,
            description,
            instructor,
            category,
            duration
        }
        this.courses.push(newCourse)
        return newCourse
    }

    getcourse(id:string){
        const course = this.courses.find(c => c.id === parseInt(id));
        if(!course){
            throw new NotFoundException("Course not found")
        }
        return course

    }

    Update(id: string, body: UpdateCourseDTO) {
        const course = this.courses.findIndex(c => c.id === parseInt(id));
        if (course === -1) {
            throw new NotFoundException('Course not found');
        }
        this.courses[course] = {
            ...this.courses[course],
            ...body,
        };
        return this.courses[course];
    }

    Search(title:string){
        if (!title) {
            return this.courses;
        }
        const course = this.courses.filter(c => c.title.toLowerCase().includes(title.toLowerCase()))
        if (course.length === 0){
            throw new NotFoundException("No course with this title")
        }
        return course
    }
}
