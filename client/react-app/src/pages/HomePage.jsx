import React, { useEffect, useState } from "react";
import Card from "../components/card";
import Nav from "../components/navbar";

const HomePage = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access");

    const fetchNotes = async () => {
      const response = await fetch("http://127.0.0.1:8000/api/note/", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setNotes(data);
      } else {
        console.error("Failed to load notes");
      }
    };

    fetchNotes();
  }, []);

  const handleDeleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <>
      <Nav notes={notes} setNotes={setNotes} />
      <Card notes={notes} onDelete={handleDeleteNote} />
    </>
  );
};

export default HomePage;
