import { useParams } from "react-router";
import { useContext } from "react";
import { PostContext } from "./pages/postlist";
const PostDetails = () => {
  const { id } = useParams();
  const postlist = useContext(PostContext);
  const post = postlist.find((post) => post.id === Number(id));
  console.log(post);
  if (!post) {
    return <h1>The Post With id: {id} Not Found</h1>;
  }

  return (
    <>
      <h2>Post Details Page</h2>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </>
  );
};

export default PostDetails;
