import React from 'react'
import item1 from './assets/pic1.jpg';
import item2 from './assets/pic2.jpg';
import item3 from './assets/pic3.jpg';
import item4 from './assets/pic4.jpg';
import item5 from './assets/pic5.jpg';
import item6 from './assets/pic6.jpg';
import item7 from './assets/pic7.jpg';
import item8 from './assets/pic8.jpg';
export default function Flog() {
return (
<div>
<div className="row">
<div class="col-lg-3 py-1">
    <ul className="flex  justify-center items-center  gap-9 py-0">
        <li> 
          <img src={item1} class="img-fluid"></img>
        </li>
        <li> 
          <img src={item2} class="img-fluid"></img>
        </li>
      </ul>
      
</div>
<div class="col-lg-3 py-3">
    <ul className="flex  justify-center items-center  gap-5 py-6">
        <li> 
          <img src={item3} class="img-fluid "></img>
        </li>
        <li> 
          <img src={item4} class="img-fluid"></img>
        </li>
      </ul>

</div>
<div class="col-lg-3 py-3">
    <ul className="flex  justify-center items-center  gap-5 py-6">
        <li> 
          <img src={item1} class="img-fluid"></img>
        </li>
        <li> 
          <img src={item2} class="img-fluid"></img>
        </li>
      </ul>

</div>
<div class="col-lg-3 py-1">
    <ul className="flex  justify-center items-center  gap-5 py-6">
        <li> 
          <img src={item3} class="img-fluid"></img>
        </li>
        <li> 
          <img src={item4} class="img-fluid"></img>
        </li>
      </ul>

</div>
</div>
</div>
)
}
