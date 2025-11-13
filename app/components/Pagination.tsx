type Props = {
  page: number;
  setPage: (value: number) => void;
};

export default function Pagination({ page, setPage }: Props) {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Anterior
      </button>
      <span style={{ margin: "0 1rem" }}>Página {page}</span>
      <button disabled={page === 5} onClick={() => setPage(page + 1)}>
        Siguiente
      </button>
    </div>
  );
}
