"use client";

import { useEffect, useRef } from "react";
import type * as Leaflet from "leaflet";
import type { TourStop } from "../lib/tours";

export default function TourRouteMap({ stops }: { stops: TourStop[] }) {
  const mapElement = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let route: Leaflet.Map | undefined;
    let cancelled = false;

    const validStops = stops.filter(
      (stop) =>
        stop &&
        stop.name.trim().length > 0 &&
        Array.isArray(stop.coordinates) &&
        Number.isFinite(stop.coordinates[0]) &&
        Number.isFinite(stop.coordinates[1]) &&
        !(stop.coordinates[0] === 0 && stop.coordinates[1] === 0),
    );

    if (validStops.length > 0) {
      void import("leaflet").then(({ default: L }) => {
        if (!mapElement.current || cancelled) return;

        const map = L.map(mapElement.current, { scrollWheelZoom: false });
        route = map;
        const points = validStops.map((stop) => L.latLng(...stop.coordinates));

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 18,
        }).addTo(map);

        L.polyline(points, {
          color: "#b88332",
          weight: 4,
          opacity: 0.9,
          lineCap: "round",
          lineJoin: "round",
        }).addTo(map);

        validStops.forEach((stop, index) => {
          const marker = L.marker(stop.coordinates, {
            icon: L.divIcon({
              className: "tour-map-marker",
              html: `<span>${index + 1}</span>`,
              iconSize: [30, 30],
              iconAnchor: [15, 15],
            }),
          }).addTo(map);
          marker.bindPopup(`<strong>${stop.name}</strong><br />${stop.description}`);
        });

        map.fitBounds(L.latLngBounds(points), { padding: [36, 36] });
      });
    }

    return () => {
      cancelled = true;
      route?.remove();
    };
  }, [stops]);

  return (
    <div
      ref={mapElement}
      className="h-[360px] w-full rounded-2xl sm:h-[480px]"
      aria-label="OpenStreetMap showing the tour route"
    />
  );
}
