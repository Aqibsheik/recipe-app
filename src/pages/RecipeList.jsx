import axios from 'axios'
import { useEffect,useState } from 'react'
import RecipeCard  from '../components/RecipeCard.jsx'

function RecipeList()
{
 const [recipes,setRecipes]=useState([]);

 useEffect(()=>{
    axios.get('https://dummyjson.com/recipes')
    .then(res=>setRecipes(res.data.recipes))
    .catch(err=>console.log(err))
 },[])


 return(
    <div className="container">
        <h1>Recipe Finder</h1>
        <div className="grid">
            {recipes.map(recipe=>(
                <RecipeCard key={recipe.id} recipe={recipe}/>
            ))}
        </div>
    </div>
 )
}

export default RecipeList
