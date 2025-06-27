import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart, FaPaperPlane, FaUserPlus, FaUserMinus } from "react-icons/fa";
import "./PublicCommunity.css";
import { Helmet } from "react-helmet-async";

const PublicCommunity = () => {
  const [communities, setCommunities] = useState([]);
  const [userId, setUserId] = useState(null);
  const [followingList, setFollowingList] = useState([]);
  const token = localStorage.getItem("authToken");

  const fetchCommunity = async () => {
    const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/community/public`);
    setCommunities(res.data);
  };

  const fetchUser = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUserId(res.data._id);
      setFollowingList(res.data.following || []);
    } catch (err) {
      console.error("User fetch error:", err);
    }
  };

  useEffect(() => {
    fetchCommunity();
    if (token) fetchUser();
  }, [token]);

  const handleFollowToggle = async (communityId, authorId) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/community/follow/${communityId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { following } = res.data;

      setFollowingList(prev =>
        following
          ? [...prev, authorId]
          : prev.filter(id => id !== authorId)
      );

      setCommunities(prev =>
        prev.map(comm =>
          comm.createdBy._id === authorId
            ? {
              ...comm,
              followers: following
                ? [...(comm.followers || []), userId]
                : (comm.followers || []).filter(id => id !== userId),
            }
            : comm
        )
      );
    } catch (err) {
      alert(err.response?.data?.error || "Follow/unfollow error");
    }
  };

  const handleLikeToggle = async (communityId) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/community/like/${communityId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const { liked } = res.data;

      setCommunities(prev =>
        prev.map(comm =>
          comm._id === communityId
            ? {
              ...comm,
              likes: liked
                ? [...(comm.likes || []), userId]
                : (comm.likes || []).filter(id => id !== userId),
            }
            : comm
        )
      );
    } catch (err) {
      console.error("Like error:", err);
    }
  };


  const handleShare = async (communityId) => {
    const url = `${window.location.origin}/community/${communityId}`; // 🔗 Final shareable URL

    if (navigator.share) {
      // ✅ Native share (mobile-friendly)
      try {
        await navigator.share({
          title: "Check out this community!",
          url,
        });
        console.log("Shared successfully");
      } catch (error) {
        console.error("Share failed:", error);
      }
    } else {
      // 📋 Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        alert("📋 Link copied to clipboard!");
      } catch (err) {
        alert("❌ Copy failed. Please try manually.");
      }
    }
  };


  return (
    <div className="public-community-container">
      <Helmet>
        <title>Public Communities | Shivraj Steel</title>
        <meta name="description" content="Explore inspiring public communities built by users. Like, follow, and share your favorite stainless steel communities today." />
        <meta name="keywords" content="public communities, steel communities, stainless steel, Shivraj Steel community, follow, like, share" />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <link rel="canonical" href="https://shindesteel.com/community" />
      </Helmet>
      
      <h2>🌐 Public Communities</h2>
      <div className="community-card-grid">
        {communities.map(item => {
          const authorId = item.createdBy._id;
          const isFollowing = followingList?.some(id => id.toString() === authorId.toString());
          const isLiked = item.likes?.some(id => id.toString() === userId);

          return (
            <div key={item._id} className="community-card">
              <div className="user-info">
                <img src={item.createdBy?.profileImage} alt="User" />
                <div className="user-details">
                  <h4>{item.createdBy.name}</h4>
                  <span>{item.createdBy.name} submitted a community</span>
                </div>
                <button
                  className={`follow-btn ${isFollowing ? "following" : ""}`}
                  onClick={() => handleFollowToggle(item._id, authorId)}
                >
                  {isFollowing ? <FaUserMinus /> : <FaUserPlus />}{" "}
                  {isFollowing ? "Following" : "Follow"}
                </button>
              </div>

              <div className="card-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="card-image">
                <img src={item.imageUrl} alt="Community" />
              </div>

              <div className="card-footer">
                <FaHeart
                  className={`icon heart ${isLiked ? "liked" : ""}`}
                  title="Like"
                  onClick={() => handleLikeToggle(item._id)}
                  style={{ color: isLiked ? "red" : "gray", cursor: "pointer" }}
                />
                <FaPaperPlane
                  className="icon send"
                  title="Share"
                  onClick={() => handleShare(item._id)}
                  style={{ cursor: "pointer" }}
                />

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PublicCommunity;
