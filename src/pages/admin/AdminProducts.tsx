import * as React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Product } from '../../types';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { DataTable, Column } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { ProductForm } from '../../components/admin/ProductForm';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { Navigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, ShieldAlert } from 'lucide-react';

export const AdminProducts: React.FC = () => {
  const { t } = useTranslation();
  const { isAdmin } = useAuthStore();
  const { showToast } = useUIStore();

  const [activeProduct, setActiveProduct] = React.useState<Product | null | undefined>(undefined); // undefined means closed, null means create, Product means edit
  const [deleteCandidate, setDeleteCandidate] = React.useState<string | null>(null);

  // Fetch all products
  const { data: products = [], isLoading, refetch } = useQuery<Product[]>({
    queryKey: ['adminProductsList'],
    queryFn: async () => {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error('Failed to load products');
      return res.json();
    }
  });

  const handleDeleteConfirm = async () => {
    if (!deleteCandidate) return;

    try {
      const response = await fetch(`/api/admin/products/${deleteCandidate}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      showToast('Product deleted successfully', 'success');
      refetch();
    } catch (err: any) {
      showToast(err.message || 'Delete operation failed', 'error');
    } finally {
      setDeleteCandidate(null);
    }
  };

  // Guard: if not authenticated as admin, redirect to login page
  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  // Table column specs
  const columns: Column<Product>[] = [
    {
      header: 'Product',
      accessor: (p) => (
        <div className="flex items-center gap-3.5">
          <img
            src={p.images[0]}
            alt={p.name}
            className="w-10 h-10 object-cover rounded bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5"
          />
          <div className="min-w-0">
            <h4 className="font-bold text-brand-primary dark:text-white truncate max-w-[200px]">
              {p.name}
            </h4>
            <p className="text-[10px] text-slate-400 truncate max-w-[200px]">
              {p.nameAr}
            </p>
          </div>
        </div>
      )
    },
    {
      header: 'Compatibility',
      accessor: (p) => (
        <div className="flex flex-col">
          <span className="font-bold uppercase tracking-wider text-[9px] text-brand-accent">
            {p.brand}
          </span>
          <span className="text-[10px] text-slate-400 mt-0.5">
            {p.model.replace('-', ' ').toUpperCase()}
          </span>
        </div>
      )
    },
    {
      header: 'Category',
      accessor: (p) => <span className="text-[10px]">{p.category}</span>
    },
    {
      header: 'Price',
      accessor: (p) => (
        <span className="font-extrabold text-brand-accent dark:text-white">
          {p.price.toFixed(2)} {t('common.currency')}
        </span>
      )
    },
    {
      header: 'Stock',
      accessor: (p) => (
        <span className={`font-bold ${p.stock <= 5 ? 'text-rose-500 font-extrabold' : 'text-slate-500'}`}>
          {p.stock}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: (p) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveProduct(p)}
            className="p-1.5 rounded hover:bg-brand-accent/10 hover:text-brand-accent text-slate-400 transition-colors cursor-pointer"
            title="Edit Accessory"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteCandidate(p.id)}
            className="p-1.5 rounded hover:bg-rose-500/10 hover:text-rose-500 text-slate-400 transition-colors cursor-pointer"
            title="Delete Accessory"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
      className: 'w-[100px] text-center'
    }
  ];

  return (
    <div className="pb-16 pt-24 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-start">
      <AdminSidebar />

      <main className="flex-1 w-full flex flex-col gap-6">
        {/* Header toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-white/5 pb-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-brand-primary dark:text-white uppercase tracking-wider">
              {t('nav.products')}
            </h1>
            <p className="text-xs text-slate-400">
              Add new premium accessories or update stock levels, weights and prices.
            </p>
          </div>
          <Button
            onClick={() => setActiveProduct(null)}
            variant="accent"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            {t('admin.addNewProduct')}
          </Button>
        </div>

        {/* Reusable table grid */}
        <DataTable
          columns={columns}
          data={products}
          keyExtractor={(p) => p.id}
          isLoading={isLoading}
          emptyMessage="No accessories catalogued"
        />

        {/* Modal 1: Create / Edit Product Form */}
        <Modal
          isOpen={activeProduct !== undefined}
          onClose={() => setActiveProduct(undefined)}
          title={activeProduct === null ? t('admin.addNewProduct') : t('admin.editProduct')}
          size="lg"
        >
          {activeProduct !== undefined && (
            <ProductForm
              product={activeProduct}
              onSuccess={() => {
                setActiveProduct(undefined);
                refetch();
              }}
              onCancel={() => setActiveProduct(undefined)}
            />
          )}
        </Modal>

        {/* Modal 2: Delete Confirmation Dialog */}
        <Modal
          isOpen={deleteCandidate !== null}
          onClose={() => setDeleteCandidate(null)}
          title="Delete Accessory"
          size="sm"
        >
          <div className="flex flex-col gap-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Are you sure you want to delete this accessory? This operation will instantly clear it from the storefront catalog.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setDeleteCandidate(null)}
              >
                {t('common.cancel')}
              </Button>
              <Button
                variant="accent"
                size="sm"
                className="bg-rose-600 hover:bg-rose-700 border-none"
                onClick={handleDeleteConfirm}
              >
                {t('common.delete')}
              </Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  );
};
