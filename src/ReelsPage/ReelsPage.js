import React, { useCallback, useEffect, useRef, useState } from "react";
import "./ReelsPage.css";
import VideoOne from "./Video_1.mp4";
import VideoTwo from "./Video_2.mp4";

// Replace the video paths / URLs here (6 videos)
const REELS = [
  { id: 1, src: VideoOne, poster: "" },
  { id: 2, src: VideoTwo, poster: "" },
  { id: 3, src: VideoOne, poster: "" },
  { id: 4, src: VideoTwo, poster: "" },
  { id: 5, src: VideoOne, poster: "" },
  { id: 6, src: VideoTwo, poster: "" },
];

// "contain" = whole video is visible inside the card (nothing is cropped)
// "cover"   = video fills the whole box (edges may be cropped)
const VIDEO_FIT = "contain";

// Where "Book for a free session" goes
const BOOK_LINK = "#";

// Must match the CSS breakpoints: desktop 3, tablet 2, mobile 1
const getPerView = () => {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(max-width: 640px)").matches) return 1;
  if (window.matchMedia("(max-width: 1024px)").matches) return 2;
  return 3;
};

const tryPlay = (video) => {
  if (!video) return;
  // React does not always set the muted property, and autoplay needs it
  video.muted = true;
  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
};

const ReelsPage = () => {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(getPerView);
  const videoRefs = useRef([]);
  const touchStartX = useRef(null);

  const maxIndex = Math.max(REELS.length - perView, 0);

  // Update perView when the screen size changes
  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Keep index inside the valid range when perView shrinks
  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  // Play only the visible cards, pause the rest (performance)
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i >= index && i < index + perView) tryPlay(video);
      else video.pause();
    });
  }, [index, perView]);

  const goPrev = useCallback(() => setIndex((p) => Math.max(p - 1, 0)), []);
  const goNext = useCallback(
    () => setIndex((p) => Math.min(p + 1, maxIndex)),
    [maxIndex]
  );

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  // Starts a video as soon as its data is ready, if the card is visible
  const handleLoadedData = (i) => {
    if (i >= index && i < index + perView) tryPlay(videoRefs.current[i]);
  };

  return (
    <section className="upskld_reels_pg_wrapper">
      <div className="upskld_reels_pg_container">
        <h1 className="upskld_reels_pg_title">Upskld Reels</h1>

        <div className="upskld_reels_pg_slider">
          <button
            type="button"
            className="upskld_reels_pg_nav upskld_reels_pg_nav_prev"
            onClick={goPrev}
            disabled={index === 0}
            aria-label="Previous reels"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div
            className="upskld_reels_pg_viewport"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="upskld_reels_pg_track"
              style={{ "--upskld_reels_index": index }}
            >
              {REELS.map((reel, i) => (
                <article className="upskld_reels_pg_card" key={reel.id}>
                  <div className="upskld_reels_pg_video_box">
                    <video
                      ref={(el) => (videoRefs.current[i] = el)}
                      className={`upskld_reels_pg_video upskld_reels_pg_video_${VIDEO_FIT}`}
                      src={reel.src}
                      poster={reel.poster || undefined}
                      muted
                      loop
                      playsInline
                      preload="auto"
                      onLoadedData={() => handleLoadedData(i)}
                    />
                  </div>
                  {/* <a className="upskld_reels_pg_book" href={BOOK_LINK}>
                    Book for a free session
                  </a> */}
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="upskld_reels_pg_nav upskld_reels_pg_nav_next"
            onClick={goNext}
            disabled={index >= maxIndex}
            aria-label="Next reels"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="upskld_reels_pg_dots" aria-hidden="true">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              className={
                i === index
                  ? "upskld_reels_pg_dot upskld_reels_pg_dot_active"
                  : "upskld_reels_pg_dot"
              }
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReelsPage;