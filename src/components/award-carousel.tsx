"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";

import { Icon } from "@/components/icon";
import type { AwardPhoto } from "@/content/site";

export function AwardCarousel({ photos }: { photos: readonly AwardPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const startPoint = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const carouselId = useId();
  const photo = photos[activeIndex];

  if (!photo) return null;

  function move(direction: number) {
    setActiveIndex((index) => (index + direction + photos.length) % photos.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  }

  function handlePointerDown(event: PointerEvent<HTMLAnchorElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    startPoint.current = { x: event.clientX, y: event.clientY };
    swiped.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: PointerEvent<HTMLAnchorElement>) {
    const start = startPoint.current;
    startPoint.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <div className="award-carousel" role="region" aria-roledescription="carrossel" aria-label="Fotos da premiação ABES" onKeyDown={handleKeyDown}>
      <figure className="award-carousel__slide" id={`${carouselId}-slide`} role="group" aria-roledescription="slide" aria-label={`${activeIndex + 1} de ${photos.length}`}>
        <a
          className="award-carousel__image"
          href={photo.src}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { startPoint.current = null; }}
          onClickCapture={(event) => {
            if (swiped.current) {
              event.preventDefault();
              swiped.current = false;
            }
          }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(max-width: 612px) calc(100vw - 2rem), (max-width: 820px) 580px, (max-width: 1344px) calc((100vw - 6rem) / 2), 624px"
            draggable={false}
          />
          <span className="sr-only"> (ampliar imagem em nova aba)</span>
        </a>
      </figure>

      {photos.length > 1 && (
        <div className="award-carousel__controls">
          <div className="award-carousel__meta">
            <span className="award-carousel__count" aria-hidden="true">{String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
            {photo.credit && (
              <a className="award-carousel__credit" href={photo.credit.url} target="_blank" rel="noopener noreferrer">
                {photo.credit.label} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
          <div className="award-carousel__dots" role="group" aria-label="Escolher foto">
            {photos.map((item, index) => (
              <button
                type="button"
                key={item.src}
                aria-label={`Mostrar foto ${index + 1}: ${item.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                aria-controls={`${carouselId}-slide`}
                onClick={() => setActiveIndex(index)}
              ><span /></button>
            ))}
          </div>
          <div className="award-carousel__arrows">
            <button type="button" aria-label="Foto anterior" aria-controls={`${carouselId}-slide`} onClick={() => move(-1)}><span className="award-carousel__previous"><Icon name="arrow" /></span></button>
            <button type="button" aria-label="Próxima foto" aria-controls={`${carouselId}-slide`} onClick={() => move(1)}><Icon name="arrow" /></button>
          </div>
        </div>
      )}
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">Foto {activeIndex + 1} de {photos.length}: {photo.title}</span>
    </div>
  );
}
