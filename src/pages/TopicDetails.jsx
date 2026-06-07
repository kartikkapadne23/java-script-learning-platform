 import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import { lessons } from "../data/lessons";
import "./TopicDetails.css";

export default function TopicDetails() {

  const { id } = useParams();

  const topic = lessons.find(
    item => item.id === Number(id)
  );

  if (!topic) {
    return (
      <>
        <Navbar />
        <div className="topic-page">
          <h1>Topic Not Found</h1>
          <p>This topic does not exist.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="topic-page">

        <h1>{topic.title}</h1>

        <p className="desc">
          {topic.deepTheory}
        </p>

        <section>
          <h2>Concept Explanation</h2>
          <p>{topic.theory}</p>
        </section>

        <section>
          <h2>Syntax</h2>
          <pre>{topic.syntax}</pre>
        </section>

        <section>
          <h2>Example</h2>
          <pre>{topic.example}</pre>
        </section>

        <section>
          <h2>Learning Flow</h2>

          <div className="flow">

            {
              topic.flow?.map((step,index)=>(
                <span key={index}>
                  {step}
                </span>
              ))
            }

          </div>

        </section>

        <section>
          <h2>Real World Uses</h2>

          <ul>
            {
              topic.uses?.map((item,index)=>(
                <li key={index}>
                  {item}
                </li>
              ))
            }
          </ul>

        </section>

        <section>
          <h2>Practice Questions</h2>

          <ul>
            {
              topic.easy?.map((q,index)=>(
                <li key={index}>
                  {q}
                </li>
              ))
            }
          </ul>

        </section>

      </div>

    </>
  );
}