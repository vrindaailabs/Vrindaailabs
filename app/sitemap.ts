import type { MetadataRoute } from "next";

import { serviceService } from "@/services/service.service";
import { productService } from "@/services/product.service";
import { industryService } from "@/services/industry.service";
import { blogService } from "@/services/blog.service";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://www.vrindaailabs.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/industries`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const dynamicPages: MetadataRoute.Sitemap = [];

  const [
    servicesResult,
    productsResult,
    industriesResult,
    blogsResult,
  ] = await Promise.allSettled([
    serviceService.getAll(),
    productService.getAll(),
    industryService.getAll(),
    blogService.getPublished(),
  ]);

  if (servicesResult.status === "fulfilled") {
    const activeServices =
      servicesResult.value.data.filter(
        (service) => service.active
      );

    dynamicPages.push(
      ...activeServices.map((service) => ({
        url: `${baseUrl}/services/${service.id}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }))
    );
  }

  if (productsResult.status === "fulfilled") {
    const activeProducts =
      productsResult.value.data.filter(
        (product) => product.active
      );

    dynamicPages.push(
      ...activeProducts.map((product) => ({
        url: `${baseUrl}/products/${product.id}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }))
    );
  }

  if (industriesResult.status === "fulfilled") {
    const activeIndustries =
      industriesResult.value.data.filter(
        (industry) => industry.active
      );

    dynamicPages.push(
      ...activeIndustries.map((industry) => ({
        url: `${baseUrl}/industries/${industry.id}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }))
    );
  }

  if (blogsResult.status === "fulfilled") {
    const publishedBlogs =
      blogsResult.value.data;

    dynamicPages.push(
      ...publishedBlogs.map((blog) => ({
        url: `${baseUrl}/blogs/${blog.id}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }))
    );
  }

  return [
    ...staticPages,
    ...dynamicPages,
  ];
}