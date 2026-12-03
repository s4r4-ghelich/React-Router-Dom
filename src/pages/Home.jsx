import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      Home page /<Link to="posts"> ? link to post</Link>
    </div>
  );
}

export default Home;
