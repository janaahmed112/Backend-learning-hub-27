import { Controller ,Post,Patch,Get,Body,Param, Query} from '@nestjs/common';
import {CreateCourseDTO} from './DTOs/create-course-dto.js'
import {UpdateCourseDTO} from './DTOs/update-course-dto.js'
import {CoursesService,coursesType } from './courses.service.js'


@Controller('courses')
export class CoursesController {

    constructor(private readonly CoursesService: CoursesService) {}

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

    @Post()
    CreateCourse(@Body() body: CreateCourseDTO){
        return this.CoursesService.Create(body)
    }

    @Get('/:id')
    GetCourseByID(@Param("id") id : string){
        return this.CoursesService.getcourse(id)
    }

    @Patch('/:id')
    UpdateCourse(@Param("id") id:string,@Body() body:UpdateCourseDTO){
        return this.CoursesService.Update(id,body)
    }

    @Get()
    GetByTitle(@Query("title") title:string){
        return this.CoursesService.Search(title)
    }
}
