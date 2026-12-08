import { Injectable ,NotFoundException} from '@nestjs/common';
import {CreateLesson} from './DTOs/create-lesson-dto.js'
import {UpdateLesson} from './DTOs/update-lesson-dto.js'

export interface lessonType {
    id: number
    title: string
    content: string
    order: number
    courseId: number
}

@Injectable()
export class LessonsService {

    private lessons : lessonType[]=[
        {
            id: 1,
            title: 'Introduction to NestJS & Architecture',
            content: 'Understanding modules, controllers, providers, and dependency injection in NestJS.',
            order: 1,
            courseId: 1,
        },
        {
            id: 2,
            title: 'Routing, DTOs, and Validation Pipes',
            content: 'Handling incoming HTTP requests, validating payloads, and structuring Data Transfer Objects.',
            order: 2,
            courseId: 1,
        },
        {
            id: 3,
            title: 'Relational Schema Design & Normalization',
            content: 'Designing tables, primary/foreign keys, and applying normalization forms in PostgreSQL.',
            order: 1,
            courseId: 2,
        },
    ]

    Create({title,content,order}:CreateLesson,courseId:string){
        const lesson ={
            id : this.lessons.length+1,
            title,
            content,
            order,
            courseId : parseInt(courseId)
        }
        this.lessons.push(lesson)
        return { message : "Lesson created successfully",lesson}
    }

    getLesson(courseId:string){
        const lesson = this.lessons.filter(l => l.courseId === parseInt(courseId))
        if (lesson.length === 0){
            throw new NotFoundException("No lessons in this course")
        }

        return lesson
    }

    delete(id:string){
        const lesson = this.lessons.find(l => l.id === parseInt(id))
        if(!lesson){
            throw new NotFoundException("Lesson not found")
        }
        this.lessons.splice(parseInt(id),1)
        return {message : "Lesson deleted"}

    }

    Reorder(courseId:string,body:UpdateLesson){
        const findLesson = this.lessons.filter(l => l.courseId === parseInt(courseId))

        if(findLesson.length === 0){
            throw new NotFoundException("No lessons in this course")
        }
        const lesson = this.lessons.find(l => l.id === body.id)
        if(!lesson){
            throw new NotFoundException("No lesson with this id in this course")

        }
        lesson.order=body.order
        return {message : "Lesson order changed",lesson}

    }
}

