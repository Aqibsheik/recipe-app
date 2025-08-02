import { useState } from "react";
import {useNavigate} from 'react-router-dom'


function RecipeCard({recipe})
{
    
    const navigate=useNavigate()

    return (
        <div className="card" onClick={()=>navigate('/recipes/${recipe.id}')}>
            <img src={recipe.image} alt={recipe.name} />
            <div className="card-content">
                <h3>{recipe.name}</h3>
                <p>{recipe.cuisine}</p>
                
            </div>
        </div>
    )
}

export default RecipeCard