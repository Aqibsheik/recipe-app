import {useParams} from 'react-router-dom'
import { useEffect,useState } from 'react'
import axios from 'axios'

function RecipeDetail()
{
    const {id}=useParams()
    const [recipe,setRecipe]=useState(null)

    useEffect(()=>{
        axios.get('https://dummyjson.com/recipes/${id}')
        .then(res=>setRecipe(res.data))
        .catch(err=>console.log(err))
    },[id])


if(!recipe) return <p>Loading...</p>

return (
    <div className="detail-container">
        <h2>{recipe.name}</h2>
        <img src={recipe.image} alt={recipe.name} />
        <p><strong>Cusine:</strong>{recipe.cuisine}</p>
        <p><strong>Ingredients:</strong></p>
        <ul>
            {recipe.ingredients.map((ing,i)=><li key={i}>{ing}</li>)}
        </ul>
        <p><strong>Instructions:</strong>{recipe.instructions}</p>
    </div>
)
}

export default RecipeDetail