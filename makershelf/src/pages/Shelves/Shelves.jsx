import React, { useState, useEffect, useRef } from "react";
import "./Shelves.css";

const Shelves = () => {
  const books = [
    {
      id: 1,
      tag: "WEB 101",
      title: "Web Development",
      purpose: "Learn how to build websites and web applications from scratch.",
      color: "terracotta",
      status: "active",
    },
    {
      id: 2,
      tag: "LINUX 101",
      title: "Connect Linux",
      purpose: "Learn how to connect to, navigate, and manage Linux systems.",
      color: "sage",
      status: "active",
    },
    {
      id: 3,
      tag: "SYS 101",
      title: "Build Linux",
      purpose: "Assemble a minimal Linux environment and understand how it boots.",
      color: "sky",
      status: "active",
    },
    {
      id: 4,
      tag: "C 101",
      title: "Systems in C",
      purpose: "Write low-level programs and understand memory management.",
      color: "cream",
      status: "active",
    },
    {
      id: 5,
      tag: "WEB 102 · SOON",
      title: "Build a Web App",
      purpose: "Full-stack architecture, databases, and deployment workflows.",
      color: "ochre",
      status: "soon",
    },
  ];

  const [booksPerRow, setBooksPerRow] = useState(4);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateBooksPerRow = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.offsetWidth;
      const bookWidth = window.innerWidth <= 768 ? 165 : 210;
      const gap = window.innerWidth <= 768 ? 16 : 24;
      const horizontalPadding = window.innerWidth <= 768 ? 20 : 48;

      const availableWidth = containerWidth - horizontalPadding;
      const calculated = Math.floor((availableWidth + gap) / (bookWidth + gap));

      // Cap at maximum 4 books per shelf
      setBooksPerRow(Math.min(4, Math.max(1, calculated)));
    };

    updateBooksPerRow();
    window.addEventListener("resize", updateBooksPerRow);
    return () => window.removeEventListener("resize", updateBooksPerRow);
  }, []);

  const rows = [];
  for (let i = 0; i < books.length; i += booksPerRow) {
    rows.push(books.slice(i, i + booksPerRow));
  }

  return (
    <section className="shelves"  id="shelf">
      <h2>Pick a Shelf.</h2>

      <div className="shelves-list" ref={containerRef}>
        {rows.map((rowBooks, rowIndex) => (
          <div key={rowIndex} className="shelf-unit">
            <div className="shelf-books">
              {rowBooks.map((book) => (
                <div
                  key={book.id}
                  className={`book-card ${book.color} ${
                    book.status === "soon" ? "is-soon" : ""
                  }`}
                >
                  <span className="book-tag">{book.tag}</span>

                  <div className="book-body">
                    <h3>{book.title}</h3>
                    <p>{book.purpose}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="shelf-plank"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Shelves;
