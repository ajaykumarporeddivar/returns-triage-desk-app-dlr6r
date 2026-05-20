'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  Keyboard,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { cn, Modal, Badge, Button, Input, CommandItem, CommandList, CommandEmpty, CommandInput, CommandSeparator, CommandGroup, Avatar } from '@/components/ui';
import { useDemoToast } from '@/hooks/useApp';
import { ReturnRequest, ReturnStatus } from '@/lib/types';

// Helper to format dates and numbers
const formatValue = (key: string, value: unknown): React.ReactNode => {
  if (typeof value === 'string' && (key.endsWith('At') || key.endsWith('Date'))) {
    try {
      return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return value; // Fallback for invalid date strings
    }
  }
  if (typeof value === 'number' && key.includes('Amount')) {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  }
  if (Array.isArray(value)) {
    return value.join(', ');
  }
  if (value === null || value === undefined || value === '') {
    return <span className="text-zinc-400 italic">N/A</span>;
  }
  return String(value);
};

// Map status to badge variant
const getStatusBadgeVariant = (status: ReturnStatus): React.ComponentProps<typeof Badge>['variant'] => {
  switch (status) {
    case 'pending':
      return 'secondary';
    case 'reviewed':
      return 'info';
    case 'approved':
      return 'success';
    case 'rejected':
      return 'danger';
    case 'processed':
      return 'primary';
    case 'escalated':
      return 'warning';
    case 'cancelled':
      return 'muted';
    default:
      return 'secondary';
  }
};

interface EntityDetailModalProps {
  item: Record<string, unknown> | null;
  open: boolean;
  onClose: () => void;
  title: string;
}

export function EntityDetailModal({ item, open, onClose, title }: EntityDetailModalProps): JSX.Element {
  const { show: showToast } = useDemoToast();

  const handleAction = (action: string, type: 'success' | 'error' | 'info'): void => {
    showToast(`${action} action triggered for ${item?.orderNumber || 'item'}`, type);
    onClose();
  };

  if (!item) return <Modal open={open} onClose={onClose} title={title} />;

  const status = item.status as ReturnStatus;

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="space-y-6 p-4 md:p-6">
        <div className="flex items-center gap-2">
          <Badge variant={getStatusBadgeVariant(status)}>{status.toUpperCase()}</Badge>
          <h3 className="text-lg font-semibold text-zinc-900">{item.orderNumber ? `Order #${item.orderNumber}` : item.customerName}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
          {Object.entries(item)
            .filter(([key]) => key !== 'id' && key !== 'storeId' && key !== '__typename')
            .map(([key, value]) => (
              <div key={key} className="flex flex-col">
                <span className="font-medium text-zinc-500 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="text-zinc-700">{formatValue(key, value)}</span>
              </div>
            ))}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100">
          <Button variant="secondary" onClick={() => handleAction('Archived', 'info')}>
            Archive
          </Button>
          <Button variant="danger" onClick={() => handleAction('Deleted', 'error')}>
            Delete
          </Button>
          <Button variant="primary" onClick={() => handleAction('Approved', 'success')}>
            Approve
          </Button>
        </div>
      </div>
    </Modal>
  );
}

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  onConfirm: () => void;
  confirmLabel?: string;
  variant?: 'danger' | 'info';
}

export function ConfirmModal({
  open,
  onClose,
  title,
  message,
  onConfirm,
  confirmLabel = 'Confirm',
  variant = 'info',
}: ConfirmModalProps): JSX.Element {
  const confirmButtonVariant = variant === 'danger' ? 'danger' : 'primary';

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="p-4 md:p-6 text-sm text-zinc-700">
        <div className="flex items-start gap-4 mb-4">
          {variant === 'danger' ? (
            <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
          ) : (
            <Info className="h-5 w-5 text-blue-500 mt-0.5" />
          )}
          <p>{message}</p>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-zinc-100">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={confirmButtonVariant}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

interface CommandPaletteItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  description?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: CommandPaletteItem[];
}

export function CommandPalette({ open, onClose, items }: CommandPaletteProps): JSX.Element {
  const router = useRouter();
  const [search, setSearch] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredItems = items.filter(
    (item) =>
      item.label.toLowerCase().includes(search.toLowerCase()) ||
      item.description?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      setActiveIndex(0); // Reset active index when opening
    }
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, filteredItems.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[activeIndex]) {
          router.push(filteredItems[activeIndex].href);
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filteredItems, activeIndex, router, onClose]);

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current && activeIndex > -1 && filteredItems.length > 0) {
      const activeElement = listRef.current.children[activeIndex] as HTMLElement;
      if (activeElement) {
        activeElement.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [activeIndex, filteredItems.length]);

  const handleSelect = useCallback((item: CommandPaletteItem) => {
    router.push(item.href);
    onClose();
  }, [router, onClose]);

  if (!open) return <></>;

  return (
    <Modal open={open} onClose={onClose} title="Search" hideHeader>
      <div className="flex flex-col overflow-hidden rounded-xl shadow-md w-full max-w-lg mx-auto bg-white">
        <div className="flex items-center border-b border-zinc-200 p-2">
          <Search className="h-4 w-4 text-zinc-400 mx-2" />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search commands or navigate..."
            className="flex-grow border-none focus:ring-0 shadow-none text-base"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0); // Reset active index on search change
            }}
          />
          <Button variant="ghost" size="sm" onClick={onClose} className="text-zinc-500 hover:text-zinc-900">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="max-h-80 overflow-y-auto py-2" ref={listRef}>
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-zinc-500">No results found.</div>
          ) : (
            filteredItems.map((item, index) => (
              <div
                key={item.href}
                className={cn(
                  'flex items-center gap-3 p-2 mx-2 rounded-md cursor-pointer transition-colors',
                  'hover:bg-zinc-100',
                  activeIndex === index ? 'bg-zinc-100' : ''
                )}
                onClick={() => handleSelect(item)}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {item.icon && <span className="text-zinc-500">{item.icon}</span>}
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-zinc-800">{item.label}</span>
                  {item.description && <span className="text-xs text-zinc-500">{item.description}</span>}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-2 border-t border-zinc-100 text-sm text-zinc-500 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Keyboard className="h-4 w-4" />
            <span>Navigation</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-zinc-100 text-zinc-600 px-1 py-0.5 rounded-sm text-xs">↑↓</span>
            <span>to navigate</span>
            <span className="bg-zinc-100 text-zinc-600 px-1 py-0.5 rounded-sm text-xs">↵</span>
            <span>to select</span>
            <span className="bg-zinc-100 text-zinc-600 px-1 py-0.5 rounded-sm text-xs">esc</span>
            <span>to close</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}