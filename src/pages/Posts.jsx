import { Link } from "react-router";
import { useContext } from "react";
import { PostContext } from "./postlist";
const Posts = () => {
  const context = useContext(PostContext);

  const post = context.map((pos) => {
    return (
      <Link key={pos.id} to={`posts/${pos.id}`}>
        <div
          style={{ background: "orange", padding: "20px", marginTop: "10px" }}
        >
          <h1>{pos.title}</h1>
        </div>
      </Link>
    );
  });
  return <div>{post}</div>;
};

export default Posts;
