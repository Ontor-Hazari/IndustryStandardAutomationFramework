// src/utils/dataProvider.ts
import * as fs from 'fs';
import { resolve } from 'path';

export function loadTestData(filePath: string): any {
  const rawData = fs.readFileSync(resolve(__dirname, '../../test-data/ui', filePath), 'utf-8');
  return JSON.parse(rawData);
}