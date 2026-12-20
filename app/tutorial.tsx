import { Redirect } from 'expo-router';
import { useTutorialProgress } from '@/features/tutorial/progress';
import { Tutorial } from '@/features/tutorial/Tutorial';

export default function TutorialRoute() {
  const { id, progress } = useTutorialProgress();
  if (!id) return <Redirect href="/home" />;
  return progress ? <Tutorial key={id} userId={id} /> : null;
}
