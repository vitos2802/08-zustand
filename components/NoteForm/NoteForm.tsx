"use client";

import css from "./NoteForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useNoteDraftStore } from "@/lib/store/noteStore";
import { NOTE_TAGS } from "../../types/note";
import { createNote } from "@/lib/api";
import RequestErrorMessage from "../ErrorMessage/ErrorMessage";
import Loader from "../Loader/Loader";

function NoteForm() {
  const router = useRouter();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const queryClient = useQueryClient();
  const createNoteMutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["notes"] });
      clearDraft();
      router.push("/notes/filter/all");
    },
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };

  function handleSubmit(formData: FormData) {
    const title = formData.get("title");
    const content = formData.get("content");
    const tagValue = formData.get("tag");
    const tag = NOTE_TAGS.find((validTag) => validTag === tagValue);

    if (typeof title !== "string" || typeof content !== "string" || !tag) {
      throw new Error("Invalid note form data");
    }

    createNoteMutation.mutate({ title, content, tag: tag });
  }

  const handleCancel = () => router.push("/notes/filter/all");

  return (
    <form className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          minLength={3}
          maxLength={50}
          required
          defaultValue={draft?.title}
          onChange={handleChange}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          maxLength={500}
          defaultValue={draft?.content}
          onChange={handleChange}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          defaultValue={draft?.tag || NOTE_TAGS[0]}
          required
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          formAction={handleSubmit}
          className={css.submitButton}
          disabled={createNoteMutation.isPending}
        >
          Create note
        </button>
      </div>
      {createNoteMutation.isPending && <Loader message="Creating note..." />}
      {createNoteMutation.isError && (
        <RequestErrorMessage message={createNoteMutation.error.message} />
      )}
    </form>
  );
}

export default NoteForm;
