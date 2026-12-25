import { Suspense } from "react";
import { Metadata } from "next";
import { dehydrate, QueryClient } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NoteDetailsClient from "./NoteDetails.client";
import { Note } from "@/types/note";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const note = await fetchNoteById(id);

  return {
    title: `NoteHub App - ${note.title}`,
    description: `Details for note: ${note.content.slice(0, 100)}...`,
    openGraph: {
      title: `NoteHub App - ${note.title}`,
      description: `Details for note: ${note.content.slice(0, 100)}...`,
      url: `https://08-zustand-kappa-livid.vercel.app/notes/${id}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "NoteHub App Open Graph Image",
        },
      ],
    },
  };
}

export default function NoteDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading, please wait...</p>}>
      <NoteDetailsData params={params} />
    </Suspense>
  );
}

async function NoteDetailsData({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery<Note>({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return <NoteDetailsClient dehydratedState={dehydrate(queryClient)} />;
}
