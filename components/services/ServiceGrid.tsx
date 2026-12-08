"use client";
import BACKEND_URL from "@/lib/backend";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { Service } from "@/types/service";

interface ServiceGridProps {
  services: Service[];
}

interface ServiceImageProps {
  service: Service;
}

function getImageUrl(
  imageUrl: string
): string {
  if (!imageUrl) {
    return "";
  }

  const backendUrl =
    BACKEND_URL;

  if (
    imageUrl.startsWith(
      `${backendUrl}/uploads/`
    )
  ) {
    return imageUrl.replace(
      backendUrl,
      ""
    );
  }

  return imageUrl;
}

function ServiceImage({
  service,
}: ServiceImageProps) {
  const [imageError, setImageError] =
    useState(false);

  const rawImageUrl =
    service.imageUrl?.trim() ?? "";

  const imageUrl =
    rawImageUrl
      ? getImageUrl(rawImageUrl)
      : "";

  const hasImage =
    imageUrl.length > 0 &&
    !imageError;

  if (!hasImage) {
    return (
      <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">

          {service.icon ? (
            <div className="text-5xl">
              {service.icon}
            </div>
          ) : (
            <div className="text-5xl font-bold text-blue-600">
              {service.title
                .charAt(0)
                .toUpperCase()}
            </div>
          )}

        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-gray-100">

      <Image
        src={imageUrl}
        alt={`${service.title} service`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        onError={() => {
          console.error(
            "Failed to load service image:",
            imageUrl
          );

          setImageError(true);
        }}
      />

    </div>
  );
}

export default function ServiceGrid({
  services,
}: ServiceGridProps) {
  if (services.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center">
        <h2 className="text-2xl font-semibold text-slate-900">
          No Services Available
        </h2>

        <p className="mt-3 text-gray-500">
          Please check back soon for our latest
          services and capabilities.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

      {services.map((service) => (
        <article
          key={service.id}
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >

          {/* Image */}

          <ServiceImage
            service={service}
          />

          {/* Content */}

          <div className="p-6">

            {/* Icon */}

            {service.icon && (
              <div className="mb-3 text-2xl">
                {service.icon}
              </div>
            )}

            {/* Title */}

            <h2 className="text-xl font-bold leading-tight text-slate-900">
              {service.title}
            </h2>

            {/* Description */}

            <p className="mt-3 text-sm leading-7 text-gray-600">
              {service.shortDescription}
            </p>

            {/* Link */}

            <div className="mt-6">

              <Link
                href={`/services/${service.id}`}
                className="inline-flex items-center text-sm font-semibold text-blue-600 transition hover:text-blue-800"
              >
                Learn More

                <span
                  aria-hidden="true"
                  className="ml-2 transition-transform group-hover:translate-x-1"
                >
                  â†’
                </span>
              </Link>

            </div>

          </div>

        </article>
      ))}

    </div>
  );
}
