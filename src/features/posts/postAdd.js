import { useState } from "react";
import { postAdded } from "./postSlices";
import { nanoid } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { selectAllUsers } from "../Users/userSlice";
import "./postAdd.css";

const PostAdd = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const onTitleChanged = (e) => setTitle(e.target.value);
  const onContentChanged = (e) => setContent(e.target.value);
  const dispatch = useDispatch();
  const [userId, setUserId] = useState("");
  const users = useSelector(selectAllUsers);

  const OnSavePost = () => {
    if (title && content) {
      dispatch(
        postAdded({
          id: nanoid(),
          title,
          content,
          userId,
          date: new Date().toISOString(),
        })
      );
      setTitle("");
      setContent("");
      console.log(users);
    }
  };

  const changeAuthorName = (e) => setUserId(e.target.value);

  const usersOptions = users.map((user) => (
    <option className="optionName" key={user.id} value={user.id}>
      {user.name}
    </option>
  ));

  const canSave = Boolean(title) && Boolean(content) && Boolean(userId);
  console.log(canSave);

  return (
    <form>
      <h4>Add a New Post</h4>
      <label htmlFor="title">Post Title:</label>
      <input
        type="text"
        id="title"
        name="title"
        value={title}
        onChange={onTitleChanged}
        placeholder=" Title..."
      />
      <label htmlFor="author">Author:</label>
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
