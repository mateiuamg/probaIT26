import React, { useState } from 'react';
import like from './../../assets/turtle-like.png';
import turtleImage from '../../assets/turttle.png';
import shadowImage from '../../assets/mirror.png';
import Poza1 from './../../assets/habibi.jpg';
import Poza2 from './../../assets/orezculapte.jpg';
import Poza3 from './../../assets/imidaiunleu.jpg';
import Poza4 from './../../assets/brain.jpg';
import selfieStickImage from '../../assets/selfiestick.png';
import './Search.css';

const vlogsData = [
  {
    id: 1,
    title: 'STAI PUTIN CA MA GANDESC VLOG IT #1',
    views: '420 views',
    timeAgo: '12h ago',
    likes: 115,
    tags: ['IT', 'SEDINTA'],
    thumbnail: Poza1,
    description: 'Stai putin ca ma gandesc... ba ejti neboon ce a iesit aici, habibi come to deploy pe vineri la 17:59.',
    commentsCount: 10
  },
  {
    id: 2,
    title: 'AI DE CAPUL MEU CE AM FACUT VLOG IT #2',
    views: '310 views',
    timeAgo: '1d ago',
    likes: 64,
    tags: ['IT'],
    thumbnail: Poza2,
    description: 'Cand mananci orez cu lapte si iti pica serverul de productie chiar in mijlocul demo-ului. N-am facut nimic sefu!',
    commentsCount: 6
  },
  {
    id: 3,
    title: 'NU SE POATE ASA CEVA VLOG IT #3',
    views: '200 views',
    timeAgo: '2d ago',
    likes: 30,
    tags: ['IT'],
    thumbnail: null,
    description: 'Nu se poate asa ceva, cine v-a lucrat aici domnule? Am dat git push --force si a disparut tot sprintul.',
    commentsCount: 4
  },
  {
    id: 4,
    title: 'MERGE SI ASA IN PRODUCTIE VLOG IT #4',
    views: '200 views',
    timeAgo: '3d ago',
    likes: 30,
    tags: ['IT'],
    thumbnail: null,
    description: 'Las-o ba ca merge asa, la mine pe localhost mergea blana. Daca pica, dam un restart si zicem ca a fost de la net.',
    commentsCount: 8
  },
  {
    id: 5,
    title: 'CE AI FACUT BOBITA VLOG IT #5',
    views: '510 views',
    timeAgo: '4d ago',
    likes: 88,
    tags: ['MEME', 'RO'],
    thumbnail: null,
    description: 'Ce ai facut Bobita, ai sters baza de date fara backup? Vorba aia: atat s-a putut, mergem inainte!',
    commentsCount: 12
  },
  {
    id: 6,
    title: 'LAS-O BA CA MERGE ASA VLOG IT #6',
    views: '640 views',
    timeAgo: '5d ago',
    likes: 142,
    tags: ['IT', 'VIRAL'],
    thumbnail: null,
    description: 'Nici n-am luat, nici n-am dat, doar am comentat 400 de linii de cod ca sa dispara eroarea din consola.',
    commentsCount: 15
  }
];

