import React, { useEffect, useRef } from 'react';

import { svgToDataURL } from '@/components/bus-marker-icon';
import { createUserLocationSVG } from '@/features/map/web/markers/marker-icons';
import { useLocation } from '@/lib/hooks/use-location';

// Hook to track and display user location with heading
export const useUserLocationMarker = (
  mapRef: React.MutableRefObject<google.maps.Map | null>,
  isMapCreated: boolean
) => {
  const userMarkerRef = useRef<google.maps.Marker | null>(null);
  const headingRef = useRef<number>(0);

  // Use global location from hook
  const { coords: userLocation } = useLocation();

  useEffect(() => {
    if (
      !mapRef.current ||
      !isMapCreated ||
      typeof window === 'undefined' ||
      !window.google
    ) {
      return;
    }

    const map = mapRef.current;

    // Function to update marker position and rotation
    const updateUserMarker = (lat: number, lng: number, heading: number) => {
      // Validate coordinates (should be within Singapore bounds roughly)
      if (lat < 1.1 || lat > 1.5 || lng < 103.6 || lng > 104.1) {
        return;
      }

      const iconSvg = createUserLocationSVG(heading);
      const iconUrl = svgToDataURL(iconSvg);

      if (userMarkerRef.current) {
        // Update existing marker
        userMarkerRef.current.setPosition({ lat, lng });
        userMarkerRef.current.setIcon({
          url: iconUrl,
          scaledSize: new google.maps.Size(36, 36),
          anchor: new google.maps.Point(18, 18),
        });
      } else {
        // Create new marker
        userMarkerRef.current = new google.maps.Marker({
          position: { lat, lng },
          map,
          icon: {
            url: iconUrl,
            scaledSize: new google.maps.Size(36, 36),
            anchor: new google.maps.Point(18, 18),
          },
          title: 'Your Location',
          zIndex: 1000, // On top of everything
        });
      }
    };

    // Handle device orientation for heading
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) {
        // alpha is the compass heading (0-360)
        // Convert to match map north (0 = north)
        const heading = (event as any).webkitCompassHeading || event.alpha || 0;
        headingRef.current = heading;

        // Update marker rotation if we have location
        if (
          userLocation &&
          typeof userLocation.latitude === 'number' &&
          typeof userLocation.longitude === 'number' &&
          !isNaN(userLocation.latitude) &&
          !isNaN(userLocation.longitude) &&
          userMarkerRef.current
        ) {
          updateUserMarker(
            userLocation.latitude,
            userLocation.longitude,
            heading
          );
        }
      }
    };

    // Request orientation permission (iOS 13+)
    const requestOrientationPermission = async () => {
      // Some browsers (desktop Firefox, insecure contexts) have no DeviceOrientationEvent.
      if (typeof DeviceOrientationEvent === 'undefined') return;
      if (
        typeof (DeviceOrientationEvent as any).requestPermission === 'function'
      ) {
        try {
          const permission = await (
            DeviceOrientationEvent as any
          ).requestPermission();
          if (permission === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation);
          }
        } catch (error) {
          console.log('Orientation permission denied:', error);
        }
      } else {
        // Non-iOS devices
        window.addEventListener('deviceorientation', handleOrientation);
      }
    };

    // Start orientation tracking
    requestOrientationPermission();

    // Update marker when userLocation changes
    if (
      userLocation &&
      typeof userLocation.latitude === 'number' &&
      typeof userLocation.longitude === 'number' &&
      !isNaN(userLocation.latitude) &&
      !isNaN(userLocation.longitude)
    ) {
      updateUserMarker(
        userLocation.latitude,
        userLocation.longitude,
        headingRef.current
      );
    }

    // Cleanup
    return () => {
      if (userMarkerRef.current) {
        try {
          userMarkerRef.current.setMap(null);
        } catch (error) {
          console.warn('Error removing marker:', error);
        }
        userMarkerRef.current = null;
      }
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [mapRef, isMapCreated, userLocation]);

  return userMarkerRef;
};
