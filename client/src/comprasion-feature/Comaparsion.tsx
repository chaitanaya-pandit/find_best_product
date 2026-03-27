import { useState } from 'react'
import api from '../api/Apis'

const comaparsion = () => {
    const [compare_info,setcompare_info]= useState<string>("hivr")
    const compare = async ():Promise<void>=>{
    try {

        if(!compare_info){
            alert("please select the product for comparing")
        }
        const res=await api.get("/compare",{params:{q:compare_info}})
        console.log(res.data)
    } catch (error) {
        console.log(error)
        
    }
        

    } 
  return (
    <div>
        <button onClick={compare}> compare with products</button>
    </div>
  )
}

export default comaparsion