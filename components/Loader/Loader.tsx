import css from "./Loader.module.css";

interface LoaderProps {
  message: string;
}

export default function Loader({ message }: LoaderProps) {
  return (
    <p className={css.loader} role="status" aria-live="polite">
      {message}
    </p>
  );
}
