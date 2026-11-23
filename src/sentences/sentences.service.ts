import { Injectable } from '@nestjs/common';
import { CreateSentenceDto } from './dto/create-sentence.dto.js';
import { UpdateSentenceDto } from './dto/update-sentence.dto.js';
import { Repository } from 'typeorm';
import { Sentence } from './entities/sentence.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Assignment } from '../assignments/entities/assignment.entity.js';

@Injectable()
export class SentencesService {
  constructor(
    @InjectRepository(Sentence)
    private readonly sentencesRepository: Repository<Sentence>,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>
  ) {}

  async create(createSentenceDto: CreateSentenceDto) {
    // Find the assignment by ID
    const assignment = await 
    this.assignmentRepository.findOne(
      { where: { id: createSentenceDto.assignmentId } 
    });
    // Check if the assignment exists
    if (!assignment) {
      throw new Error(`Assignment with id ${createSentenceDto.assignmentId} not found`);
    }
    // Create a new sentence and associate it with the assignment
    const sentence = this.sentencesRepository.create(
      {text:createSentenceDto.text, assignment: assignment});
    
      return this.sentencesRepository.save(sentence);
  }

  findAll() {
    return this.sentencesRepository.find();;
  }

  findOne(id: number) {
    return `This action returns a #${id} sentence`;
  }

  update(id: number, updateSentenceDto: UpdateSentenceDto) {
    return `This action updates a #${id} sentence`;
  }

  remove(id: number) {
    return `This action removes a #${id} sentence`;
  }

  async findByAssignmentId(assignmentId: number) {
    const assignment = await this.assignmentRepository.findOne({ 
      where: { id: assignmentId } });
    if (!assignment) {
      throw new Error(`Assignment with id ${assignmentId} not found`);
    }
    return this.sentencesRepository.find({ 
      where: { assignment: { id: assignmentId } } });
  }
}
