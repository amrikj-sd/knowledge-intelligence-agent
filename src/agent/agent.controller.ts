import { Body, Controller, Delete, Get, Header, Headers, Param, Post, Query } from '@nestjs/common';
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { AgentService } from './agent.service';
import { CorpusService, DOMAINS } from '../corpus/corpus.service';
import { WEB_PAGE } from './web-page';

class AskDto {
  @IsString() @IsNotEmpty() @MaxLength(2000) question: string;
  @IsIn(['hss', 'ess']) domain: 'hss' | 'ess';
  @IsOptional() @IsString() sessionId?: string;
  @IsOptional() @IsString() docId?: string;
  @IsOptional() @IsString() patientId?: string;
  @IsOptional() @IsString() projectId?: string;
}

class SummariseDto {
  @IsIn(['hss', 'ess']) domain: 'hss' | 'ess';
  @IsString() @IsNotEmpty() docId: string;
  @IsOptional() @IsString() sessionId?: string;
}

/** Identity comes from the x-user-id header (stand-in for a verified token). Unknown or missing = guest. */
@Controller()
export class AgentController {
  constructor(private readonly agent: AgentService, private readonly corpus: CorpusService) {}

  @Get()
  @Header('content-type', 'text/html; charset=utf-8')
  page() {
    return WEB_PAGE;
  }

  @Get('status')
  status() {
    return { mode: this.agent.mode, domains: DOMAINS };
  }

  @Get('users')
  users() {
    return this.corpus.users();
  }

  @Get('documents')
  documents(@Headers('x-user-id') uid?: string, @Query('domain') domain?: 'hss' | 'ess') {
    return this.agent.documents(uid, domain);
  }

  @Post('ask')
  ask(@Body() dto: AskDto, @Headers('x-user-id') uid?: string) {
    return this.agent.ask({ ...dto, userId: uid, task: 'answer' });
  }

  @Post('summarise')
  summarise(@Body() dto: SummariseDto, @Headers('x-user-id') uid?: string) {
    return this.agent.ask({ ...dto, question: `Summarise ${dto.docId}`, userId: uid, task: 'summarise' });
  }

  @Get('access')
  access(@Headers('x-user-id') uid?: string) {
    return this.agent.access(uid);
  }

  @Get('patients/:id/history')
  history(@Param('id') id: string, @Headers('x-user-id') uid?: string) {
    return this.agent.history(uid, id);
  }

  @Get('audit')
  audit(@Headers('x-user-id') uid?: string) {
    return this.agent.auditLog(uid);
  }

  @Delete('sessions/:id')
  reset(@Param('id') id: string) {
    return this.agent.reset(id);
  }
}
