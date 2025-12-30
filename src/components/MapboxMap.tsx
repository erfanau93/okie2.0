"use client";

import * as React from "react";
import { MapPin } from "lucide-react";
import dynamic from "next/dynamic";

interface MapboxMapInnerProps {
    latitude: number;
    longitude: number;
    accessToken: string;
}

// Create a wrapper component that will be dynamically imported
const MapboxMapInner = dynamic<MapboxMapInnerProps>(
    () => import("./MapboxMapInner"),
    { 
        ssr: false,
        loading: () => (
            <div className="h-64 w-full rounded-lg overflow-hidden border flex items-center justify-center bg-muted">
                <div className="text-center p-6">
                    <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="font-semibold text-lg">Map View</h3>
                    <p className="text-muted-foreground text-sm">Loading map...</p>
                </div>
            </div>
        )
    }
);

interface MapboxMapProps {
    latitude: number;
    longitude: number;
    accessToken: string;
}

export default function MapboxMap({ latitude, longitude, accessToken }: MapboxMapProps) {
    if (!accessToken) {
        return (
            <div className="h-64 w-full rounded-lg overflow-hidden border flex items-center justify-center bg-muted">
                <div className="text-center p-6">
                    <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="font-semibold text-lg">Map View</h3>
                    <p className="text-muted-foreground text-sm">
                        Mapbox access token not configured.<br />
                        Please set NEXT_PUBLIC_MAPBOX_TOKEN in your .env.local file
                    </p>
                </div>
            </div>
        );
    }

    return <MapboxMapInner latitude={latitude} longitude={longitude} accessToken={accessToken} />;
}
