import React, { useState } from "react";

export function App() {
  const [text, settext] = useState("");
  
  const [mystyle, setMyStyle] = useState({
    color: "white",
    backgroundColor: "black"
  });

  const [btntext, setBtnText] = useState("Enable Light Mode");

  const ToggleStyle = () => {
    if (mystyle.backgroundColor === "black") {
      setMyStyle({
        color: "black",
        backgroundColor: "white"
      });
      setBtnText("Enable Dark Mode");
    } else {
      setMyStyle({
        color: "white",
        backgroundColor: "black"
      });
      setBtnText("Enable Light Mode");
    }
  };

  const handleUpperCase = () => settext(text.toUpperCase());
  const handleLowerCase = () => settext(text.toLowerCase());
  const handleClear = () => settext(""); // ✅ fixed

  const handleOnChange = (e) => settext(e.target.value);

  const words = text.split(" ").filter((word) => word.length !== 0).length;

  return (
    <div className="App" style={mystyle}>
      <h1>TextUtilities</h1>

      <textarea
        value={text}  // ✅ fixed
        onChange={handleOnChange}
        rows={8}
        cols={50}
        placeholder="Type Something here...!"
      ></textarea>

      <div>
        <button onClick={handleUpperCase}>UpperCase</button>
        <button onClick={handleLowerCase}>LowerCase</button>
        <button onClick={handleClear}>Clear</button>
        <button onClick={ToggleStyle}>{btntext}</button>
      </div>

      <p>{words} words and {text.length} characters</p>
      <p>{0.008 * words} Minutes read</p>

      <div>
        <h2>Preview</h2>
        <p>{text || "Nothing to preview..."}</p>
      </div>
    </div>
  );
}

export default App;