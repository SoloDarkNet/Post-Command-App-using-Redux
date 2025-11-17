import { useSelector } from "react-redux";
import { getAllUsers } from "../Users/userSlice";

const PostAuthor = ({ userId }) => {
  const users = useSelector(getAllUsers);
  const author = users.find((u) => u.id === userId);
  return <span>by {author ? author.name : "Unknown author"}</span>;
};
export default PostAuthor;
