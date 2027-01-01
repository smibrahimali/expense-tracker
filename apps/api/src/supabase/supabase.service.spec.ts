import { Test } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { SupabaseService } from './supabase.service.js';

describe('SupabaseService', () => {
  it('should be defined', async () => {
    const fakeConfig = {
      get: () => 'http://localhost:54321',
      getOrThrow: () => 'http://localhost:54321',
    };

    const module = await Test.createTestingModule({
      providers: [
        SupabaseService,
        { provide: ConfigService, useValue: fakeConfig },
      ],
    }).compile();

    expect(module.get(SupabaseService)).toBeDefined();
  });
});