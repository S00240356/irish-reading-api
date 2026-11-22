import { Injectable } from '@nestjs/common';
import { CreateAssignmentDto } from './dto/create-assignment.dto.js';
import { UpdateAssignmentDto } from './dto/update-assignment.dto.js';
import { Repository } from 'typeorm';
import { Assignment } from './entities/assignment.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
  
@Injectable()
export class AssignmentsService {
  constructor(
    @InjectRepository(Assignment)
    private assignmentRepository: Repository<Assignment>,
  ) {}

  create(createAssignmentDto: CreateAssignmentDto) {
    const assignment = 
    this.assignmentRepository.create({...createAssignmentDto,
      createdDate: new Date()
    });
    return this.assignmentRepository.save(assignment);
  }

  findAll() {
    return this.assignmentRepository.find();
  }

  findOne(id: number) {
    return this.assignmentRepository.findOne({ where: { id } });
  }

  update(id: number, updateAssignmentDto: UpdateAssignmentDto) {
    return this.assignmentRepository.update(id, updateAssignmentDto);
  }

  remove(id: number) {
    return this.assignmentRepository.delete(id);
  }
}
