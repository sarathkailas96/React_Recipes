import ReactPaginate from "react-paginate";

const Pagination = ({ pageCount, handlePageChange }) => {
  return (
    <ReactPaginate
      pageCount={pageCount}
      onPageChange={handlePageChange}
      containerClassName="pagination"
      activeClassName="selected"
      disabledClassName="disabled"
      nextLabel={"Next"}
      previousLabel={"Previous"}
    />
  );
};
export default Pagination;
