type userDataType = {
  id: number;
  userId: number;
  title: string;
  body: string;
};
import { useState } from "react";
import Pagination from "./Pagination";
import Table from "./Table";
export default function PaginatedTable({ data }: { data: userDataType[] }) {
  console.log("the data in paginated table is", data);
  const rowsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = data.slice(startIndex, startIndex + rowsPerPage);

  function handlePageChange(page: number) {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  }
  return (
    <div>
      <Table data={currentRows} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
