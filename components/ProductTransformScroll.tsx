"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { product } from "@/data/product";

interface ProductTransformScrollProps {
  children?: React.ReactNode;
}

export default function ProductTransformScroll({ children }: ProductTransformScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress (0 to 1) to frame index (1 to 240)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, product.totalFrames]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= product.totalFrames; i++) {
      const img = new Image();
      // Pad with leading zeros: 001, 002, ... 240
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `${product.folderPath}/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === product.totalFrames) {
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Draw frame on canvas
  const drawFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0 || !images[index - 1]) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index - 1];

    // Ensure canvas dimensions match its display size
    const { width, height } = canvas.getBoundingClientRect();
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    // Draw image to cover canvas
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      drawHeight = height;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Listen to frame index changes and draw
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (imagesLoaded) {
      drawFrame(Math.round(latest));
    }
  });

  // Draw initial frame once loaded
  useEffect(() => {
    if (imagesLoaded) {
      drawFrame(1);
    }
  }, [imagesLoaded]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (imagesLoaded) {
        drawFrame(Math.round(frameIndex.get()));
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Loading State */}
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10 text-white/50 tracking-widest text-sm">
            LOADING EXPERIENCE...
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Text overlays container scrolling naturally over sticky canvas */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-20">
        {children}
      </div>
    </div>
  );
}
