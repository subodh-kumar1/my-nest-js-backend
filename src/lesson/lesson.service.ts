import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Lesson } from './lesson.entity';
import { Repository } from 'typeorm';
import {v4 as uuid} from 'uuid'
import { CreateLessonInput } from './lesson.input';

@Injectable()
export class LessonService {
    constructor(
        @InjectRepository(Lesson) private lessonRepository: Repository<Lesson>
    ) {}

    async getLesson(id: string): Promise<Lesson | null> {
        return this.lessonRepository.findOne({ where: { id } });
    }

    async getLessons(): Promise<Lesson[]> {
        return this.lessonRepository.find();
    }

    async createLesson(createLessonInput: CreateLessonInput): Promise<Lesson> {
        const {name, startDate, endDate, students} = createLessonInput;
        const lesson = this.lessonRepository.create({
            id: uuid(),
            name,
            startDate,
            endDate,
            students
        });
        return this.lessonRepository.save(lesson);
    }

    async assignStudentsToLesson(lessonId: string, studentIds: string[]): Promise<Lesson | null> {
        const lesson = await this.lessonRepository.findOne({ where: { id: lessonId } });
        if (lesson) {
            lesson.students = [...lesson.students, ...studentIds];
            return this.lessonRepository.save(lesson);
        }
        return null;
    }
}
