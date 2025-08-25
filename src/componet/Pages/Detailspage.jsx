import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { usecontext } from '../Context/Datafeching';


function Detailspage() {

  const param = useParams();
  const { posts } = useContext(usecontext);
  const filterdata = posts.filter((item) => item.id == param.id)

  return (
    <div >
      <h1 style={{ fontSize: '30px', textAlign: 'center', padding: '10px', textDecoration: 'underline' }}>{filterdata[0].title}</h1>
      <p style={{ fontSize: '30px', textAlign: 'center', padding: '20px', textDecoration: 'underline' }}>{filterdata[0].body}</p>
      {filterdata[0].image && (
       <img style={{ margin: 'auto', width: '300px', height: '300px', display: 'flex', justifyContent: 'space-around' }} src={filterdata[0].image} />
      )}
    </div>
  )
}

export default Detailspage

