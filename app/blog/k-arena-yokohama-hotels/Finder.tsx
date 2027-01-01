"use client";
import type { ReactNode } from "react";
import { HotelFinder, type Filter } from "../_components/hotels/HotelFinder";
import { HOTELS, type Hotel } from "./hotels";

const FILTERS: Filter<Hotel>[] = [
  { key: "minatomirai", label: "会場・みなとみらい側", test: (h) => h.side !== "yokohama", only: "side" },
  { key: "yokohama", label: "横浜駅側", test: (h) => h.side === "yokohama", only: "side" },
  { key: "video", label: "動画で見られる", test: (h) => !!h.video },
  { key: "luggage", label: "荷物を預けられる", test: (h) => !!h.luggage },
  { key: "noon", label: "12時まで部屋にいられる", test: (h) => h.checkOut === "12:00" },
  { key: "bath", label: "大浴場がある", test: (h) => !!h.bath },
];

export const Finder = ({ children }: { /** 広告枠 */ children: ReactNode }) => (
  <HotelFinder hotels={HOTELS} filters={FILTERS} cgDir="k-arena-hotels-v2">
    {children}
  </HotelFinder>
);
