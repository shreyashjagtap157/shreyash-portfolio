import { execFileSync } from 'node:child_process';

const objects = execFileSync('git', ['rev-list', '--objects', '--all'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .trim().split('\n').filter(Boolean);
const ids = [...new Set(objects.map(line => line.split(' ')[0]))];
const sizes = execFileSync('git', ['cat-file', '--batch-check=%(objectname) %(objecttype) %(objectsize) %(rest)'], {
  input: ids.join('\n') + '\n',
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
}).trim().split('\n').map(line => {
  const match = line.match(/^([0-9a-f]+) (\w+) (\d+)(?: (.*))?$/);
  return match ? { oid: match[1], type: match[2], bytes: Number(match[3]), path: match[4] ?? '' } : null;
}).filter(item => item?.type === 'blob');
const total = sizes.reduce((sum, item) => sum + item.bytes, 0);
const largest = [...sizes].sort((a, b) => b.bytes - a.bytes).slice(0, 15);
console.log(JSON.stringify({
  objectCount: ids.length,
  blobCount: sizes.length,
  historicalBlobBytes: total,
  historicalBlobMiB: Number((total / 1024 / 1024).toFixed(2)),
  largestBlobs: largest,
}, null, 2));
