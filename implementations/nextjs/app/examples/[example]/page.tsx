import { notFound } from 'next/navigation';
import Client from '../../Client';
import { exampleIds } from '../../../src/data';
import type { ExampleId } from '../../../src/data';
export const dynamicParams = false;
export function generateStaticParams() { return exampleIds.map(example => ({ example })); }
export default async function Page({ params }: { params: Promise<{ example: string }> }) { const { example } = await params; if (!exampleIds.includes(example as ExampleId)) notFound(); return <Client example={example as ExampleId} />; }
