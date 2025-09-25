import React, { useEffect, useState } from "react";
import {
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
  MdOutlineChevronRight,
  MdOutlineChevronLeft,
  MdOutlineSkipPrevious,
  MdOutlineSkipNext,
} from "react-icons/md";
import { useMediaQuery } from "react-responsive";

const TableFooter = ({
  totalRows,
  rowsPerPage,
  startIndex,
  setStartIndex,
  endIndex,
  setEndIndex,
  setPageNo,
  pageNo,
  totalPages,
  setRowsPerPage,
  setShowData,
  data,
  advancedStartDate,
  advancedEndDate,
}) => {
  const [dotHover, setDotHover] = useState(false);
  const isMobile = useMediaQuery({ query: "(max-width: 500px)" });
  const handleNextPage = () => {
    if (pageNo + 1 > totalPages) {
      return;
    }
    setPageNo(pageNo + 1);
    if (endIndex >= totalRows) {
      return;
    }
    const newStartIndex = startIndex + Number(rowsPerPage);
    const newEndIndex = endIndex + Number(rowsPerPage);
    setStartIndex(newStartIndex);
    setEndIndex(newEndIndex);
  };

  const handlePrevPage = () => {
    if (pageNo === 1) {
      return;
    }
    setPageNo(pageNo - 1);
    if (startIndex < 1) {
      return;
    }
    const newStartIndex = startIndex - rowsPerPage;
    const newEndIndex = endIndex - rowsPerPage;
    setStartIndex(newStartIndex);
    setEndIndex(newEndIndex);
  };

  const generateVisiblePageNumbers = () => {
    const visiblePages = [];
    const totalPagesToShow = isMobile ? 1 : 3;
    const totalPagestoShowEdit = isMobile ? 3 : 5;

    if (totalPages <= totalPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        visiblePages.push(i);
      }
    } else {
      const leftOffset = Math.floor((totalPagesToShow - 1) / 2);
      const rightOffset = totalPagesToShow - 1 - leftOffset;

      let startPage = pageNo - leftOffset;
      let endPage = pageNo + rightOffset;

      if (startPage <= 0 || pageNo <= 2) {
        startPage = 1;
        endPage = Math.min(totalPages, totalPagestoShowEdit);
      } else if (pageNo >= totalPages - 1) {
        endPage = totalPages;
        startPage = Math.max(1, totalPages - totalPagestoShowEdit + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        visiblePages.push(i);
      }

      if (startPage > 1) {
        visiblePages.unshift("...");
        visiblePages.unshift(1);
      }
      if (endPage < totalPages) {
        visiblePages.push("...");
        visiblePages.push(totalPages);
      }
    }

    return visiblePages;
  };

  useEffect(() => {
    setStartIndex(Number(rowsPerPage * (pageNo - 1)));
    setEndIndex(Number(rowsPerPage * (pageNo - 1) + rowsPerPage));
    const a = data?.filter((d) => {
      console.log("d", d);
      const publishedYear = parseInt(d.PublishedYear);
      if (advancedStartDate && advancedEndDate) {
        return (
          publishedYear >= advancedStartDate && publishedYear <= advancedEndDate
        );
      } else {
        return d;
      }
    });
    console.log("A", a);
    setShowData(
      a.slice(
        Number(rowsPerPage * (pageNo - 1)),
        Number(rowsPerPage * (pageNo - 1) + rowsPerPage)
      )
    );
  }, [pageNo]);

  return (
    <>
      <div className="flex h-[60px] items-center px-4 max-h-[58px] py-3 bg-white rounded-b-lg md:flex-row flex-col">
        <p className="text-xs font-medium text-black min-w-[95px] md:mb-0 mb-5">
          <span>{startIndex + 1}</span> -{" "}
          <span>{endIndex > totalRows ? totalRows : endIndex}</span> of{" "}
          <span>{totalRows}</span> items
        </p>
        <div className="flex items-center bg-[#F4F5F5] p-1 rounded-lg h-[38px] md:w-[372px] w-full border border-solid border-[#E1E5E6] mx-auto mb-5">
          <div className="bg-white flex w-full justify-between items-center px-4 py-1 rounded h-[30px]">
            <div className="flex flex-row justify-center items-center">
              <button
                className={`${
                  pageNo === 1 || startIndex < 1
                    ? "text-[#373D3E61] cursor-not-allowed"
                    : "text-[#5A6D72] cursor-pointer"
                } text-xs font-medium mr-2`}
                onClick={() => {
                  setPageNo(1);
                  setStartIndex(0);
                  setEndIndex(rowsPerPage);
                }}
              >
                <MdOutlineSkipPrevious size={20} />
              </button>
              <button
                className={`${
                  pageNo === 1 || startIndex < 1
                    ? "text-[#373D3E61] cursor-not-allowed"
                    : "text-[#5A6D72] cursor-pointer"
                } text-sm font-medium flex flex-row justify-center items-center`}
                onClick={handlePrevPage}
              >
                <MdOutlineChevronLeft size={20} />
              </button>
            </div>
            <div
              style={{ display: "flex" }}
              className="flex items-center justify-center gap-[6px] "
            >
              {generateVisiblePageNumbers().map((pageNumber, index) => (
                <React.Fragment key={index}>
                  {pageNumber === "..." ? (
                    dotHover ? (
                      <div
                        className="bg-[#373D3E14] rounded-full w-5 h-5 cursor-pointer"
                        onMouseOut={() => setDotHover(false)}
                      >
                        {index < 2 ? (
                          <MdKeyboardDoubleArrowLeft
                            color="#065B79"
                            size={"20px"}
                            onClick={() => {
                              if (pageNo - 3 < 1) {
                                setPageNo(1);
                              } else {
                                setPageNo(pageNo - 3);
                              }
                            }}
                          />
                        ) : (
                          <MdKeyboardDoubleArrowRight
                            color="#065B79"
                            size={"20px"}
                            onClick={() => {
                              if (pageNo + 3 > totalPages) {
                                setPageNo(totalPages);
                              } else {
                                setPageNo(pageNo + 3);
                              }
                            }}
                          />
                        )}
                      </div>
                    ) : (
                      <div
                        className="bg-white rounded-full w-5 h-5 flex justify-center items-center cursor-pointer text-[#5A6D72]"
                        onMouseOver={() => setDotHover(true)}
                      >
                        <span>{pageNumber}</span>
                      </div>
                    )
                  ) : (
                    <p
                      onClick={() => {
                        setPageNo(pageNumber);
                      }}
                      className={
                        pageNo === pageNumber
                          ? "bg-[#D9EBF2] rounded-full text-xs font-medium text-[#373D3E] px-[6.32px] min-w-[20px] min-h-[20px] text-center leading-4 cursor-pointer"
                          : "bg-white rounded-full text-xs font-medium text-[#373D3E] w-[20px] h-[20px] hover:bg-[#f0f0f0] text-center cursor-pointer"
                      }
                    >
                      {pageNumber}
                    </p>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex flex-row justify-center items-center">
              <button
                className={`${
                  pageNo + 1 > totalPages
                    ? "text-[#373D3E61] cursor-not-allowed"
                    : "text-[#5A6D72] cursor-pointer"
                } text-sm font-medium flex flex-row justify-center items-center mr-2`}
                onClick={handleNextPage}
              >
                <MdOutlineChevronRight size={20} />
              </button>
              <button
                className={`${
                  pageNo + 1 > totalPages
                    ? "text-[#373D3E61] cursor-not-allowed"
                    : "text-[#5A6D72] cursor-pointer"
                } text-xs font-medium`}
                onClick={() => {
                  if (true) {
                    setPageNo(totalPages);
                    setStartIndex(totalRows - rowsPerPage + totalPages);
                    setEndIndex(totalRows);
                  }
                }}
              >
                <MdOutlineSkipNext size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableFooter;