const mostLikedData = [
  {
    id: 66,
    title: 'NU SE POATE ASA CEVA VLOG IT #66',
    views: '2400 views',
    timeAgo: '12h ago',
    likes: 540,
    tags: ['IT', 'SPORT', 'prea multe buguri', 'hai ba'],
    thumbnail: Poza3,
    description: 'Imi dai un leu sa-mi iau un fix la bug-ul asta? Ca deja ma uit la monitor ca pisica la 100 de lei de la buni.',
    commentsCount: 24
  },
  {
    id: 67,
    title: 'MERGE SI ASA IN PRODUCTIE VLOG IT #67',
    views: '1890 views',
    timeAgo: '1d ago',
    likes: 412,
    tags: ['IT', 'SPORT'],
    thumbnail: Poza4,
    description: 'Creierul meu la 3 dimineata incercand sa inteleaga ce a scris colegul acum 6 luni fara niciun comentariu.',
    commentsCount: 19
  },
  {
    id: 68,
    title: 'SEFULE AM REZOLVAT BUG-UL VLOG IT #68',
    views: '1520 views',
    timeAgo: '2d ago',
    likes: 320,
    tags: ['IT', 'MEME'],
    thumbnail: Poza1,
    description: 'Sefule, am rezolvat bug-ul! Bine, acum au aparut alte trei, dar ala principal nu mai e, sa moara Bibis!',
    commentsCount: 11
  },
  {
    id: 69,
    title: 'CAND MERGE CODUL DIN PRIMA VLOG IT #69',
    views: '1340 views',
    timeAgo: '3d ago',
    likes: 295,
    tags: ['IT', 'RO'],
    thumbnail: Poza2,
    description: 'Cand compileaza codul din prima fara erori si nu stii daca esti geniu sau ai uitat sa salvezi fisierul.',
    commentsCount: 9
  }
];

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [tagQuery, setTagQuery] = useState('');
  const [isTagFilterOpen, setIsTagFilterOpen] = useState(false);
  const [selectedVlog, setSelectedVlog] = useState(null);
  const [commentInput, setCommentInput] = useState('');

  const filteredVlogs = vlogsData.filter((vlog) => {
    const matchesTitle = vlog.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag =
      tagQuery.trim() === '' ||
      vlog.tags.some((tag) => tag.toLowerCase().includes(tagQuery.toLowerCase()));
    return matchesTitle && matchesTag;
  });

  const filteredMostLiked = mostLikedData.filter((vlog) => {
    const matchesTitle = vlog.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag =
      tagQuery.trim() === '' ||
      vlog.tags.some((tag) => tag.toLowerCase().includes(tagQuery.toLowerCase()));
    return matchesTitle && matchesTag;
  });

  const handleOpenVlog = (vlog) => {
    setSelectedVlog(vlog);
    setCommentInput('');
  };

  const handleCloseVlog = () => {
    setSelectedVlog(null);
    setCommentInput('');
  };

  return (
    <div className="page-background">
      <img src={turtleImage} alt="" className="turtle" />
      <img src={shadowImage} alt="" className="shadow" />
      <img src={selfieStickImage} alt="" className="selfie-stick" />

      <div className="search-page">
        <div className="main-search-wrapper">
          <div className="main-search-bar">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg
              className="search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>

        <main className="content-layout">
          <section className="vlogs-section">
            <h1 className="section-title">VLOGURI IT</h1>

            <div className="tag-filter-container">
              <button
                type="button"
                className="tag-filter-btn"
                onClick={() => setIsTagFilterOpen((prev) => !prev)}
              >
                <svg
                  className="filter-btn-icon"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="14"
                  height="14"
                >
                  <path d="M3 5h18l-7 8v6l-4 2v-8L3 5z" />
                </svg>
                Filters
              </button>

              {isTagFilterOpen && (
                <div className="tag-filter-box">
                  <span className="tag-filter-label">FILTER BY TAGS</span>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={tagQuery}
                    onChange={(e) => setTagQuery(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="vlogs-scroll-area">
              <div className="vlogs-grid">
                {filteredVlogs.map((vlog) => (
                  <article key={vlog.id} className="vlog-card">
                    <div
                      className="thumbnail-wrapper"
                      onClick={() => handleOpenVlog(vlog)}
                    >
                      {vlog.thumbnail && <img src={vlog.thumbnail} alt={vlog.title} />}
                      <div className="play-button">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <polygon points="6 4 20 12 6 20 6 4" />
                        </svg>
                      </div>
                    </div>

                    <div className="vlog-info">
                      <div className="vlog-header-row">
                        <h3 onClick={() => handleOpenVlog(vlog)}>{vlog.title}</h3>
                        <span className="likes-badge">
                          <img src={like} alt="like" className="like-icon" /> {vlog.likes}
                        </span>
                      </div>
                      <p className="views-count">{vlog.views}</p>
                      <div className="tags-row">
                        <span className="tags-label">Tags:</span>
                        {vlog.tags.map((tag, index) => (
                          <span key={index} className="tag-pill">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <aside className="most-liked-wrapper">
            <div className="phone-decoration">
              <div className="phone-clip"></div>
            </div>

            <div className="most-liked-section">
              <h2 className="section-title-small">MOST LIKED</h2>

              <div className="most-liked-scroll-area">
                <div className="most-liked-list">
                  {filteredMostLiked.map((vlog) => (
                    <article key={vlog.id} className="vlog-card sidebar-card">
                      <div
                        className="thumbnail-wrapper"
                        onClick={() => handleOpenVlog(vlog)}
                      >
                        {vlog.thumbnail && <img src={vlog.thumbnail} alt={vlog.title} />}
                        <div className="play-button">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <polygon points="6 4 20 12 6 20 6 4" />
                          </svg>
                        </div>
                      </div>

                      <div className="vlog-info">
                        <div className="vlog-header-row">
                          <h3 onClick={() => handleOpenVlog(vlog)}>{vlog.title}</h3>
                          <span className="likes-badge">
                            <img src={like} alt="like" className="like-icon" /> {vlog.likes}
                          </span>
                        </div>
                        <p className="views-count">{vlog.views}</p>
                        <div className="tags-row">
                          <span className="tags-label">Tags:</span>
                          {vlog.tags.map((tag, index) => (
                            <span key={index} className="tag-pill">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>

      {selectedVlog && (
        <div className="vlog-modal-overlay" onClick={handleCloseVlog}>
          <div className="vlog-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="vlog-modal-close"
              onClick={handleCloseVlog}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="vlog-modal-media">
              {selectedVlog.thumbnail && (
                <img src={selectedVlog.thumbnail} alt={selectedVlog.title} />
              )}
              <div className="vlog-modal-play">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </div>
            </div>

            <div className="vlog-modal-body">
              <div className="vlog-modal-top-row">
                <h2 className="vlog-modal-title">{selectedVlog.title}</h2>
                <span className="vlog-modal-likes">
                  <img src={like} alt="like" className="vlog-modal-like-icon" />
                  {selectedVlog.likes}
                </span>
              </div>

              <div className="vlog-modal-meta-row">
                <span className="vlog-modal-views">{selectedVlog.views}</span>
                <span className="vlog-modal-time">{selectedVlog.timeAgo}</span>
                <div className="vlog-modal-tags">
                  <span className="tags-label">Tags:</span>
                  {selectedVlog.tags.map((tag, index) => (
                    <span key={index} className="vlog-modal-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="vlog-modal-description">{selectedVlog.description}</p>

              <div className="vlog-modal-comments-section">
                <div className="vlog-modal-comments-count">
                  {selectedVlog.commentsCount} Comments
                </div>
                <input
                  type="text"
                  className="vlog-modal-comment-input"
                  placeholder="Leave a comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}