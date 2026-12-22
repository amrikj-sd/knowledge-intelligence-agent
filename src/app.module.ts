import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LlmModule } from './llm/llm.module';
import { AgentModule } from './agent/agent.module';

@Module({ imports: [ConfigModule.forRoot({ isGlobal: true }), LlmModule, AgentModule] })
export class AppModule {}
