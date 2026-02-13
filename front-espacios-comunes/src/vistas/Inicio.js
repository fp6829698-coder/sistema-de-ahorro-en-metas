import React from "react";
import { Carousel } from "react-bootstrap";
import banner1 from "../assets/banner1.jpg"; 
import banner2 from "../assets/banner2.jpg"; 
import banner3 from "../assets/banner3.jpg"; 
import styles from "../styles/Inicio.module.css";

export default function Inicio() {
  return (
    <div className="container-fluid p-0">
      {/* Banner tipo carrusel */}
      <Carousel fade interval={4000} className={styles.carousel}>
        
        <Carousel.Item>
          <img
            className={`d-block w-100 ${styles.bannerImg}`}
            src={banner1}
            alt="Concurso de Robótica"
          />
          <Carousel.Caption className={styles.caption}>
            <h3>Concurso de Robótica</h3>
            <p>23 y 24 de septiembre en Pascual Bravo.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className={`d-block w-100 ${styles.bannerImg}`}
            src={banner2}
            alt="Simposio Internacional de Energías"
          />
          <Carousel.Caption className={styles.caption}>
            <h3>Simposio Internacional de Energías</h3>
            <p>25 y 26 de septiembre - Teatro La Convención.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className={`d-block w-100 ${styles.bannerImg}`}
            src={banner3}
            alt="Expo Tecnológica"
          />
          <Carousel.Caption className={styles.caption}>
            <h3>Expo Tecnológica 2025</h3>
            <p>Innovación y tecnología en un solo lugar.</p>
          </Carousel.Caption>
        </Carousel.Item>

      </Carousel>
    </div>
  );
}
