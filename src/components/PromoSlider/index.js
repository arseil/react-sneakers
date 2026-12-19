import { useContext, useEffect, useState } from 'react';
import styles from './PromoSlider.module.scss';
import { AppContext } from '../../contexts/AppContext';

export function PromoSlider({ slides = [], onAddToCart }) {
  const { sneakers } = useContext(AppContext);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const timer = setInterval(() => {
      setActiveIndex(index => (index + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeIndex, slides.length]);

  if (!slides.length) return null;

  const currentIndex = Math.min(activeIndex, slides.length - 1);

  const handlePrevious = () => {
    setActiveIndex(index => (index - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex(index => (index + 1) % slides.length);
  };

  return (
    <section
      className={styles.slider}
      aria-label="Рекомендуемые кроссовки"
      aria-roledescription="carousel"
    >
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {slides.map((slide, index) => {
            const sliderProduct = sneakers.find(item => item.id === slide.productId);

            return (
              <article className={styles.slide} key={slide.id} aria-hidden={index !== currentIndex}>
                <img
                  className={styles.image}
                  src={slide.image}
                  alt=""
                  style={{
                    objectPosition: slide.imagePosition || 'center',
                  }}
                />

                <div className={styles.content}>
                  <h2 className={styles.title} style={{ color: slide.primaryColor }}>
                    {slide.title}

                    {slide.subtitle && <span className={styles.subtitle}>{slide.subtitle}</span>}
                  </h2>

                  {slide.description && <p className={styles.description}>{slide.description}</p>}

                  <button
                    className={styles.buyButton}
                    style={{ backgroundColor: slide.primaryColor }}
                    type="button"
                    disabled={!slide.productId || !onAddToCart}
                    tabIndex={index === currentIndex ? 0 : -1}
                    onClick={() => onAddToCart(sliderProduct)}
                  >
                    Купить
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            className={`${styles.arrow} ${styles.previous}`}
            type="button"
            aria-label="Предыдущий слайд"
            onClick={handlePrevious}
          >
            <span />
          </button>

          <button
            className={`${styles.arrow} ${styles.next}`}
            type="button"
            aria-label="Следующий слайд"
            onClick={handleNext}
          >
            <span />
          </button>
        </>
      )}
    </section>
  );
}
