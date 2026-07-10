import React, { useState } from 'react'
import Navigationbar from './Navigationbar'

const  ViewProducts= () => {
  const[data,changeData]=useState(
    [
      {"name":"pendant","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbFS3gByhi0Bys9cQmOMEX3tc4B0HTqwvyLUc9DxyyYA&s=10F","price":"1500"},
      {"name":"ring","avatar":"https://www.danielwellington.com/cdn/shop/files/volyoclmqz8gyvucw20v.png?v=1743430041","price":"1500"},
      {"name":"earings","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm-qTwSK7OgbM847v-DXyVYTDHBDBaklShMJU3LnSOXw&s=10","price":"1500"},
      {"name":"nose ring","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLTmkpDEo0VWO02_MEM5l6577fhT43Y2ot-tLAFung7Q&s=10","price":"1500"},
      {"name":"bracelet","avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyvY7VL83tZEiR0ls7ivCt3Icsn3KdyBI5W-CjF0awXA&s=10","price":"1500"}
    ]
  )
  return (
    <div>
      <Navigationbar />
<div className="container">
    <div className="row">
        <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              {data.map(
                (value,index)=>{
                  return(
                    <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">

<div class="card">
  <img src={value.avatar} class="card-img-top" alt="..."></img>
  <div class="card-body">
    <h5 class="card-title">{value.name}</h5>
    <p class="card-text">{value.price}</p>
    <a href="#" class="btn btn-success">Add to Cart</a>
  </div>
</div>

                </div>
                  )
                }
              )}
                
            </div>
        </div>
    </div>
</div>
    </div>
  )
}

export default  ViewProducts