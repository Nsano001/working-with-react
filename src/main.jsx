import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ShoppingApp from './App.jsx'
import ProductApp from './App.jsx'
import MenuApp from './App.jsx'
import BookApp from './App.jsx'
import AnimalApp from './App.jsx'
import StudentApp from './App.jsx'
import MessageApp from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShoppingApp />
    <ProductApp />
    <MenuApp />
    <BookApp />
    <AnimalApp />
    <StudentApp />
    <MessageApp />
  </StrictMode>,
)
