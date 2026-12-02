import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt =
  "Ahmet Danişmant — Yönetim Bilişim Sistemleri öğrencisi, portfolyo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(<OgCard />, size);
}
