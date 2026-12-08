"use client";

import { useState } from "react";

import MediaSelectorDialog from
  "@/components/admin/media/MediaSelectorDialog";

import { mediaService } from "@/services/media.service";

import type { Media } from "@/types/media";

import type {
  SiteSettings,
  SiteSettingsRequest,
} from "@/types/site-settings";

interface SettingsFormProps {
  initialData?: SiteSettings | null;

  onSubmit: (
    request: SiteSettingsRequest
  ) => Promise<void>;
}

export default function SettingsForm({
  initialData,
  onSubmit,
}: SettingsFormProps) {

  const [saving, setSaving] =
    useState(false);

  const [logoDialogOpen, setLogoDialogOpen] =
    useState(false);

  const [faviconDialogOpen, setFaviconDialogOpen] =
    useState(false);

  const [form, setForm] =
    useState<SiteSettingsRequest>({

      companyName:
        initialData?.companyName ?? "",

      tagline:
        initialData?.tagline ?? "",

      email:
        initialData?.email ?? "",

      phone:
        initialData?.phone ?? "",

      address:
        initialData?.address ?? "",

      website:
        initialData?.website ?? "",

      facebook:
        initialData?.facebook ?? "",

      linkedin:
        initialData?.linkedin ?? "",

      instagram:
        initialData?.instagram ?? "",

      youtube:
        initialData?.youtube ?? "",

      twitter:
        initialData?.twitter ?? "",

      logoUrl:
        initialData?.logoUrl ?? "",

      faviconUrl:
        initialData?.faviconUrl ?? "",

      heroTitle:
        initialData?.heroTitle ?? "",

      heroSubtitle:
        initialData?.heroSubtitle ?? "",

      heroButtonText:
        initialData?.heroButtonText ?? "",

      heroButtonUrl:
        initialData?.heroButtonUrl ?? "",

      footerDescription:
        initialData?.footerDescription ?? "",

      copyrightText:
        initialData?.copyrightText ?? "",

      seoTitle:
        initialData?.seoTitle ?? "",

      seoDescription:
        initialData?.seoDescription ?? "",

      seoKeywords:
        initialData?.seoKeywords ?? "",

      googleAnalyticsId:
        initialData?.googleAnalyticsId ?? "",

      googleTagManagerId:
        initialData?.googleTagManagerId ?? "",

      googleMapsUrl:
        initialData?.googleMapsUrl ?? "",

      active:
        initialData?.active ?? true,
    });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement
    >
  ) {

    const {
      name,
      value,
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleCheckbox(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    setForm((previous) => ({
      ...previous,
      active: e.target.checked,
    }));
  }

  function handleLogoSelect(
    selectedMedia: Media
  ) {

    const logoUrl =
      mediaService.getFileUrl(
        selectedMedia
      );

    setForm((previous) => ({
      ...previous,
      logoUrl,
    }));

    setLogoDialogOpen(false);
  }

  function handleFaviconSelect(
    selectedMedia: Media
  ) {

    const faviconUrl =
      mediaService.getFileUrl(
        selectedMedia
      );

    setForm((previous) => ({
      ...previous,
      faviconUrl,
    }));

    setFaviconDialogOpen(false);
  }

  function handleRemoveLogo() {

    setForm((previous) => ({
      ...previous,
      logoUrl: "",
    }));
  }

  function handleRemoveFavicon() {

    setForm((previous) => ({
      ...previous,
      faviconUrl: "",
    }));
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    setSaving(true);

    try {

      await onSubmit(form);

    } finally {

      setSaving(false);

    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="space-y-8"
      >

        {/* =====================================================
            COMPANY
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            Company Information
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <Input
              label="Company Name"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
            />

            <Input
              label="Tagline"
              name="tagline"
              value={form.tagline}
              onChange={handleChange}
            />

            <Input
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />

            <Input
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />

            <TextArea
              label="Address"
              name="address"
              value={form.address}
              rows={3}
              onChange={handleChange}
            />

            <Input
              label="Website"
              name="website"
              value={form.website}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =====================================================
            SOCIAL
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            Social Links
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <Input
              label="Facebook"
              name="facebook"
              value={form.facebook}
              onChange={handleChange}
            />

            <Input
              label="LinkedIn"
              name="linkedin"
              value={form.linkedin}
              onChange={handleChange}
            />

            <Input
              label="Instagram"
              name="instagram"
              value={form.instagram}
              onChange={handleChange}
            />

            <Input
              label="YouTube"
              name="youtube"
              value={form.youtube}
              onChange={handleChange}
            />

            <Input
              label="Twitter"
              name="twitter"
              value={form.twitter}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =====================================================
            BRANDING
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-2 text-xl font-bold">
            Branding
          </h2>

          <p className="mb-6 text-sm text-gray-500">
            Manage the main logo and favicon used across
            the Vrinda AI Labs website.
          </p>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

            {/* LOGO */}

            <div>

              <label className="mb-3 block font-medium text-slate-900">
                Website Logo
              </label>

              {form.logoUrl ? (

                <div className="rounded-xl border bg-gray-50 p-4">

                  <div className="flex flex-col gap-4">

                    <div className="flex h-32 items-center justify-center rounded-lg border bg-white p-4">

                      <img
                        src={form.logoUrl}
                        alt="Website logo"
                        className="max-h-24 max-w-full object-contain"
                      />

                    </div>

                    <div>

                      <p className="font-medium text-slate-900">
                        Logo Selected
                      </p>

                      <p className="mt-1 break-all text-xs text-gray-500">
                        {form.logoUrl}
                      </p>

                    </div>

                    <div className="flex flex-wrap gap-3">

                      <button
                        type="button"
                        onClick={() =>
                          setLogoDialogOpen(true)
                        }
                        disabled={saving}
                        className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Change Logo
                      </button>

                      <button
                        type="button"
                        onClick={handleRemoveLogo}
                        disabled={saving}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              ) : (

                <button
                  type="button"
                  onClick={() =>
                    setLogoDialogOpen(true)
                  }
                  disabled={saving}
                  className="flex min-h-48 w-full items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-8 text-center transition hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                >

                  <div>

                    <p className="font-medium text-slate-900">
                      Choose Website Logo
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Select an existing image or upload
                      a new logo from your computer.
                    </p>

                  </div>

                </button>

              )}

            </div>


            {/* FAVICON */}

            <div>

              <label className="mb-3 block font-medium text-slate-900">
                Website Favicon
              </label>

              {form.faviconUrl ? (

                <div className="rounded-xl border bg-gray-50 p-4">

                  <div className="flex flex-col gap-4">

                    <div className="flex h-32 items-center justify-center rounded-lg border bg-white p-4">

                      <img
                        src={form.faviconUrl}
                        alt="Website favicon"
                        className="h-20 w-20 object-contain"
                      />

                    </div>

                    <div>

                      <p className="font-medium text-slate-900">
                        Favicon Selected
                      </p>

                      <p className="mt-1 break-all text-xs text-gray-500">
                        {form.faviconUrl}
                      </p>

                    </div>

                    <div className="flex flex-wrap gap-3">

                      <button
                        type="button"
                        onClick={() =>
                          setFaviconDialogOpen(true)
                        }
                        disabled={saving}
                        className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Change Favicon
                      </button>

                      <button
                        type="button"
                        onClick={handleRemoveFavicon}
                        disabled={saving}
                        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              ) : (

                <button
                  type="button"
                  onClick={() =>
                    setFaviconDialogOpen(true)
                  }
                  disabled={saving}
                  className="flex min-h-48 w-full items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-6 py-8 text-center transition hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                >

                  <div>

                    <p className="font-medium text-slate-900">
                      Choose Website Favicon
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                      Select an existing image or upload
                      a new favicon from your computer.
                    </p>

                  </div>

                </button>

              )}

            </div>

          </div>

        </section>


        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            Hero Section
          </h2>

          <Input
            label="Hero Title"
            name="heroTitle"
            value={form.heroTitle}
            onChange={handleChange}
          />

          <div className="mt-6">

            <TextArea
              label="Hero Subtitle"
              name="heroSubtitle"
              value={form.heroSubtitle}
              rows={4}
              onChange={handleChange}
            />

          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

            <Input
              label="Button Text"
              name="heroButtonText"
              value={form.heroButtonText}
              onChange={handleChange}
            />

            <Input
              label="Button URL"
              name="heroButtonUrl"
              value={form.heroButtonUrl}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =====================================================
            FOOTER
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            Footer
          </h2>

          <TextArea
            label="Footer Description"
            name="footerDescription"
            value={form.footerDescription}
            rows={4}
            onChange={handleChange}
          />

          <div className="mt-6">

            <Input
              label="Copyright"
              name="copyrightText"
              value={form.copyrightText}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =====================================================
            SEO
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            SEO
          </h2>

          <Input
            label="SEO Title"
            name="seoTitle"
            value={form.seoTitle}
            onChange={handleChange}
          />

          <div className="mt-6">

            <TextArea
              label="SEO Description"
              name="seoDescription"
              value={form.seoDescription}
              rows={3}
              onChange={handleChange}
            />

          </div>

          <div className="mt-6">

            <Input
              label="SEO Keywords"
              name="seoKeywords"
              value={form.seoKeywords}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =====================================================
            ANALYTICS
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            Analytics
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

            <Input
              label="Google Analytics ID"
              name="googleAnalyticsId"
              value={form.googleAnalyticsId}
              onChange={handleChange}
            />

            <Input
              label="Google Tag Manager ID"
              name="googleTagManagerId"
              value={form.googleTagManagerId}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =====================================================
            GOOGLE MAPS
        ====================================================== */}

        <section className="rounded-xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-bold">
            Google Maps
          </h2>

          <TextArea
            label="Google Maps URL"
            name="googleMapsUrl"
            value={form.googleMapsUrl}
            rows={3}
            onChange={handleChange}
          />

        </section>


        {/* =====================================================
            WEBSITE STATUS
        ====================================================== */}

        <div className="rounded-xl border bg-white p-6">

          <label className="flex cursor-pointer items-center gap-3">

            <input
              id="active"
              type="checkbox"
              checked={form.active}
              onChange={handleCheckbox}
              disabled={saving}
              className="h-4 w-4 rounded"
            />

            <span className="font-medium text-slate-900">
              Website Active
            </span>

          </label>

          <p className="ml-7 mt-1 text-sm text-gray-500">
            Enable or disable the website globally.
          </p>

        </div>


        {/* =====================================================
            SAVE
        ====================================================== */}

        <div className="flex justify-end">

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-8 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {saving
              ? "Saving..."
              : "Save Settings"}

          </button>

        </div>

      </form>


      {/* =======================================================
          LOGO MEDIA SELECTOR
      ======================================================== */}

      <MediaSelectorDialog
        open={logoDialogOpen}
        onClose={() =>
          setLogoDialogOpen(false)
        }
        onSelect={handleLogoSelect}
        folder="settings"
        title="Select Website Logo"
      />


      {/* =======================================================
          FAVICON MEDIA SELECTOR
      ======================================================== */}

      <MediaSelectorDialog
        open={faviconDialogOpen}
        onClose={() =>
          setFaviconDialogOpen(false)
        }
        onSelect={handleFaviconSelect}
        folder="settings"
        title="Select Website Favicon"
      />

    </>
  );
}


/* =============================================================
   INPUT COMPONENT
============================================================= */

interface InputProps {

  label: string;

  name: string;

  value: string;

  type?: string;

  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

function Input({
  label,
  name,
  value,
  type = "text",
  onChange,
}: InputProps) {

  return (

    <div>

      <label
        htmlFor={name}
        className="mb-2 block font-medium text-slate-900"
      >
        {label}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

    </div>

  );
}


/* =============================================================
   TEXTAREA COMPONENT
============================================================= */

interface TextAreaProps {

  label: string;

  name: string;

  value: string;

  rows: number;

  onChange: (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => void;
}

function TextArea({
  label,
  name,
  value,
  rows,
  onChange,
}: TextAreaProps) {

  return (

    <div>

      <label
        htmlFor={name}
        className="mb-2 block font-medium text-slate-900"
      >
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        value={value}
        rows={rows}
        onChange={onChange}
        className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

    </div>

  );
}