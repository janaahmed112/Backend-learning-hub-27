import { Controller,Post,Body,Get,Param ,Delete,Patch} from '@nestjs/common';
import {CreateLesson} from './DTOs/create-lesson-dto.js'
import {UpdateLesson} from './DTOs/update-lesson-dto.js'
import {LessonsService,lessonType} from './lessons.service.js'



@Controller()
export class LessonsController {

    constructor(private readonly lessonsService:LessonsService){}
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


    @Post('/courses/:courseId/lessons')
    CreateLesson(@Body() body:CreateLesson,@Param("courseId") courseId:string){
        return this.lessonsService.Create(body,courseId)
    }

    @Get('/courses/:courseId/lessons')
    GetLessons(@Param("courseId") courseId:string){
        return this.lessonsService.getLesson(courseId)
    }

    @Delete('/lessons/:id')
    deleteLesson(@Param("id") id : string){
        return this.lessonsService.delete(id)
    }

    @Patch("/courses/:courseId/lessons/reorder")
    UpdateLesson(@Param("courseId")courseId:string,@Body()body:UpdateLesson){
        return this.lessonsService.Reorder(courseId,body)
    }

    


    
}
