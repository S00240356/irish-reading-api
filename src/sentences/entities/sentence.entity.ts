import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { Assignment } from '../../assignments/entities/assignment.entity.js';

@Entity()
export class Sentence{
  @PrimaryGeneratedColumn()
  id: number;
  
    @Column()
    text: string;

    @ManyToOne(() => Assignment)
    assignment: Assignment;

}
