import React, { useEffect, useState } from "react";
import date from "../assets/icons/date.svg";
import edit from "../assets/icons/edit.svg";
import del from "../assets/icons/delete.svg";

const Card = ({ notes, onDelete }) => {
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [deleteModal, setDeleteModal] = useState({
    open: false,
    noteId: null,
  });

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("access");
      const response = await fetch(`http://127.0.0.1:8000/api/note/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        onDelete(id);
        setDeleteModal({ open: false, noteId: null });

        setShowDeleteAlert(true);
        setTimeout(() => setShowDeleteAlert(false), 3000);
      } else {
        console.error("Failed to delete note");
      }
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  return (
    <div className="flex flex-wrap justify-start">
      {notes.map((note) => (
        <div
          key={note.id}
          className="group relative overflow-hidden bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 w-80 m-4 sm:m-6 p-6 hover:-translate-y-1 cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 opacity-0 group-hover:opacity-100 blur-xl transition-opacity"></div>

          <div className="relative z-10">
            <h5 className="text-xl font-semibold text-gray-900 mb-1 truncate">
              {note.title}
            </h5>

            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
              {note.body}
            </p>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center text-gray-400 text-xs">
                <img
                  src={date}
                  width={15}
                  alt="date icon"
                  className="mr-1 opacity-70"
                />
                <span>Created:</span>
                <span className="ml-1 font-medium text-gray-500">
                  {new Date(note.date_created).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  title="Edit"
                >
                  <img src={edit} width={20} alt="edit" />
                </button>
                <button
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  title="Delete"
                  onClick={() =>
                    setDeleteModal({ open: true, noteId: note.id })
                  }
                >
                  <img src={del} width={20} alt="delete" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {deleteModal.open && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
          <div className="bg-white rounded-xl p-6 w-80 shadow-lg flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Are you sure you want to delete this note?
            </h3>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                onClick={() => setDeleteModal({ open: false, noteId: null })}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                onClick={() => handleDelete(deleteModal.noteId)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteAlert && (
        <div className="fixed top-20 right-4 z-50 max-w-xs w-full">
          <div
            className="bg-green-100 text-green-800 p-4 rounded-lg shadow-md"
            role="alert"
          >
            <span className="font-semibold text-[15px] inline-block mr-4">
              Deleted!
            </span>
            <span className="block text-sm font-medium sm:inline max-sm:mt-2">
              Note deleted successfully.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Card;
