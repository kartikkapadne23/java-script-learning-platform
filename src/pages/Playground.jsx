 import { useState } from "react";
import Editor from "@monaco-editor/react";
import Navbar from "../components/Navbar/Navbar";
import "./Playground.css";

export default function Playground() {

  const [code, setCode] = useState(`console.log("Hello JavaScript");

let a = 10;
let b = 20;

console.log("Sum =", a + b);`);

  const [output, setOutput] = useState("");

  const runCode = () => {

    try {

      let logs = [];

      const customConsole = {
        log: (...args) => {
          logs.push(args.join(" "));
        }
      };

      new Function(
        "console",
        code
      )(customConsole);

      setOutput(logs.join("\n"));

    } catch (err) {

      setOutput(err.message);

    }

  };

  return (

    <>
      <Navbar />

      <div className="playground-page">

        <div className="playground-top">

          <div>

            <h1 className="playground-title">
              🚀 JavaScript Playground
            </h1>

            <p className="playground-subtitle">
              Write, Run and Test JavaScript Code
            </p>

          </div>

          <div className="action-buttons">

            <button
              className="run-btn"
              onClick={runCode}
            >
              ▶ Run Code
            </button>

            <button
              className="clear-btn"
              onClick={() => {
                setCode("");
                setOutput("");
              }}
            >
              Clear
            </button>

          </div>

        </div>

        <div className="editor-output">

          <div className="editor-panel">

            <div className="panel-header">
              📝 Code Editor
            </div>

            <Editor
              height="600px"
              theme="vs-dark"
              language="javascript"
              value={code}
              onChange={(value) =>
                setCode(value || "")
              }
              options={{
                minimap: {
                  enabled: false
                },
                fontSize: 16,
                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: "on"
              }}
            />

          </div>

          <div className="output-panel">

            <div className="panel-header">
              💻 Output Console
            </div>

            <div className="output-console">
              {output || "Run code to see output"}
            </div>

          </div>

        </div>

        <div className="bottom-section">

          <div className="card">

            <h3>📘 Example</h3>

            <pre>
{`let name = "Kartik";

console.log(name);`}
            </pre>

          </div>

          <div className="card">

            <h3>🔥 Challenge</h3>

            <p>
              Create a function that adds
              two numbers and print result.
            </p>

          </div>

          <div className="card">

            <h3>💡 Tips</h3>

            <p>
              Use console.log() to display
              output in the console panel.
            </p>

          </div>

        </div>

      </div>

    </>
  );

}