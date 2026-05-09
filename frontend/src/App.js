import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [page, setPage] = useState("login");

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [notes, setNotes] = useState([]);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  /* =========================
     SIGNUP
  ========================= */

  const signup = async () => {

    const res = await fetch(
      "http://localhost:5000/api/signup",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name,
          email,
          password
        })
      }
    );

    const data = await res.json();

    alert(data.msg);

    setPage("login");

  };

  /* =========================
     LOGIN
  ========================= */

  const login = async () => {

    const res = await fetch(
      "http://localhost:5000/api/login",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data = await res.json();

    if (data.token) {

      localStorage.setItem(
        "token",
        data.token
      );

      setToken(data.token);

    } else {

      alert(data.msg);

    }

  };

  /* =========================
     FETCH NOTES
  ========================= */

  const fetchNotes = async () => {

    const res = await fetch(
      `http://localhost:5000/api/notes/page/${currentPage}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await res.json();

    setNotes(data);

  };

  useEffect(() => {

    if (token) {

      fetchNotes();

    }

  }, [token, currentPage]);

  /* =========================
     ADD NOTE
  ========================= */

  const addNote = async () => {

    if (!title || !content) {

      return alert("Fill all fields");

    }

    await fetch(
      "http://localhost:5000/api/notes",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },

        body: JSON.stringify({
          title,
          content
        })
      }
    );

    setTitle("");
    setContent("");

    fetchNotes();

  };

  /* =========================
     DELETE NOTE
  ========================= */

  const deleteNote = async (id) => {

    await fetch(
      `http://localhost:5000/api/notes/${id}`,
      {
        method: "DELETE",

        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchNotes();

  };

  /* =========================
     SEARCH NOTES
  ========================= */

  const searchNotes = async () => {

    if (!search) {

      fetchNotes();

      return;

    }

    const res = await fetch(
      `http://localhost:5000/api/notes/search/${search}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await res.json();

    setNotes(data);

  };

  /* =========================
     LOGOUT
  ========================= */

  const logout = () => {

    localStorage.removeItem("token");

    setToken(null);

  };

  /* =========================
     LOGIN PAGE
  ========================= */

  if (!token) {

    return (

      <div className="container">

        <div className="card">

          {
            page === "login" ? (

              <>
                <h2>Login</h2>

                <input
                  type="email"
                  placeholder="Enter Email"
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

                <input
                  type="password"
                  placeholder="Enter Password"
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <button onClick={login}>
                  Login
                </button>

                <p
                  className="switch"
                  onClick={() =>
                    setPage("signup")
                  }
                >
                  Create Account
                </p>

              </>

            ) : (

              <>
                <h2>Signup</h2>

                <input
                  type="text"
                  placeholder="Enter Name"
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />

                <input
                  type="email"
                  placeholder="Enter Email"
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />

                <input
                  type="password"
                  placeholder="Enter Password"
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                />

                <button onClick={signup}>
                  Signup
                </button>

                <p
                  className="switch"
                  onClick={() =>
                    setPage("login")
                  }
                >
                  Already have account?
                </p>

              </>

            )
          }

        </div>

      </div>

    );

  }

  /* =========================
     NOTES DASHBOARD
  ========================= */

  return (

    <div className="container">

      <div className="dashboard">

        <div className="topbar">

          <h1>Notes App</h1>

          <button onClick={logout}>
            Logout
          </button>

        </div>

        <div className="noteForm">

          <input
            value={title}
            placeholder="Note Title"
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <textarea
            value={content}
            placeholder="Write note..."
            onChange={(e) =>
              setContent(e.target.value)
            }
          />

          <button onClick={addNote}>
            Add Note
          </button>

        </div>

        <div className="searchBar">

          <input
            placeholder="Search notes..."
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button onClick={searchNotes}>
            Search
          </button>

        </div>

        <div className="notesGrid">

          {
            notes.map((note) => (

              <div
                className="noteCard"
                key={note._id}
              >

                <h3>{note.title}</h3>

                <p>{note.content}</p>

                <button
                  onClick={() =>
                    deleteNote(note._id)
                  }
                >
                  Delete
                </button>

              </div>

            ))
          }

        </div>

        <div className="pagination">

          <button
            onClick={() =>
              setCurrentPage(currentPage - 1)
            }

            disabled={currentPage === 1}
          >
            Prev
          </button>

          <span>
            Page {currentPage}
          </span>

          <button
            onClick={() =>
              setCurrentPage(currentPage + 1)
            }
          >
            Next
          </button>

        </div>

      </div>

    </div>

  );

}

export default App;