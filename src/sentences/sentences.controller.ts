import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SentencesService } from './sentences.service.js';
import { CreateSentenceDto } from './dto/create-sentence.dto.js';
import { UpdateSentenceDto } from './dto/update-sentence.dto.js';

@Controller('sentences')
export class SentencesController {
  constructor(private readonly sentencesService: SentencesService) {}

  @Post()
  create(@Body() createSentenceDto: CreateSentenceDto) {
    return this.sentencesService.create(createSentenceDto);
  }

  @Get()
  findAll() {
    return this.sentencesService.findAll();
  }

  @Get('assignment/:assignmentId')
  findByAssignmentId(@Param('assignmentId') assignmentId: string) {
    return this.sentencesService.findByAssignmentId(+assignmentId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sentencesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSentenceDto: UpdateSentenceDto) {
    return this.sentencesService.update(+id, updateSentenceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sentencesService.remove(+id);
  }


}
