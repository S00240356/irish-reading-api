import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Assignment } from '../../assignments/entities/assignment.entity.js';

@Entity()
export class Sentence{
  @PrimaryGeneratedColumn()
  id: number;
  
    @Column()
    text: string;

    @ManyToOne(() => Assignment, (assignment) => assignment.sentences)
    assignment: Assignment;
}
