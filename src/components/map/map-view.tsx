"use client";

import * as React from "react";
// import Map, { Marker, NavigationControl } from "react-map-gl";
import { type Home } from "@/lib/mock-data";
import { MapPin } from "lucide-react";
// import "mapbox-gl/dist/mapbox-gl.css";

interface MapViewProps {
    homes: Home[];
    center?: { lat: number; lng: number };
}

export function MapView({ homes, center = { lat: -33.8688, lng: 151.2093 } }: MapViewProps) {
    return (
        <div className="h-full w-full rounded-lg overflow-hidden border flex items-center justify-center bg-muted">
            <div className="text-center p-6">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="font-semibold text-lg">Map View</h3>
                <p className="text-muted-foreground">Map integration temporarily disabled for build verification.</p>
            </div>
        </div>
    );
}
