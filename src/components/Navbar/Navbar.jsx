import React from 'react'
import { NavbarMenu } from '../../mockData/data';
import { CiSearch } from "react-icons/ci";
import { IoMdMenu } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import './Navbar.css';
import { Button } from 'bootstrap';
import Flog from '../../Flog';
const Navbar= () => {
const [open, setOpen] = React.useState(false);
return (
<div>
<nav>
<div className="container flex justify-between items-center py-8">
{/*Logo seciton*/}
<div className="text-2xl flex items-center gap-2 font-bold uppercase">
<p className='roya'>رؤيا | NEWS</p>
</div>
{/*Icons seciton*/}
<div className='flex items-center gap-4 '> 
<button className='text-2xl rounded-full p-2 duration-200'>
<CiSearch/>

</button>
{/*Login */}
<button className='font-semibold rounded-md border-2 px-5 py-2 duration-200 bg-blue-950 text-white '>
<a href='https://royanews.tv/auth/login/start'>Login</a>
</button>
</div>
{/*Menu icon seciton*/}
<div>
<button
onClick={() => setOpen(!open)}
className="text-1xl rounded-full p-2 duration-200">
<IoMdMenu/>
</button>
</div>
</div>
</nav>
{/*Main section*/}
<div>
<ul className="flex justify-center items-center gap-6 text-white bg-blue-950 ">
{
NavbarMenu.map((item) =>{
return(
<li key={item.id}>
<a href={item.link}className="inline-blouck py-1 px-3 font-semibold">
{item.title}</a>

</li>
);
})}
</ul>
</div>
{/* Card section*/}
<section class="card">
<div className="container py-4">
<div class="col-lg-8 m-auto text-center">
<Flog/>
</div>
</div>

</section>
{/*Footer section */}
<section class="news py-5 bg-black text-white text-center">
<div class="container py-5">
<div class="row">
<div class="col-lg-9 m-auto text-center">
<h1 class="heading1">Roya | <span class="span1">News</span></h1>
<p class="p1">موقع اخباري اردني تابع لقناة رؤيا الفضائية ينقل لكم الاخبار المحلية الاردنية و أخبار فلسطين وأبرز الاخبار العربية و الدولية</p>
</div>
</div>
<div class="row">
<div class="col-lg-3 py-3">
<ul className="flex  justify-center items-center  gap-5 py-6">
<li><FaFacebook/></li>
<li><FaInstagram/></li>
<li><FaWhatsapp/></li>
<li><FaYoutube/></li>
<li><FaTelegram/></li>
<li><FaTiktok/></li>
</ul>
<p class="text-center "><a href='https://royanews.tv/privacy-policy'>Privacy Policy</a></p>
</div>
</div>
<p class="text-center">&copy;M44</p>
</div>
</section>
</div>
);
};
export default Navbar;
