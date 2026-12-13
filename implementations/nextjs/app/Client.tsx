'use client';
import { App } from '../src/App';
import type { ExampleId } from '../src/data';
const base = process.env.NEXT_PUBLIC_RETOUCH_BASE_PATH || '';
const link = (id: ExampleId) => base + '/examples/' + id + '/';
export default function Client({ example = 'theme-system' }: { example?: ExampleId }) { return <App initialExample={example} framework="Next.js · React + TypeScript" links={link} />; }
