 import { useState } from "react";
import { lessons } from "../data/lessons";
import Navbar from "../components/Navbar/Navbar";
import { useNavigate } from "react-router-dom";
import "./Learn.css";

export default function Learn() {

const [search,setSearch] = useState("");

const navigate = useNavigate();

const filteredLessons = lessons.filter((item)=>

item.title
.toLowerCase()
.includes(search.toLowerCase())

);

return(

<>

<Navbar/>

<div className="learn-page">

<h1>JavaScript Learning Roadmap</h1>

<p className="subtitle">

Choose a topic and learn JavaScript
step by step from beginner to advanced.

</p>

<div className="search-box">

<input

placeholder="Search Topic..."

value={search}

onChange={(e)=>

setSearch(e.target.value)

}

/>

</div>

<div className="topic-count">

🚀 {filteredLessons.length} Topics

</div>

<div className="lesson-grid">

{

filteredLessons.map((topic)=>(

<div
key={topic.id}
className="lesson-card"
>

<h2>

{topic.title}

</h2>

<p>

{topic.shortDesc}

</p>

<button

onClick={()=>

navigate(

`/topic/${topic.id}`

)

}

>

Open Topic

</button>

</div>

))

}

</div>

</div>

</>

)

}