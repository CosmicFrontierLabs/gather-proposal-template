import { lstat, readFile } from 'node:fs/promises';
import { TextDecoder } from 'node:util';
import katex from 'katex';
import { PNG } from 'pngjs';
import { unified } from 'unified';
import markdown from 'remark-parse';
import math from 'remark-math';

import {validatePointing} from "./pointing.mjs";

async function readAsset(path, maxBytes, optional = false) {
  let stat;
  try {
    stat = await lstat(path);
  } catch (error) {
    if (optional && error.code === 'ENOENT') return;
    throw error;
  }
  if (!stat.isFile() || stat.size > maxBytes) {
    throw new Error(path + ' must be a regular file within ' + maxBytes + ' bytes');
  }
  return readFile(path);
}

function checkBlocks(node, first) {
  const line = node.position?.start.line;
  if (node.type === 'heading' && node.depth === 1 && node !== first) {
    throw new Error('proposal.md line ' + line + ': use level-two headings after the title');
  }
  if (node.type === 'math' || node.type === 'inlineMath') {
    try {
      katex.renderToString(node.value, {
        displayMode: node.type === 'math', throwOnError: true, trust: false
      });
    } catch (error) {
      throw new Error('proposal.md line ' + line + ': ' + error.message);
    }
  }
  for (const child of node.children ?? []) checkBlocks(child, first);
}

async function validate() {
  const source = new TextDecoder('utf-8', { fatal: true }).decode(await readAsset('proposal.md', 128 * 1024));
  const forbidden = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]|\r(?!\n)/u;
  if (forbidden.test(source)) throw new Error('proposal.md contains an unsupported control character or line ending');
  const doc = unified().use(markdown).use(math).parse(source);
  const title = doc.children[0];
  if (title?.type !== 'heading' || title.depth !== 1 ||
      !/^#\s/.test(source.slice(title.position.start.offset)) ||
      title.children.length !== 1 || title.children[0].type !== 'text' ||
      !title.children[0].value.trim() || [...title.children[0].value].length > 160) {
    throw new Error('Start proposal.md with "# Your title" (plain text, up to 160 characters)');
  }
  checkBlocks(doc, title);
  const pointing = await readAsset('pointing.json', 16 * 1024, true);
  if (pointing) validatePointing(pointing);
  for (const path of ['thumbnail.png', 'cover.png']) {
    const bytes = await readAsset(path, 2 * 1024 * 1024, true);
    if (!bytes) continue;
    if (bytes.length < 33 || bytes.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
        bytes.toString('ascii', 12, 16) !== 'IHDR') throw new Error(path + ': invalid PNG header');
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    if (!width || !height || Math.max(width, height) > 4096) throw new Error(path + ': dimensions must be 1–4096 pixels');
    try { PNG.sync.read(bytes); } catch (error) { throw new Error(path + ': ' + error.message); }
  }
}
try {
  await validate();
  console.log('Proposal formatting, equations, and optional images and sky pointing passed.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
