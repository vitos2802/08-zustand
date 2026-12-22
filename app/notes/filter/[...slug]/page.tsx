import { Suspense } from "react";
import {
  dehydrate,
  QueryClient,
  HydrationBoundary,
} from "@tanstack/react-query";
import NotesClient from "./Notes.client";
import { fetchNotes } from "@/lib/api";

type NotesPageProps = {
  params: Promise<{ slug: string[] }>;
};

export default function NotesPage({ params }: NotesPageProps) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NotesData params={params} />
    </Suspense>
  );
}

async function NotesData({ params }: NotesPageProps) {
  const { slug } = await params;
  const tag = slug[0] === "all" ? "" : slug[0];
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1, tag],
    queryFn: () => fetchNotes({ page: 1, tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
