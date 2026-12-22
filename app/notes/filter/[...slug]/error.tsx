"use client";

interface NotesErrorProps {
  error: Error;
  retry: () => void;
}

export default function NotesError({ error }: NotesErrorProps) {
  const message = error instanceof Error ? error.message : String(error);

  return <p>Could not fetch the list of notes. {message}</p>;
}
