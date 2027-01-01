"use client";
import type { ReactNode } from "react";
import { HotelFinder, type Filter } from "../_components/hotels/HotelFinder";
import { HOTELS, type Hotel } from "./hotels";

const FILTERS: Filter<Hotel>[] = [
  { key: "walk", label: "会場から歩ける", test: (h) => h.side === "walk", only: "side" },
  { key: "down", label: "京葉線の下り側", test: (h) => h.side === "down", only: "side" },
  { key: "funabashi", label: "船橋駅側", test: (h) => h.side === "funabashi", only: "side" },
  { key: "bath", label: "25時まで大浴場に入れる", test: (h) => !!h.lateBath },
  { key: "noon", label: "12時まで部屋にいられる", test: (h) => h.checkOut === "12:00" },
  { key: "early", label: "14時から部屋に入れる", test: (h) => h.checkIn === "14:00" },
  { key: "luggage", label: "荷物を預けられる", test: (h) => !!h.luggage },
];

export const Finder = ({ children }: { /** 広告枠 */ children: ReactNode }) => (
  <HotelFinder hotels={HOTELS} filters={FILTERS} cgDir="lala-arena-hotels">
    {children}
  </HotelFinder>
);
