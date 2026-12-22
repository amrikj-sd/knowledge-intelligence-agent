import { Module } from '@nestjs/common';
import { AgentController } from './agent.controller';
import { AgentService } from './agent.service';
import { CorpusService } from '../corpus/corpus.service';

@Module({ controllers: [AgentController], providers: [AgentService, CorpusService] })
export class AgentModule {}
