import { useState } from "react";
import { addNewPost } from "./postSlices";

import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../Users/userSlice";
import "./postAdd.css";

const PostAdd = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const onTitleChanged = (e) => setTitle(e.target.value);
  const onContentChanged = (e) => setContent(e.target.value);
  const dispatch = useDispatch();
  const [userId, setUserId] = useState("");
  const users = useSelector(getAllUsers);
  const [addRequestStatus, setAddRequestStatus] = useState("idle");

  // const OnSavePost = () => {
  //   if (title && content) {
  //     dispatch(
  //       postAdded({
  //         id: nanoid(),
  //         title,
  //         content,
  //         userId,
  //         date: new Date().toISOString(),
  //       })
  //     );
  //     setTitle("");
  //     setContent("");
  //     console.log(users);
  //   }
  // };

  const canSave =
    [title, content, userId].every(Boolean) && addRequestStatus === "idle";

  const OnSavePost = () => {
    if (canSave) {
      try {
        setAddRequestStatus("pending");
        dispatch(addNewPost({ title, body: content, userId })).unwrap();

        setTitle("");
        setContent("");
        setUserId("");
      } catch (err) {
        console.log("Failed to save the post", err);
      } finally {
        setAddRequestStatus("idle");
      }
    }
  };

  const changeAuthorName = (e) => setUserId(e.target.value);

  const usersOptions = users.map((user) => (
    <option className="optionName" key={user.id} value={user.id}>
      {user.name}
    </option>
  ));

  // const canSave = Boolean(title) && Boolean(content) && Boolean(userId);
  // console.log(canSave);

  return (
    <form className="form-cdnr">
      <label htmlFor="title">Post Title:</label>
      <input
        type="text"
        id="title"
        name="title"
        value={title}
        onChange={onTitleChanged}
        placeholder=" Title..."
      />
      <label htmlFor="author" className="label-a">
        Author:
      </label>
      <select id="author" value={userId} onChange={changeAuthorName}>
        {usersOptions}
      </select>

      <label htmlFor="content">Content:</label>
      <textarea
        id="content"
        name="content"
        value={content}
        onChange={onContentChanged}
        placeholder=" Type your content..."
      />
      <button
        className="save-post-button"
        type="button"
        onClick={OnSavePost}
        disabled={!canSave}
      >
        Save Post
      </button>
    </form>
  );
};
export default PostAdd;
