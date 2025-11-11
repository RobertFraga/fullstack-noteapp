import { useState, useEffect } from "react";
import profile from "../assets/icons/profile2.svg";
import bell from "../assets/icons/bell2.svg";
import search from "../assets/icons/search.svg";

const NavBar = ({ notes, setNotes }) => {
  const [owner, setOwner] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/login";
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("access");
    if (!token) {
      console.error("No access token found");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/note/post/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, body }),
      });

      if (response.ok) {
        const newNote = await response.json();
        setNotes([newNote, ...notes]);
        console.log("Note added:", newNote);
        setTitle("");
        setBody("");
        setIsOpen(false);

        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
      } else {
        const errorData = await response.json();
        console.error("Failed to add note:", errorData);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("access");

    const fetchOwner = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/user/profile/",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setOwner(data); // ✅ directly store the user object
        } else {
          console.error("Failed to fetch user profile");
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    fetchOwner();
  }, []);

  return (
    <>
      <nav className="backdrop-blur-md bg-white/70 border-b border-gray-200 px-6 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <form className="relative w-full max-w-md">
          <input
            type="search"
            placeholder="Search notes..."
            className="w-full bg-gray-50/60 pl-10 pr-4 py-2 text-sm text-gray-700 placeholder-gray-400 border border-gray-200 rounded-xl shadow-inner focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          />
          <img
            src={search}
            alt="search icon"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 opacity-60"
          />
        </form>

        <div className="flex items-center gap-6">
          <button className="relative hover:scale-110 transition hidden sm:inline">
            <img
              src={bell}
              alt="notifications"
              className="h-5 w-5 opacity-80 hover:opacity-100"
            />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
          </button>

          {owner && (
            <div
              className="flex items-center gap-3 bg-gray-50/60 px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-100 transition cursor-pointer"
              onClick={handleLogout}
            >
              <img
                src={profile}
                alt="profile"
                className="w-8 h-8 sm:w-8 sm:h-8 rounded-full object-cover border border-gray-300"
              />
              <span className="hidden sm:inline text-sm font-medium text-gray-700">
                {owner.name || owner.username}
              </span>
            </div>
          )}
        </div>
      </nav>

      {showAlert && (
        <div className="fixed top-20 right-4 z-50 max-w-xs w-full">
          <div
            className="bg-green-100 text-green-800 p-4 rounded-lg shadow-md"
            role="alert"
          >
            <span className="font-semibold text-[15px] inline-block mr-4">
              Success!
            </span>
            <span className="block text-sm font-medium sm:inline max-sm:mt-2">
              Note created successfully.
            </span>
          </div>
        </div>
      )}

      <div className="fixed bottom-4 right-4 z-50">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-1.5 bg-blue-600 text-white text-sm font-medium rounded-full px-4 py-2 shadow hover:bg-blue-700 active:scale-95 transition-all"
        >
          <span className="text-base font-semibold">+</span>
          Add
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-80 p-6 relative animate-fadeIn">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Add New Note
            </h2>

            <form className="flex flex-col gap-3" onSubmit={handleAddNote}>
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                placeholder="Your note..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
              <button
                type="submit"
                className="mt-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg px-4 py-2 transition-all"
              >
                Save Note
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;
