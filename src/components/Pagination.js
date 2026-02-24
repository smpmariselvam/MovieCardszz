const Pagination = ({ page, setPage, onSearch }) => {
  const nextPage = () => {
    const newPage = page + 1;
    setPage(newPage);
    onSearch(newPage);
  };

  const prevPage = () => {
    if (page > 1) {
      const newPage = page - 1;
      setPage(newPage);
      onSearch(newPage);
    }
  };

  return (
    <div className="flex justify-center items-center gap-4 mt-8">
      <button
        onClick={prevPage}
        className="bg-gray-300 px-4 py-2 rounded"
      >
        Previous
      </button>

      <span className="font-semibold">Page {page}</span>

      <button
        onClick={nextPage}
        className="bg-gray-300 px-4 py-2 rounded"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;