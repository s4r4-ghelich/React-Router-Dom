import { Link, useParams, useSearchParams } from "react-router-dom";
const posts = [
  {
    id: 1,
    title: "HTML AND CSS",
    body: "100 SECTION",
  },
  {
    id: 2,
    title: "JAVS SCRIPT",
    body: "300 SECTION",
  },
  {
    id: 3,
    title: "REACT NATIVE",
    body: "500 SECTION",
  },
];
function SinglePost() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  console.log(searchParams.get("type"));

  const post = posts.find((p) => p.id == Number(id));

  return (
    <div>
      <h2>single post </h2>
      <div>
        <p>{post.title}</p>
        <p>{post.body}</p>
      </div>
      <Link to="/app/posts">go back to post </Link>
      <button onClick={() => setSearchParams({ name: "sasaGhelich" })}>
        update query
      </button>
    </div>
  );
}

export default SinglePost;
