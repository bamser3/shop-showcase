import "../styles/Home.css";
import MigleFont from "../fonts/MigleDisplay.ttf";

export default function Home() {
  return (
    <div className="main-page-text">
      <div
        className="title-letters title"
        style={{ fontFamily: `"MigleDisplay", sans-serif` }}
      >
        <p className="kl">K</p>
        <p className="rl">R</p>
        <p className="al">A</p>
        <p className="fl">F</p>
        <p className="tl">T</p>
      </div>
      <p>To be Shared!</p>
    </div>
  );
}
