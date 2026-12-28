import React from "react";
import MovieCard from "../MovieCard/MovieCard";
import Styles from "./SlideShow.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

function SlideShow({ title, movies }) {
  return (
    <div>
      <h2 className={Styles.title}> {title}</h2>

      <div className={Styles.Row}>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={10}
          slidesPerView={2.2}
          breakpoints={{
            640: { slidesPerView: 3.2 },
            900: { slidesPerView: 4.5 },
            1200: { slidesPerView: 5.8 },
          }}
        >
          {movies?.map((movie) => {
            return (
              <SwiperSlide key={movie.id}>
                <MovieCard movie={movie} />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideShow;
