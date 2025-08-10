import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { StudentType } from "./student.type";
import { CreateStudentInput } from "./create-student.input";
import { StudentService } from "./student.service";

@Resolver(of => StudentType)
export class StudentResolver {
    constructor(
        private studentService: StudentService
    ) {}

    @Query(returns => StudentType) 
    async student(
        @Args('id') id: string
    ) {
        this.studentService.getStudent(id);
    }
    
    @Query(returns => [StudentType]) 
    async students() {
        this.studentService.getStudents();
    }

    @Mutation(returns => StudentType)
    async createStudent(
        @Args('createStudentInput') createStudentInput: CreateStudentInput
    ) {
        this.studentService.createStudent(createStudentInput);
    }
}