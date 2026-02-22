import { test } from '@playwright/test';
import type { RequestBody } from '../api/base.api.js';

export interface HttpAttachData {
  method: string;
  url: string;
  headers: Record<string, string>;
  body?: RequestBody;
  status: number;
  elapsed: number;
  response: unknown;
}

export async function attachHttp(data: HttpAttachData): Promise<void> {
  const lines: string[] = [
    '--- Request ---',
    `Method: ${data.method}`,
    `URL: ${data.url}`,
  ];

  const customHeaders = Object.entries(data.headers).filter(
    ([key]) => key.toLowerCase() !== 'accept',
  );
  if (customHeaders.length > 0) {
    lines.push('Headers:');
    for (const [key, value] of customHeaders) {
      lines.push(`  ${key}: ${value}`);
    }
  }

  if (data.body) {
    const payload = 'form' in data.body ? data.body.form : data.body.data;
    lines.push(`Body:\n${JSON.stringify(payload, null, 2)}`);
  }

  lines.push('', '--- Response ---');
  lines.push(`Status: ${data.status}`);
  lines.push(`Time(ms): ${data.elapsed}`);
  lines.push(`Body:\n${JSON.stringify(data.response, null, 2)}`);

  await test
    .info()
    .attach(`${data.method} ${data.url}`, {
      body: lines.join('\n'),
      contentType: 'text/plain',
    })
    .catch(() => {});
}
