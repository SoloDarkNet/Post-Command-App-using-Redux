import PostAdd from "./postAdd";
import PostAuthor from "./postAuthor";
import "./postLists.css";
import PostTimeAgo from "./postTimeAgo";
import ReactionButton from "./reactionButton";

const postExcerpts = ({ post }) => {
  return (
    <div className="postContainer">
      <article>
        <h3>{post.title}</h3>
        <p>{post.body.substring(0, 80)}</p>
        <p>
          <PostAuthor userId={post.userId} />
          <PostTimeAgo timeStamp={post.date} />
          <ReactionButton post={post} />
        </p>
      </article>
    </div>
  );
};

export default postExcerpts;
