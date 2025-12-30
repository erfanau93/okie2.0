"use client";

import * as React from "react";
import { MapPin } from "lucide-react";
import Map, { Marker, NavigationControl } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";

interface MapboxMapInnerProps {
    latitude: number;
    longitude: number;
    accessToken: string;
}

export default function MapboxMapInner({ latitude, longitude, accessToken }: MapboxMapInnerProps) {
    // Default to Sydney if coordinates are invalid
    const validLat = latitude !== 0 && !isNaN(latitude) ? latitude : -33.8688;
    const validLng = longitude !== 0 && !isNaN(longitude) ? longitude : 151.2093;

    return (
        <div className="h-64 w-full rounded-lg overflow-hidden border">
            <Map
                mapboxAccessToken={accessToken}
                initialViewState={{
                    longitude: validLng,
                    latitude: validLat,
                    zoom: 13
                }}
                style={{ width: "100%", height: "100%" }}
                mapStyle="mapbox://styles/mapbox/streets-v12"
            >
                <Marker longitude={validLng} latitude={validLat} anchor="bottom">
                    <div className="flex flex-col items-center">
                        <MapPin className="h-6 w-6 text-red-500 fill-red-500" />
                    </div>
                </Marker>
                <NavigationControl position="top-right" />
            </Map>
        </div>
    );
}
