import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Sentence } from '../../sentences/entities/sentence.entity.js';

@Entity()
export class Assignment {
  @PrimaryGeneratedColumn()
  id: number;
    @Column()
    title: string;

    @Column()
    content: string;

    @Column()
    createdDate: Date;

    @OneToMany(() => Sentence, 
    (sentence) => sentence.assignment)
    sentences: Sentence[];
}
