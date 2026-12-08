"use client";

import {
  useEffect,
  useState,
} from "react";

import ServiceTable from "@/components/admin/services/ServiceTable";
import ServiceDialog from "@/components/admin/services/ServiceDialog";
import DeleteServiceDialog from "@/components/admin/services/DeleteServiceDialog";

import { serviceService } from "@/services/service.service";

import type {
  Service,
  ServiceRequest,
} from "@/types/service";

export default function ServicesPage() {
  const [services, setServices] =
    useState<Service[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedService, setSelectedService] =
    useState<Service | null>(null);

  async function loadServices() {
    try {
      const response =
        await serviceService.getAll();

      setServices(response.data);
      setError("");

    } catch (error) {
      console.error(
        "Failed to load services:",
        error
      );

      setError(
        "Unable to load services. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchServices() {
      try {
        const response =
          await serviceService.getAll();

        if (!cancelled) {
          setServices(response.data);
          setError("");
        }

      } catch (error) {
        console.error(
          "Failed to load services:",
          error
        );

        if (!cancelled) {
          setError(
            "Unable to load services. Please try again."
          );
        }

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchServices();

    return () => {
      cancelled = true;
    };
  }, []);

  function handleCreate() {
    setSelectedService(null);
    setDialogOpen(true);
  }

  function handleEdit(
    service: Service
  ) {
    setSelectedService(service);
    setDialogOpen(true);
  }

  function handleDelete(
    service: Service
  ) {
    setSelectedService(service);
    setDeleteOpen(true);
  }

  function closeDialog() {
    setDialogOpen(false);
    setSelectedService(null);
  }

  function closeDeleteDialog() {
    setDeleteOpen(false);
    setSelectedService(null);
  }

  async function handleSubmit(
    request: ServiceRequest
  ) {
    try {
      setError("");

      if (selectedService) {
        await serviceService.update(
          selectedService.id,
          request
        );
      } else {
        await serviceService.create(
          request
        );
      }

      closeDialog();

      await loadServices();

    } catch (error) {
      console.error(
        "Failed to save service:",
        error
      );

      setError(
        "Unable to save service. Please try again."
      );
    }
  }

  async function confirmDelete() {
    if (!selectedService) {
      return;
    }

    try {
      setError("");

      await serviceService.delete(
        selectedService.id
      );

      closeDeleteDialog();

      await loadServices();

    } catch (error) {
      console.error(
        "Failed to delete service:",
        error
      );

      setError(
        "Unable to delete service. Please try again."
      );
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading Services...
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Services Management
          </h1>

          <p className="mt-2 text-gray-500">
            Create, update and manage company services.
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
        >
          + Add Service
        </button>

      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      <ServiceTable
        services={services}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ServiceDialog
        open={dialogOpen}
        service={selectedService}
        onClose={closeDialog}
        onSubmit={handleSubmit}
      />

      <DeleteServiceDialog
        open={deleteOpen}
        service={selectedService}
        onClose={closeDeleteDialog}
        onConfirm={confirmDelete}
      />

    </div>
  );
}