import "./ProfilePage.css";
import like from "./../../assets/turtle-like.png";
import selfieStickImage from "../../assets/selfiestick.png";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE_URL = "http://localhost:5500/api";

function getStoredUser() {
  try {
    const raw =
      localStorage.getItem("user") || localStorage.getItem("currentUser");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { userId: routeUserId } = useParams();
  const storedUser = getStoredUser();
  const loggedInUserId = storedUser?.id || storedUser?._id || null;
  const targetUserId = routeUserId || loggedInUserId;

  const [profile, setProfile] = useState(null);
  const [vlogs, setVlogs] = useState([]);
  const [likedVlogIds, setLikedVlogIds] = useState(() => {
    try {
      const key = loggedInUserId ? `liked_vlogs_${loggedInUserId}` : "liked_vlogs";
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedVlog, setSelectedVlog] = useState(null);
  const [activeVlogId, setActiveVlogId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isReacting, setIsReacting] = useState(false);

  useEffect(() => {
    try {
      const key = loggedInUserId ? `liked_vlogs_${loggedInUserId}` : "liked_vlogs";
      localStorage.setItem(key, JSON.stringify(likedVlogIds));
    } catch {

    }
  }, [likedVlogIds, loggedInUserId]);

  const fetchProfileAndVlogs = useCallback(async () => {
    if (!targetUserId) {
      setError("Nu ești autentificat. Intră în cont pentru a vedea profilul.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `${API_BASE_URL}/profile/${encodeURIComponent(targetUserId)}`
      );

      if (!res.ok) {
        throw new Error(`Eroare la încărcarea profilului (${res.status})`);
      }

      const data = await res.json();
      setProfile({
        id: data.user.id,
        username: data.user.username || data.user.fullName,
        subscribers: data.user.subscribers ?? 0,
        isOwner: !routeUserId || routeUserId === loggedInUserId,
      });
      setVlogs(Array.isArray(data.vlogs) ? data.vlogs : []);
    } catch (err) {
      setError(err.message || "Nu s-au putut încărca datele de pe server.");
    } finally {
      setLoading(false);
    }
  }, [targetUserId, routeUserId, loggedInUserId]);

  useEffect(() => {
    fetchProfileAndVlogs();
  }, [fetchProfileAndVlogs]);

  const activeVlog = vlogs.find((item) => item.id === activeVlogId) || null;
  const hasLikedActiveVlog = activeVlog
    ? likedVlogIds.includes(activeVlog.id)
    : false;

  const handleDeleteVlog = async (id) => {
    if (isDeleting) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/vlogs/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`Nu s-a putut șterge vlogul (${res.status})`);
      }

      setVlogs((prevVlogs) => prevVlogs.filter((vlog) => vlog.id !== id));
      setLikedVlogIds((prev) => prev.filter((vlogId) => vlogId !== id));
      if (selectedVlog?.id === id) {
        setSelectedVlog(null);
      }
      if (activeVlogId === id) {
        setActiveVlogId(null);
      }
    } catch (err) {
      setError(err.message || "Eroare la ștergerea vlogului.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleAddTurtle = async (id) => {
    if (isReacting || likedVlogIds.includes(id)) return;
    setIsReacting(true);

    const previousTurtles =
      vlogs.find((vlog) => vlog.id === id)?.turtles ?? 0;

    setLikedVlogIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setVlogs((prevVlogs) =>
      prevVlogs.map((vlog) =>
        vlog.id === id ? { ...vlog, turtles: previousTurtles + 1 } : vlog
      )
    );

    try {
      const res = await fetch(
        `${API_BASE_URL}/vlogs/${encodeURIComponent(id)}/turtle`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId: loggedInUserId }),
        }
      );

      if (!res.ok) {
        throw new Error(`Eroare la salvarea reacției (${res.status})`);
      }

      const updated = await res.json();
      if (typeof updated.turtles === "number") {
        setVlogs((prevVlogs) =>
          prevVlogs.map((vlog) =>
            vlog.id === id ? { ...vlog, turtles: updated.turtles } : vlog
          )
        );
      }
    } catch {
      setLikedVlogIds((prev) => prev.filter((vlogId) => vlogId !== id));
      setVlogs((prevVlogs) =>
        prevVlogs.map((vlog) =>
          vlog.id === id ? { ...vlog, turtles: previousTurtles } : vlog
        )
      );
    } finally {
      setIsReacting(false);
    }
  };

  const handleCreatePost = () => {
    navigate("/Adaugare_Vlog", {
      state: {
        userId: profile?.id,
        username: profile?.username,
      },
    });
  };

  return (
    <div className="page-background">
      <img src={turtleImage} alt="" className="turtle" />
      <img src={shadowImage} alt="" className="shadow" />
      <img src={selfieStickImage} alt="" className="selfie-stick" />

      <div className="profile-wrapper">
        <div className="profile-card">
          {loading ? (
            <p className="profile-status">Se încarcă profilul...</p>
          ) : error ? (
            <div className="profile-error">
              <p>{error}</p>
              <button
                type="button"
                className="btn-dark"
                onClick={fetchProfileAndVlogs}
              >
                Reîncearcă
              </button>
            </div>
          ) : (
            <>
              <div className="profile-header">
                <div className="avatar">
                  <div className="avatar-inner" />
                </div>

                <div className="user-info">
                  <p className="username">{profile?.username}</p>
                  <div className="user-meta">
                    <span className="subscribers">
                      Subscribers : {profile?.subscribers ?? 0}
                    </span>
                    {profile?.isOwner && (
                      <button type="button" className="btn-dark">
                        Edit Profile
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <hr className="divider" />

              <div className="vlogs-toolbar">
                {profile?.isOwner && (
                  <button
                    type="button"
                    className="btn-dark"
                    onClick={handleCreatePost}
                  >
                    Create Post
                  </button>
                )}
                <p className="section-title">My Vlogs</p>
                <button type="button" className="btn-dark">
                  <span className="filter-icon">▼</span>
                  Filters
                </button>
              </div>

              {vlogs.length === 0 ? (
                <p className="empty-vlogs-message">
                  Nu există vloguri publicate încă.
                </p>
              ) : (
                <div className="vlogs-grid">
                  {vlogs.map((vlog) => (
                    <div className="vlog-item" key={vlog.id}>
                      <div
                        className="thumbnail"
                        role="button"
                        tabIndex={0}
                        aria-label={`Open ${vlog.title}`}
                        onClick={() => setActiveVlogId(vlog.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveVlogId(vlog.id);
                          }
                        }}
                      >
                        <span className="play-icon">▷</span>
                      </div>

                      <div className="vlog-footer">
                        <div className="vlog-details">
                          <p className="vlog-title">{vlog.title}</p>
                          <span className="vlog-views">▶ {vlog.views}</span>
                        </div>
                        {profile?.isOwner && (
                          <button
                            type="button"
                            className="more-btn"
                            aria-label="Vlog options"
                            onClick={() => setSelectedVlog(vlog)}
                          >
                            ⋮
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {selectedVlog && (
        <div
          className="vlog-modal-backdrop"
          onClick={() => setSelectedVlog(null)}
        >
          <div
            className="vlog-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vlog-modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedVlog(null)}
            >
              ✕
            </button>

            <div className="vlog-modal-body">
              <div className="vlog-modal-preview">
                <span className="vlog-modal-play">▷</span>
              </div>

              <div className="vlog-modal-info">
                <div className="vlog-modal-field">
                  <span className="vlog-modal-label">Video name:</span>
                  <span className="vlog-modal-value">{selectedVlog.title}</span>
                </div>

                <div className="vlog-modal-field">
                  <span className="vlog-modal-label">Description:</span>
                  <span className="vlog-modal-value">
                    {selectedVlog.description}
                  </span>
                </div>

                <div className="vlog-modal-field">
                  <span className="vlog-modal-label">Tags:</span>
                  <span className="vlog-modal-value">
                    {Array.isArray(selectedVlog.tags) && selectedVlog.tags.length > 0
                      ? selectedVlog.tags.join(", ")
                      : "NONE"}
                  </span>
                </div>

                <button
                  type="button"
                  className="vlog-delete-btn"
                  disabled={isDeleting}
                  onClick={() => handleDeleteVlog(selectedVlog.id)}
                >
                  {isDeleting ? "Deleting..." : "Delete video"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeVlog && (
        <div
          className="vlog-modal-backdrop"
          onClick={() => setActiveVlogId(null)}
        >
          <div
            className="vlog-watch-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="vlog-watch-close"
              aria-label="Close video popup"
              onClick={() => setActiveVlogId(null)}
            >
              ✕
            </button>

            <div className="vlog-watch-player">
              <span className="vlog-watch-play-icon">▷</span>
            </div>

            <div className="vlog-watch-header">
              <div>
                <h2 className="vlog-watch-title">{activeVlog.title}</h2>
                <div className="vlog-watch-meta">
                  <span>{activeVlog.views}</span>
                  <span>{activeVlog.timeAgo}</span>
                  <span className="vlog-watch-tags">
                    <span>Tags:</span>
                    {(activeVlog.tags || []).map((tag) => (
                      <span className="vlog-tag-chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className={`vlog-turtle-btn ${hasLikedActiveVlog ? "is-liked" : ""}`}
                aria-label="Add turtle reaction"
                disabled={isReacting || hasLikedActiveVlog}
                onClick={() => handleAddTurtle(activeVlog.id)}
              >
                <img src={like} alt="" className="vlog-turtle-icon" />
                <span className="vlog-turtle-count">
                  {activeVlog.turtles ?? 0}
                </span>
              </button>
            </div>

            <p className="vlog-watch-description">{activeVlog.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}