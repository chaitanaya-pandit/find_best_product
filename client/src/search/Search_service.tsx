import React, { useEffect } from 'react'
import api from '../api/Apis'
import { useState } from 'react'

const Search_service = () => {
  const [search,setsearch] = useState<string>("")

  const search_product = async ():Promise<void> =>{
    try {
      if(search){
        console.log(search)
        const response = await api.get(`/search`,{params:{q:search}})
        console.log(response.data)
        setsearch("")
      }
      
    } catch (error) {
      console.error("Error searching product:", error);
      
    }
  }
  return (
    <div>
      <input 
        type="text" 
        placeholder='search your product' 
        value={search}
        onChange={(e) => setsearch(e.target.value)}
      />
      <button onClick={search_product}>Search</button>
    </div>
  )
}

export default Search_service