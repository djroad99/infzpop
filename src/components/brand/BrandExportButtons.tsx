'use client';

import { useState } from 'react';
import { Download, FileText, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BrandExportButtonsProps {
  brandId: string;
  canExport: boolean;
}

export default function BrandExportButtons({ brandId, canExport }: BrandExportButtonsProps) {
  const [loadingFormat, setLoadingFormat] = useState<'csv' | 'pdf' | null>(null);

  const handleExport = async (format: 'csv' | 'pdf') => {
    if (!canExport) {
      alert('Subscribe to Infzpop Pro to export brand data. Upgrade at infzpop.com/pricing.');
      return;
    }

    try {
      setLoadingFormat(format);
      const response = await fetch(`/api/export/brand/${brandId}?format=${format}`);

      if (!response.ok) {
        throw new Error(`Export failed: ${response.statusText}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `brand-${brandId}-export.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Failed to export ${format}:`, error);
      alert(`Failed to export ${format}. Please try again.`);
    } finally {
      setLoadingFormat(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleExport('csv')}
        disabled={loadingFormat !== null}
      >
        {loadingFormat === 'csv' ? (
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <Download className="h-4 w-4 mr-2" />
        )}
        Export CSV
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleExport('pdf')}
        disabled={loadingFormat !== null}
      >
        {loadingFormat === 'pdf' ? (
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <FileText className="h-4 w-4 mr-2" />
        )}
        Export PDF
      </Button>
    </div>
  );
}
