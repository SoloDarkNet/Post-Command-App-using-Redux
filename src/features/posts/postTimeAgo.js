import { parseISO, formatDistanceToNow } from "date-fns";

const PostTimeAgo = ({ timeStamp }) => {
  let timeAgo = "";

  if (timeStamp) {
    const date = parseISO(timeStamp);
    const timeperiod = formatDistanceToNow(date);
    timeAgo = `${timeperiod} ago`;
  }

  return (
    <span style={{ fontSize: 11 }}>
      &nbsp; <i>{timeAgo}</i>
    </span>
  );
};
export default PostTimeAgo;
