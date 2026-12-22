"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { fetchNoteById } from "@/lib/api";
import Modal from "@/components/Modal/Modal";
import css from "./NotePreview.module.css";

function NotePreviewContent() {
  const { id } = useParams<{ id: string }>();
  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  const router = useRouter();

  const close = () => router.back();

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  if (!note) {
    return <p>Note not found</p>;
  }

  return (
    <Modal onClose={close}>
      <div className={css.container}>
        <div className={css.item}>
          <button type="button" className={css.backBtn} onClick={close}>
            Back
          </button>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <div className={css.tag}>{note.tag}</div>
          <div className={css.content}>{note.content}</div>
          <div className={css.date}>{note.createdAt}</div>
        </div>
      </div>
    </Modal>
  );
}

export default function NotePreviewClient() {
  return <NotePreviewContent />;
}
