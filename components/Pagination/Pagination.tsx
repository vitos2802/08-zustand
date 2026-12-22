import styles from "./Pagination.module.css";
import ReactPaginate from "react-paginate";

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  total_pages: number;
}

function Pagination({ page, setPage, total_pages }: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={total_pages}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => setPage(selected + 1)}
      forcePage={page - 1}
      containerClassName={styles.pagination}
      activeClassName={styles.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}

export default Pagination;
