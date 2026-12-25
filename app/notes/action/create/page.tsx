import { Metadata } from "next";

import NoteForm from "../../../../components/NoteForm/NoteForm";
import css from "./CreateNote.module.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Create Note",
    description: "Create a new note",
    openGraph: {
      title: "Create Note",
      description: "Create a new note",
      url: "https://notehub.com/notes/create",
      images: [
        {
          url: "/https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "NoteHub App Open Graph Image",
        },
      ],
    },
  };
}

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
