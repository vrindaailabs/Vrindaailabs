"use client";

import { useEffect, useState } from "react";

import ProductTable from "@/components/admin/products/ProductTable";
import ProductDialog from "@/components/admin/products/ProductDialog";
import DeleteProductDialog from "@/components/admin/products/DeleteProductDialog";

import { productService } from "@/services/product.service";

import type {
  Product,
  ProductRequest,
} from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function loadProducts() {
    try {
      setError(null);

      const response =
        await productService.getAll();

      setProducts(response.data);
    } catch (error) {
      console.error(
        "Failed to load products:",
        error
      );

      setError(
        "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      try {
        const response =
          await productService.getAll();

        if (!cancelled) {
          setProducts(response.data);
          setError(null);
        }
      } catch (error) {
        console.error(
          "Failed to load products:",
          error
        );

        if (!cancelled) {
          setError(
            "Unable to load products."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  function handleCreate() {
    setSelectedProduct(null);
    setDialogOpen(true);
  }

  function handleEdit(product: Product) {
    setSelectedProduct(product);
    setDialogOpen(true);
  }

  function handleDelete(product: Product) {
    setSelectedProduct(product);
    setDeleteOpen(true);
  }

  async function handleSubmit(
    request: ProductRequest
  ) {
    try {
      setActionLoading(true);
      setError(null);

      if (selectedProduct) {
        await productService.update(
          selectedProduct.id,
          request
        );
      } else {
        await productService.create(request);
      }

      setDialogOpen(false);
      setSelectedProduct(null);

      await loadProducts();
    } catch (error) {
      console.error(
        "Failed to save product:",
        error
      );

      setError(
        "Unable to save product."
      );

      throw error;
    } finally {
      setActionLoading(false);
    }
  }

  async function confirmDelete() {
    if (!selectedProduct) {
      return;
    }

    try {
      setActionLoading(true);
      setError(null);

      await productService.delete(
        selectedProduct.id
      );

      setDeleteOpen(false);
      setSelectedProduct(null);

      await loadProducts();
    } catch (error) {
      console.error(
        "Failed to delete product:",
        error
      );

      setError(
        "Unable to delete product."
      );
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-gray-500">
          Loading Products...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">
      {/* Header */}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Product Management
          </h1>

          <p className="mt-2 text-gray-500">
            Create, edit, manage and publish products.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          disabled={actionLoading}
          className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          + Add Product
        </button>
      </div>

      {/* Error */}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
        >
          {error}
        </div>
      )}

      {/* Processing */}

      {actionLoading && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700">
          Processing request...
        </div>
      )}

      {/* Products */}

      <ProductTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Create / Edit */}

      <ProductDialog
        open={dialogOpen}
        product={selectedProduct}
        onClose={() => {
          if (actionLoading) {
            return;
          }

          setDialogOpen(false);
          setSelectedProduct(null);
        }}
        onSubmit={handleSubmit}
      />

      {/* Delete */}

      <DeleteProductDialog
        open={deleteOpen}
        product={selectedProduct}
        onClose={() => {
          if (actionLoading) {
            return;
          }

          setDeleteOpen(false);
          setSelectedProduct(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  );
}





// "use client";

// import { useEffect, useState } from "react";

// import ProductTable from "@/components/admin/products/ProductTable";
// import ProductDialog from "@/components/admin/products/ProductDialog";
// import DeleteProductDialog from "@/components/admin/products/DeleteProductDialog";

// import { productService } from "@/services/product.service";

// import type {
//   Product,
//   ProductRequest,
// } from "@/types/product";

// export default function ProductsPage() {

//   const [products, setProducts] =
//     useState<Product[]>([]);

//   const [loading, setLoading] =
//     useState(true);

//   const [dialogOpen, setDialogOpen] =
//     useState(false);

//   const [deleteOpen, setDeleteOpen] =
//     useState(false);

//   const [selectedProduct, setSelectedProduct] =
//     useState<Product | null>(null);

//   useEffect(() => {

//     let cancelled = false;

//     async function fetchProducts() {

//       try {

//         const response =
//           await productService.getAll();

//         if (!cancelled) {

//           setProducts(response.data);

//         }

//       } catch (error) {

//         console.error(error);

//       } finally {

//         if (!cancelled) {

//           setLoading(false);

//         }

//       }

//     }

//     fetchProducts();

//     return () => {

//       cancelled = true;

//     };

//   }, []);

//   async function refreshProducts() {

//     const response =
//       await productService.getAll();

//     setProducts(response.data);

//   }

//   function handleCreate() {

//     setSelectedProduct(null);

//     setDialogOpen(true);

//   }

//   function handleEdit(product: Product) {

//     setSelectedProduct(product);

//     setDialogOpen(true);

//   }

//   function handleDelete(product: Product) {

//     setSelectedProduct(product);

//     setDeleteOpen(true);

//   }

//   async function handleSubmit(
//     request: ProductRequest
//   ) {

//     try {

//       if (selectedProduct) {

//         await productService.update(
//           selectedProduct.id,
//           request
//         );

//       } else {

//         await productService.create(
//           request
//         );

//       }

//       setDialogOpen(false);

//       await refreshProducts();

//     } catch (error) {

//       console.error(error);

//     }

//   }

//   async function confirmDelete() {

//     if (!selectedProduct) return;

//     try {

//       await productService.delete(
//         selectedProduct.id
//       );

//       setDeleteOpen(false);

//       await refreshProducts();

//     } catch (error) {

//       console.error(error);

//     }

//   }

//   if (loading) {

//     return (

//       <div className="flex min-h-screen items-center justify-center">

//         Loading Products...

//       </div>

//     );

//   }

//   return (

//     <div className="space-y-8 p-8">

//       <div className="flex items-center justify-between">

//         <div>

//           <h1 className="text-3xl font-bold">

//             Product Management

//           </h1>

//           <p className="mt-2 text-gray-500">

//             Create, edit and delete products.

//           </p>

//         </div>

//         <button
//           onClick={handleCreate}
//           className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
//         >

//           + Add Product

//         </button>

//       </div>

//       <ProductTable
//         products={products}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//       />

//       <ProductDialog
//         open={dialogOpen}
//         product={selectedProduct}
//         onClose={() => setDialogOpen(false)}
//         onSubmit={handleSubmit}
//       />

//       <DeleteProductDialog
//         open={deleteOpen}
//         product={selectedProduct}
//         onClose={() => setDeleteOpen(false)}
//         onConfirm={confirmDelete}
//       />

//     </div>

//   );

// }