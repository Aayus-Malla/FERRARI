'use client'

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function SkeletonImage({
    fill,
    style,
    className = '',
    wrapperClassName = '',
    wrapperStyle = {},
    onLoad,
    onError,
    ...props
}) {
    const [loaded, setLoaded] = useState(false);
    const imgRef = useRef(null);

    // Handle images that are already cached before React hydrates
    useEffect(() => {
        if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
            setLoaded(true);
        }
    }, [props.src]);

    const isFullWidth = className.includes('w-100') || style?.width === '100%';
    const isFullHeight = className.includes('h-100') || style?.height === '100%';

    const computedWrapperStyle = fill
        ? {
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              borderRadius: 'inherit',
              ...wrapperStyle,
          }
        : {
              position: 'relative',
              display: isFullWidth ? 'block' : 'inline-block',
              width: isFullWidth ? '100%' : undefined,
              height: isFullHeight ? '100%' : undefined,
              overflow: 'hidden',
              borderRadius: 'inherit',
              ...wrapperStyle,
          };

    return (
        <div className={wrapperClassName} style={computedWrapperStyle}>
            {!loaded && <div className="image-skeleton" />}

            <Image
                ref={imgRef}
                {...props}
                fill={fill}
                className={className}
                style={{
                    ...style,
                    opacity: loaded ? 1 : 0,
                    transition: 'opacity 0.4s ease-in-out',
                }}
                onLoad={(e) => {
                    setLoaded(true);
                    if (onLoad) onLoad(e);
                }}
                onError={(e) => {
                    setLoaded(true);
                    if (onError) onError(e);
                }}
            />
        </div>
    );
}