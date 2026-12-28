import { useState } from "react";
import styles from "../../Components/MovieCard/MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const HOVER_CARD_WIDTH = 320;

function MovieCard({ movie }) {
  let genres = ["Adventure", "Action", "Thriller"];
  const [edgeClass, setEdgeClass] = useState("");
  const title = movie?.title || movie?.name || "Untitled";
  const imagePath = movie?.poster_path || movie?.backdrop_path;

  // Keep the hover card inside the row when the movie is at either end
  const handleMouseEnter = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const row = e.currentTarget.closest(".swiper").getBoundingClientRect();
    const overhang = (HOVER_CARD_WIDTH - card.width) / 2;
    if (card.left - overhang < row.left) setEdgeClass(styles.alignLeft);
    else if (card.right + overhang > row.right) setEdgeClass(styles.alignRight);
    else setEdgeClass("");
  };

  return (
    <div className={styles.cardWrapper} onMouseEnter={handleMouseEnter}>
      {/* poster image */}
      {imagePath ? (
        <img
          className={styles.poster}
          src={`${IMAGE_BASE}${imagePath}`}
          alt={title}
        />
      ) : (
        <div className={`${styles.poster} ${styles.noImage}`}>{title}</div>
      )}
      {/* hover card */}
      <div className={`${styles.hoverCard} ${edgeClass}`}>
        {/* image */}
        {imagePath ? (
          <img
            className={styles.hoverImage}
            src={`${IMAGE_BASE}${imagePath}`}
            alt=""
          />
        ) : (
          <div className={`${styles.hoverImage} ${styles.noImage}`}>
            {title}
          </div>
        )}
        {/* badge */}
        <div className={styles.badge}>Recently added</div>
        {/* button row */}
        <div className={styles.buttonsRow}>
          <FaCirclePlay
            className={styles.circleButton}
            color="white"
            size={40}
          />
          <BsPlusCircle
            className={styles.circleButton}
            color="white"
            size={40}
          />
          <GoCheckCircleFill
            className={styles.circleButton}
            color="white"
            size={40}
          />
          <IoIosArrowDropdownCircle
            className={styles.circleButtonSmall}
            color="white"
            size={40}
          />
        </div>
        {/* meta data */}
        <div className={styles.metaRow}>
          <span className={styles.tag}>U/A 16+</span>
          <span className={styles.tag}>Movie</span>
          <span className={styles.tag}>HD</span>
        </div>
        {/* genres */}
        <div className={styles.genres}>
          {genres?.map((g, index) => {
            return (
              <span key={index}>
                {g}
                {index < genres.length - 1 && (
                  <span className={styles.dot}> •</span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
