import './style.css'
import Trash from '../../assets/icons8-lixo.svg'
import api from '../../services/api'
import React, { useState, useEffect, useRef, use } from 'react';
import Edit from '../../assets/icons8-edit-100.png'


function Home() {

  const [books, setBooks] = useState([]); // useState para reatividade

  const inputTitle = useRef()
  const inputAuthor = useRef()
  const inputIsbn = useRef()
  const inputPublicationYear = useRef()
  const inputAvailableCopies = useRef()


  //Estados do formulário
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [publication_year, setPublicationYear] = useState("");
  const [available_copies, setAvailableCopies] = useState("");
  const [editingId, setEditingId] = useState("");
  const [bookId, setBookId] = useState("");



  const handleEdit = (book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setIsbn(book.isbn);
    setPublicationYear(book.publication_year);
    setAvailableCopies(book.available_copies);
    setEditingId(true);
  }

  async function getBooks() {
    try {
      console.log("Entrando no get");
      const response = await api.get('/allBooks');
      setBooks(response.data); // atualiza o state
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  }

  async function createBook() {
    await api.post('/newBook', {
      title: inputTitle.current.value,
      author: inputAuthor.current.value,
      isbn: inputIsbn.current.value,
      publication_year: inputPublicationYear.current.value,
      available_copies: inputAvailableCopies.current.value
    }
    )

    getBooks();

  }

  async function deleteBook(id) {
    await api.delete(`/${id}`)
    getBooks();
  }

  async function updateBook(id) {
    await api.put(`/${id}`,
      {
        title: inputTitle.current.value,
        author: inputAuthor.current.value,
        isbn: inputIsbn.current.value,
        publication_year: inputPublicationYear.current.value,
        available_copies: inputAvailableCopies.current.value
      }
    )
    getBooks();
  }

  useEffect(() => {
    getBooks();
  }, []);


  return (

    <div className='container'>
      <form >
        <h1>{editingId ? "Editar o livro" : "Cadastro de livro"}</h1>
        <input placeholder='Title' name='title' type='text' ref={inputTitle} value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder='Author' name='author' type='text' ref={inputAuthor} value={author} onChange={(e) => setAuthor(e.target.value)} />
        <input placeholder='ISBN' name='isbn' type='text' ref={inputIsbn} value={isbn} onChange={(e) => setIsbn(e.target.value)} />
        <input placeholder='Publication Year' name='publicationYear' type='number' ref={inputPublicationYear} value={publication_year} onChange={(e) => setPublicationYear(e.target.value)} />
        <input placeholder='Available Copies' name='availableCopies' type='number' ref={inputAvailableCopies} value={available_copies} onChange={(e) => setAvailableCopies(e.target.value)} />
        <button type='button'
          onClick={() => {
            if (editingId) {
              updateBook(bookId);
            } else {
              createBook();
            }
            setEditingId(false);
            setTitle("");
            setAuthor("");
            setPublicationYear("");
            setAvailableCopies("");
            setIsbn("");
          }}

        >Salvar</button>
      </form>
      {books.map(book => (
        <div key={book.id} className='card'>
          <div>
            <p>Title: <span>{book.title}</span></p>
            <p>Author: <span>{book.author}</span> </p>
            <p>ISBN: <span>{book.isbn}</span></p>
            <p>Publication Year: <span>{book.publication_year}</span></p>
            <p>Available Copies: <span>{book.available_copies}</span></p>
          </div>
          <div>
            <button onClick={() => {
              setBookId(book.id);
              handleEdit(book);
            }}>
              <img src={Edit} />
            </button>
          </div>
          <div>
            <button onClick={() => deleteBook(book.id)}>
              <img src={Trash} />
            </button>
          </div>
        </div>

      ))}


    </div>

  )
}

export default Home
