import { useSelector } from "react-redux";
import PostAdd from "./postAdd";
import PostAuthor from "./postAuthor";
import "./postLists.css";
import PostTimeAgo from "./postTimeAgo";
import ReactionButton from "./reactionButton";

const PostLists = () => {
  const posts = useSelector((state) => state.posts);

  const orderedPosts = posts
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main>
      <section>
        <h2>Posts</h2>
        <div className="postContainer">
          <PostAdd />
          {orderedPosts.map((post) => (
            <article key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <p>
                <PostAuthor userId={post.userId} />
              </p>
              <PostTimeAgo timeStamp={post.date} />
              <ReactionButton post={post} />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default PostLists;
