import { Suspense } from "react";
import { Metadata } from "next";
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

export async function generateMetadata({
  params,
}: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0] === "all" ? "" : slug[0];
  return {
    title: `NoteHub App - ${tag || "All"}`,
    description: `Notes filtered by ${tag || "all"} tags`,
    openGraph: {
      title: `NoteHub App - ${tag || "All"}`,
      description: `Notes filtered by ${tag || "all"} tags`,
      url: `https://08-zustand-kappa-livid.vercel.app/notes/filter/${tag || "all"}`,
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
