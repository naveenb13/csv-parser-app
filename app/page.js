"use client";
import "react-responsive-modal/styles.css";
import "react-datepicker/dist/react-datepicker.css";
import { useRef, useState } from "react";
import Papa from "papaparse";
import { Modal } from "react-responsive-modal";
import TableFooter from "@/components/TableFooter";
import Select from "react-select";
import DatePicker from "react-datepicker";
import { FiFilter } from "react-icons/fi";

export default function Home() {
  const options = [{ value: "published_year", label: "Published Year" }];
  const divRef = useRef(null);
  const selectref = useRef(null);

  const [data, setData] = useState(null);
  const [showData, setShowData] = useState(null);
  const [head, setHead] = useState(null);
  const [viewRow, setViewRow] = useState(null);
  const [openView, setOpenView] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);

  const [noOfRows, setNoOfRows] = useState(0);
  const [noOfPages, setNoOfPages] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [endIndex, setEndIndex] = useState(rowsPerPage);

  const [filterApplied, setFilterApplied] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [selectedFlag, setSelectedFlag] = useState("");
  const [openAdvancedFilter, setOpenAdvancedFilter] = useState(false);
  const [advancedStartDate, setAdvancedStartDate] = useState("");
  const [advancedEndDate, setAdvancedEndDate] = useState("");

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        sessionStorage.setItem("originalData", JSON.stringify(results.data));
        setData(results.data);
        setHead(Object.keys(results.data[0]));
        setNoOfRows(results.data.length);
        setNoOfPages(Math.ceil(results.data.length / rowsPerPage));
        setShowData(results.data.slice(0, rowsPerPage));
      },
      error: (error) => {
        console.error("Error parsing CSV:", error);
      },
    });
  };

  const downloadEditedCsv = () => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "csv-edited.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetData = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setSelectedFlag("");
    setFilterApplied(false);
    const original = JSON.parse(sessionStorage.getItem("originalData"));
    setData(original);
    setHead(Object.keys(original[0]));
    setNoOfRows(original?.length);
    setNoOfPages(Math.ceil(original?.length / rowsPerPage));
    setShowData(original?.slice(0, rowsPerPage));
  };

  const clearFilters = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    setSelectedFlag("");
    setFilterApplied(false);
    const a = data;
    setData(a);
    setNoOfRows(a?.length);
    setNoOfPages(Math.ceil(a?.length / rowsPerPage));
    setShowData(a?.slice(0, rowsPerPage));
  };

  const handleStartDateChange = (date) => {
    const dateFormat = new Date(date);
    const year = dateFormat.getFullYear();
    setAdvancedStartDate(year);
    setSelectedStartDate(date);
  };

  const handleEndDateChange = (date) => {
    const dateFormat = new Date(date);
    const year = dateFormat.getFullYear();
    setAdvancedEndDate(year);
    setSelectedEndDate(date);
  };

  const handleFilter = () => {
    const filteredData = data.filter((d) => {
      const publishedYear = parseInt(d.PublishedYear);
      return (
        publishedYear >= parseInt(advancedStartDate) &&
        publishedYear <= parseInt(advancedEndDate)
      );
    });
    setShowData(filteredData.slice(startIndex, endIndex));
    setNoOfRows(filteredData.length);
    setNoOfPages(Math.ceil(filteredData.length / rowsPerPage));
  };

  return (
    <div
      className={`w-full flex flex-col items-center justify-center gap-2 ${
        data && data.length > 0 ? "h-full" : "h-[100vh]"
      }`}
    >
      <p className="text-2xl font-bold text-black">CSV PARSER</p>
      {showData && showData.length > 0 && (
        <div className="flex flex-row justify-end items-end w-[90%] gap-2">
          <div className="relative">
            <div
              className={`rounded p-1 cursor-pointer text-white flex items-center ${
                filterApplied
                  ? "bg-[#00394D]"
                  : "border-[#DADADA] border border-solid"
              }`}
              ref={selectref}
              onClick={() => setOpenAdvancedFilter(!openAdvancedFilter)}
            >
              <FiFilter
                size={"17px"}
                color={filterApplied ? "#ffffff" : "#656565"}
              />{" "}
            </div>
            {openAdvancedFilter && (
              <div
                ref={divRef}
                className=" w-[190px] px-2 rounded-b-lg absolute top-7.5 right-0 z-10 bg-white pt-[12px] text-xs font-medium shadow-md pb-2 "
              >
                <p className="text-sm font-bold text-[#262626] mb-2">
                  Filter by
                </p>
                <Select
                  options={options}
                  value={selectedFlag}
                  onChange={(e) => {
                    setSelectedFlag(e);
                  }}
                />
                <div className="flex flex-col gap-2 mt-2">
                  <p className="text-xs font-semibold text-[#262626]">
                    Start date
                  </p>
                  <DatePicker
                    selected={selectedStartDate}
                    onChange={handleStartDateChange}
                    className="w-full h-[45px] text-[13px] py-2 pl-3 rounded border border-solid font-medium placeholder:text-[#848484] placeholder:text-[13px] focus:border focus:border-solid focus:border-[#00394D] focus-visible:outline-none"
                    showYearPicker
                    maxDate={new Date()}
                    dateFormat="yyyy"
                  />
                  <p className="text-xs font-semibold text-[#262626]">
                    End date
                  </p>
                  <DatePicker
                    selected={selectedEndDate}
                    onChange={handleEndDateChange}
                    className="w-full h-[45px] text-[13px] py-2 pl-3 rounded border border-solid font-medium placeholder:text-[#848484] placeholder:text-[13px] focus:border focus:border-solid focus:border-[#00394D] focus-visible:outline-none"
                    startDate={selectedStartDate}
                    minDate={selectedStartDate}
                    maxDate={new Date()}
                    showYearPicker
                    dateFormat="yyyy"
                  />
                </div>
                <div className="flex w-full justify-between items-center ">
                  <button
                    type="button"
                    className={` py-[3px] px-2 rounded w-[46%] h-8 font-medium bg-[#00394d] text-white mt-3`}
                    onClick={() => {
                      if (
                        selectedFlag &&
                        selectedStartDate &&
                        selectedStartDate
                      ) {
                        setFilterApplied(true);
                        handleFilter();
                        setOpenAdvancedFilter(false);
                      }
                    }}
                  >
                    Filter
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenAdvancedFilter(false);
                      clearFilters();
                    }}
                    className="py-[3px] px-2 rounded w-[46%] h-8 font-medium  text-[#00394d] border border-[#00394d] mt-3"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={resetData}
            className="px-3 py-2 bg-indigo-600 text-white rounded cursor-pointer"
          >
            Reset Data
          </button>
          <button
            onClick={downloadEditedCsv}
            className="px-3 py-2 bg-green-600 text-white rounded cursor-pointer"
          >
            Download Edited CSV
          </button>
        </div>
      )}
      {showData && showData.length > 0 ? (
        <div className="w-[90%] overflow-y-scroll">
          <table className="min-w-full border border-gray-300 bg-white shadow-sm rounded mb-5">
            <thead className="bg-gray-100">
              <tr>
                {head.map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2 border text-left text-sm font-semibold text-gray-700"
                  >
                    {h}
                  </th>
                ))}
                <th className="px-3 py-2 border text-left text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {showData.map((row, i) => (
                <tr
                  key={i}
                  className={`hover:bg-gray-50 ${
                    row.modified && "bg-orange-200 hover:bg-orange-200"
                  }`}
                >
                  {head.map((h) => (
                    <td
                      key={h}
                      className="px-3 py-2 border text-sm text-gray-800"
                    >
                      {row[h] || "--"}
                    </td>
                  ))}
                  <td
                    key={i}
                    className="px-3 py-2 border text-sm text-gray-800"
                  >
                    <button
                      onClick={() => {
                        setOpenView(true);
                        setViewRow(row);
                      }}
                      className="text-blue-500 hover:underline bg-blue-100 px-2 py-1 rounded mr-2 cursor-pointer md:mb-0 mb-4"
                    >
                      View
                    </button>
                    <button
                      onClick={() => {
                        setOpenEdit(true);
                        setEditRow(row);
                      }}
                      className="text-green-500 hover:underline bg-green-100 px-2 py-1 rounded mr-2 cursor-pointer"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <TableFooter
            totalPages={noOfPages}
            totalRows={noOfRows}
            rowsPerPage={rowsPerPage}
            startIndex={startIndex}
            setStartIndex={setStartIndex}
            setEndIndex={setEndIndex}
            endIndex={endIndex}
            setPageNo={setPageNo}
            pageNo={pageNo}
            setRowsPerPage={setRowsPerPage}
            setShowData={setShowData}
            data={data}
            advancedStartDate={advancedStartDate}
            advancedEndDate={advancedEndDate}
          />
        </div>
      ) : (
        <div
          className={`w-full mx-auto max-w-[90%] md:max-w-lg p-6 border-2 border-dashed rounded-lg cursor-pointer transition-colors border-gray-300 bg-gray-50 hover:border-blue-400`}
        >
          <input
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            className="hidden"
            id="fileInput"
          />
          <label
            htmlFor="fileInput"
            className="flex flex-col items-center justify-center h-32"
          >
            <svg
              className="w-10 h-10 text-gray-400 mb-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6h.1a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="text-gray-600">
              Click to browse and upload your{" "}
              <span className="font-medium">CSV file</span>
            </p>
          </label>
        </div>
      )}
      <Modal open={openView} onClose={() => setOpenView(false)} center>
        <div className="pt-8 px-2 flex flex-col justify-start items-start gap-2">
          <h2>Title - {viewRow?.Title}</h2>
          <h2>Author - {viewRow?.Author}</h2>
          <h2>Genre - {viewRow?.Genre}</h2>
          <h2>Published Year - {viewRow?.PublishedYear}</h2>
          <h2>ISBN - {viewRow?.ISBN}</h2>
        </div>
      </Modal>
      <Modal open={openEdit} onClose={() => setOpenEdit(false)} center>
        <div className="pt-8 px-2 flex flex-col justify-start items-start gap-2">
          <h2>Title</h2>
          <input
            type="text"
            value={editRow?.Title}
            className="border border-gray-300 rounded px-2 py-1 w-[300px]"
            onChange={(e) => {
              setEditRow({ ...editRow, Title: e.target.value });
            }}
          />
          <h2>Author</h2>
          <input
            type="text"
            value={editRow?.Author}
            className="border border-gray-300 rounded px-2 py-1 w-[300px]"
            onChange={(e) => {
              setEditRow({ ...editRow, Author: e.target.value });
            }}
          />
          <h2>Genre</h2>
          <input
            type="text"
            value={editRow?.Genre}
            className="border border-gray-300 rounded px-2 py-1 w-[300px]"
            onChange={(e) => {
              setEditRow({ ...editRow, Genre: e.target.value });
            }}
          />
          <h2>Published Year</h2>
          <input
            type="text"
            value={editRow?.PublishedYear}
            className="border border-gray-300 rounded px-2 py-1 w-[300px]"
            onChange={(e) => {
              setEditRow({ ...editRow, PublishedYear: e.target.value });
            }}
          />
          <h2>ISBN</h2>
          <input
            type="text"
            disabled
            value={editRow?.ISBN}
            className="border border-gray-300 rounded px-2 py-1 w-[300px] bg-gray-200"
          />
          <div className="flex flex-row justify-between items-center mt-5 w-full">
            <button
              onClick={() => {
                setOpenEdit(false);
              }}
              className="text-white hover:underline bg-gray-900 px-2 py-1 rounded mr-2 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                const newData = data.map((d) => {
                  if (d.ISBN === editRow.ISBN) {
                    return { ...editRow, modified: true };
                  }
                  return d;
                });
                setData(newData);
                setShowData(newData.slice(startIndex, endIndex));
                setOpenEdit(false);
              }}
              className="text-green-500 hover:underline bg-green-100 px-2 py-1 rounded mr-2 cursor-pointer"
            >
              Edit Details
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
