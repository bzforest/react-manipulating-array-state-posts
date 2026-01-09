import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  const [postItem, setPostItem] = useState(postData);

  const likePost = (postId) => {
    //ฟังก์ชั่นเพิ่ม Likes
    const newPostItem = [...postItem];
    const postIndex = newPostItem.findIndex((post) => post.id === postId); //หาตำแหน่งของ Index ที่ตรงกันของ post.id กับ postID
    newPostItem[postIndex].likes += 1;
    setPostItem(newPostItem);
  };

  const dislikePost = (postId) => {
    //ฟังก์ชั่น Dislikes
    const newPostItem = [...postItem];
    const postIndex = newPostItem.findIndex((post) => post.id === postId);
    if (newPostItem[postIndex].likes > 0) {
      newPostItem[postIndex].likes -= 1;
      setPostItem(newPostItem);
    }
  };
  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {postItem.map((post) => {
          return (
            <div key={post.id} class="post-item">
              <div class="post-header">
                <h2>
                  {post.title} {post.id}
                </h2>
                <div class="post-social-media-stats">
                  <span class="stats-topic">Likes: </span>
                  <span class="post-likes">{post.likes}</span>
                </div>
              </div>
              <p class="post-content">{post.content}</p>
              <div class="post-actions">
                <button
                  class="like-button"
                  onClick={() => {
                    likePost(post.id);
                  }}
                >
                  Like
                </button>
                <button
                  class="dislike-button"
                  onClick={() => {
                    dislikePost(post.id);
                  }}
                >
                  Dislike
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Posts;
