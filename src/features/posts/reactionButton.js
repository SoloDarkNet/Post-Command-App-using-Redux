import { reactionAdded } from "./postSlices";
import { useDispatch } from "react-redux";
import "./reactionBtn.css";

const reactionEmoji = {
  thumbsUp: "👍",
  wow: "😮",
  heart: "❤️",
  rocket: "🚀",
  coffee: "☕",
};

const ReactionButton = ({ post }) => {
  const dispatch = useDispatch();
  const reactionButtons = Object.entries(reactionEmoji).map(([name, emoji]) => {
    return (
      <button
        key={name}
        type="button"
        className="reactionBtn"
        onClick={() => {
          dispatch(reactionAdded({ postId: post.id, reaction: name }));
        }}
      >
        {emoji} <span className="spanColor">{post.reactions[name]}</span>
      </button>
    );
  });

  return <div className="reactionButton">{reactionButtons}</div>;
};
export default ReactionButton;
