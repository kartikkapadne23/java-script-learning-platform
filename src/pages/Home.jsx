 import Navbar from "../components/Navbar/Navbar";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {

const navigate = useNavigate();

const topics = [
"Variables",
"Functions",
"Arrays",
"Objects",
"Loops",
"DOM"
];

return (

<>

<Navbar/>

<section className="hero">

<div className="content">

<div className="badge">
🚀 Beginner Friendly Learning Platform
</div>

<h1>
Master JavaScript
<span> Faster & Smarter</span>
</h1>

<p>
Interactive learning platform with lessons,
playground, quizzes, challenges and projects.
</p>

<div className="hero-btns">

<button
onClick={() => navigate("/learn")}
>
Start Learning
</button>

<button
className="outline"
onClick={() => {
document
.getElementById("topics")
.scrollIntoView({
behavior:"smooth"
});
}}
>
Explore Topics
</button>

</div>

<div className="mini-info">

<div>⭐ 4.9 Rating</div>

<div>🎯 Beginner → Advanced</div>

<div>🔥 Daily Practice</div>

</div>

</div>

<div className="stats">

<div
className="box"
onClick={()=>navigate("/learn")}
>

<h2>100+</h2>

<p>Interactive Lessons</p>

</div>

<div
className="box"
onClick={()=>navigate("/quiz")}
>

<h2>50+</h2>

<p>Coding Challenges</p>

</div>

<div
className="box"
onClick={()=>navigate("/playground")}
>

<h2>Live</h2>

<p>Code Playground</p>

</div>

<div className="box">

<h2>24/7</h2>

<p>Practice System</p>

</div>

</div>

</section>

<section
className="topics-section"
id="topics"
>

<h2>
Popular Topics
</h2>

<div className="topic-grid">

{

topics.map((topic,index)=>(

<div
className="topic-card"
key={index}
>

<h3>{topic}</h3>

<p>
Learn {topic} with examples,
practice and exercises.
</p>

<button
onClick={() =>
navigate(
`/learn?topic=${topic}`
)
}
>

Open Topic

</button>

</div>

))

}

</div>

</section>

<section className="cta">

<h2>

Ready To Become A JavaScript Developer?

</h2>

<p>

Start learning with theory,
examples and challenges.

</p>

<button
onClick={() =>
navigate("/learn")
}
>

Get Started Free

</button>

</section>

</>

);

}