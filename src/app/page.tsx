export const runtime = 'edge';

import SceneCanvas from '@/components/SceneCanvas';

export default function Page() {
  return (
    <main className="relative h-screen">
      <SceneCanvas />
    </main>
  );
}
