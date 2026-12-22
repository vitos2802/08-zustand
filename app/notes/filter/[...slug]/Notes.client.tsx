"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { fetchNotes } from "@/lib/api";
import css from "./NotesPage.module.css";

import NoteList from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import SearchBox from "@/components/SearchBox/SearchBox";

type NotesClientProps = {
  tag: string;
};

function NotesContent({ tag }: NotesClientProps) {
  const [query, setQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setQuery(value);
    setPage(1);
  }, 500);

  const { data, isSuccess } = useQuery({
    queryKey: ["notes", query, page, tag],
    queryFn: () => fetchNotes({ search: query, page, tag }),
    placeholderData: keepPreviousData,
    throwOnError: true,
    refetchOnMount: false,
  });

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox
          value={searchInput}
          onChange={(value) => {
            setSearchInput(value);
            debouncedSearch(value);
          }}
        />
        {isSuccess && data.totalPages > 1 && (
          <Pagination
            page={page}
            setPage={setPage}
            total_pages={data.totalPages}
          />
        )}
        <button
          type="button"
          className={css.button}
          onClick={() => {
            setIsCreateModalOpen(true);
          }}
        >
          Create note +
        </button>
      </header>
      {isSuccess && data.notes.length > 0 && <NoteList notes={data.notes} />}
      {isSuccess && data.notes.length === 0 && (
        <p className={css.status} role="status">
          {query ? "No notes match your search." : "No notes yet."}
        </p>
      )}
      {isCreateModalOpen && (
        <Modal onClose={() => setIsCreateModalOpen(false)}>
          <NoteForm onClose={() => setIsCreateModalOpen(false)} />
        </Modal>
      )}
    </div>
  );
}

export default function NotesClient({ tag }: NotesClientProps) {
  return <NotesContent tag={tag} />;
}
