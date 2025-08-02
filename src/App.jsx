
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import RecipeList from './pages/RecipeList'
import RecipeDetail from './pages/RecipeDetail'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RecipeList/>}/>
        <Route path="/recipes/:id" element={<RecipeDetail/>} />
  
      </Routes>
    </Router>
  )

 
}

export default App
