import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  // 1. "คลังของ" : state คือคลังเก็บข้อมูล เปลี่ยนเมื่อไหร่ หน้าจอเปลี่ยนเมื่อนั้น
  const [countLike , setCountLike] = useState(postData)

  const likePost = (postId) => {
    // สูตร: ก๊อป -> หา -> แก้ -> เซ็ต

    // 1. [ก๊อป] : ก๊อปปี้ถาดข้อมูลออกมาทำงานที่โต๊ะใหม่ (ห้ามแก้ของเดิมโดยตรง)
    const newLike = [...countLike] 

    // 2. [หา] : หาตำแหน่งของโพสต์ที่จะแก้ (เหมือนหาว่าคนที่ชื่อนี้ นั่งเก้าอี้เบอร์ไหน)
    const postIndex = newLike.findIndex((post) => post.id === postId);

    // 3. [แก้] : จิ้มไปที่ตัวนั้น แล้วแก้ค่ามันซะ
    newLike[postIndex].likes = newLike[postIndex].likes + 1 ;

    // 4. [เซ็ต] : เอาถาดใหม่ที่แก้เสร็จแล้ว ส่งกลับไปอัปเดตที่คลัง
    setCountLike(newLike)
  };

  
  const disLikePost = (postId) => {
    // สูตรเดิม: ก๊อป -> หา -> แก้ (แบบมีเงื่อนไข) -> เซ็ต
    const newLike = [...countLike]                        // 1. ก๊อป
    const postIndex = newLike.findIndex((post) => post.id === postId); // 2. หา

    if (newLike[postIndex].likes > 0) {
        newLike[postIndex].likes = newLike[postIndex].likes - 1 ; // 3. แก้
    };

    setCountLike(newLike)                                 // 4. เซ็ต
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">

      {/* map = "แตกหน่อ" : วนลูปเอาข้อมูลในถาด มาปั๊มเป็นหน้าตา UI ทีละใบ */}
      {countLike.map((post) => {
        return (

          // key = "บัตร ปชช." : ต้องใส่ให้ React รู้ว่าใบนี้คือใบไหน (ห้ามซ้ำ)
          <div key={post.id} className="post-item">
          <div className="post-header">
            <h2>{post.title}</h2>
            <div className="post-social-media-stats">
              <span className="stats-topic">Likes: </span>
              <span className="post-likes">{post.likes}</span>
            </div>
          </div>
          <p className="post-content">
            {post.content}
          </p>
          <div className="post-actions">
            {/* onClick = "ใบสั่งงาน" : กดปุ๊บ ให้เรียกฟังก์ชันทำงานทันที */}
            <button className="like-button" onClick={() => {likePost(post.id)}}>Like</button>
            <button className="dislike-button" onClick={() => {disLikePost(post.id)}}>Dislike</button>
          </div>
        </div>

        )
    })}

      </div>
    </div>
  );
}

export default Posts;