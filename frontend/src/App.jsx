import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import CreateBooks from './pages/CreateBook';
import DeleteBooks from './pages/DeleteBook';
import ShowBooks from './pages/ShowBook';
import EditBooks from './pages/EditBook';


function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/books/create' element={<CreateBooks />} />
      <Route path='/books/details/:id' element={<ShowBooks />} />
      <Route path='/books/edit/:id' element={<EditBooks />} />
      <Route path='/books/delete/:id' element={<DeleteBooks />} />
    </Routes>
  )
}

export default App