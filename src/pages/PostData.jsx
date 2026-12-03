import { Link } from "react-router-dom";

function PostData() {
  return (
    <div>
      <h1>post pages</h1>
      <ul>
        <li>
          <Link to="1?category=free&type=sara">post 1</Link>
        </li>
        <li>
          <Link to="2">post 2</Link>
        </li>
        <li>
          <Link to="3">post 3</Link>
        </li>
      </ul>
    </div>
  );
}

export default PostData;
