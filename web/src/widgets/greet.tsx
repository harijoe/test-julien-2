import "@/index.css";

import { mountWidget } from "skybridge/web";
import { useToolInfo } from "../helpers.js";

function Greet() {
  const { output } = useToolInfo<"greet">();

  return (
    <div className="container">
      <div className="card">
        <span className="wave">👋</span>
        <div className="greeting">{output?.greeting ?? "Hello, World!"}</div>
        <div className="subtitle">Welcome to your first MCP app</div>
      </div>
    </div>
  );
}

export default Greet;

mountWidget(<Greet />);
