const MAX_VISIBLE_PAGES = 5;

function getPageRange(currentPage: number, totalPages: number): number[] {
  const half = Math.floor(MAX_VISIBLE_PAGES / 2);
  let start = Math.max(1, currentPage - half);
  let end = start + MAX_VISIBLE_PAGES - 1;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);
  }

  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const visiblePages = getPageRange(currentPage, totalPages);

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {/* Previous */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 border rounded text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {/* First page + ellipsis */}
      {visiblePages[0] > 1 && (
        <>
          <PageButton
            page={1}
            currentPage={currentPage}
            onPageChange={onPageChange}
          />
          {visiblePages[0] > 2 && (
            <span className="px-1 text-gray-400 select-none">…</span>
          )}
        </>
      )}

      {/* Visible page numbers */}
      {visiblePages.map((page) => (
        <PageButton
          key={page}
          page={page}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      ))}

      {/* Last page + ellipsis */}
      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
            <span className="px-1 text-gray-400 select-none">…</span>
          )}
          <PageButton
            page={totalPages}
            currentPage={currentPage}
            onPageChange={onPageChange}
          />
        </>
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 border rounded text-sm hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition"
        aria-label="Next page"
      >
        Next →
      </button>
    </div>
  );
}

function PageButton({
  page,
  currentPage,
  onPageChange,
}: {
  page: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}) {
  const isActive = page === currentPage;
  return (
    <button
      onClick={() => onPageChange(page)}
      aria-current={isActive ? "page" : undefined}
      className={`px-3 py-1 border rounded text-sm transition cursor-pointer
        ${
          isActive
            ? "bg-blue-500 text-white border-blue-500 font-semibold"
            : "hover:bg-gray-100 text-gray-700"
        }`}
    >
      {page}
    </button>
  );
}
