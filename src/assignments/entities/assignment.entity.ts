import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { Sentence } from '../../sentences/entities/sentence.entity.js';

@Entity()
export class Assignment {
  @PrimaryGeneratedColumn()
  id: number;
    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    createdDate: Date;

    @Column({ nullable: true })
    week: string;

    @Column({ nullable: true })
    day: string;


}
