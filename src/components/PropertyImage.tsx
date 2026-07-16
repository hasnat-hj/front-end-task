"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";

import styles from "./PropertyImage.module.css";

interface PropertyImageProps {
  src: string;
  alt: string;
  sizes: string;
}

export function PropertyImage({ src, alt, sizes }: PropertyImageProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const normalizedSource = src.trim();

  useEffect(() => {
    setHasFailed(false);
  }, [normalizedSource]);

  if (!normalizedSource || hasFailed) {
    return (
      <div className={styles.fallback} role="img" aria-label={`${alt}; photography pending`}>
        <Building2 size={28} strokeWidth={1.5} aria-hidden="true" />
        <span>Photography pending</span>
      </div>
    );
  }

  return (
    <Image
      className={styles.image}
      src={normalizedSource}
      alt={alt}
      fill
      sizes={sizes}
      onError={() => setHasFailed(true)}
    />
  );
}
