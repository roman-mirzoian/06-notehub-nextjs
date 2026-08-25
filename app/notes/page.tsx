import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import { PER_PAGE } from '@/lib/constants';
import Notes from './Notes.client';

export const dynamic = 'force-dynamic';

export default async function NotesPage() {
  const queryClient = new QueryClient();
  const queryKey = ['notes', '', 1];

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: '' }),
  });

  const notesState = queryClient.getQueryState(queryKey);
  if (notesState?.status === 'error') {
    throw notesState.error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes />
    </HydrationBoundary>
  );
}
