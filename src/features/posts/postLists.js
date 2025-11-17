import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectAllPosts,
  getPostsStatus,
  getPostError,
  fetchPosts,
} from "./postSlices";

import PostExcerpts from "./postExcerpts";
import PostAdd from "./postAdd";

const PostLists = () => {
  const posts = useSelector(selectAllPosts);
  const postStatus = useSelector(getPostsStatus);
  const postError = useSelector(getPostError);
  const dispatch = useDispatch();

  useEffect(() => {
    if (postStatus === "idle") {
      dispatch(fetchPosts());
    }
  }, [postStatus, dispatch]);

  let content;

  if (postStatus === "loading") {
    content = <p>Loading...</p>;
  } else if (postStatus === "fulfilled") {
    const orderedPosts = posts
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date));
    content = orderedPosts.map((post) => (
      <PostExcerpts key={post.id} post={post} />
    ));
  } else if (postStatus === "failed") {
    content = <div>{postError}</div>;
  }
  console.log("Post status:", postStatus);

  return (
    <>
      <section>
        <div className="flex">
          <h4 className="new-posts">Add new Post</h4>
          <PostAdd />
          <h4 className="previous-posts">Previous Posts</h4>
          {content}
        </div>
      </section>
    </>
  );
};

export default PostLists;
