'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Download } from 'lucide-react';

interface ExportButtonsProps {
  profileId: string;
  canExport: boolean;
}

export default function ExportButtons({ profileId, canExport }: ExportButtonsProps) {
  const [loadingCsv, setLoadingCsv] = useState(false);
  const [loadingPdf, setLoadingPdf] = useState(false);

  async function handleExport(format: 'csv' | 'pdf') {
    if (!canExport) {
      alert('Subscribe to Pro to export');
      return;
    }

    const setLoading = format === 'csv' ? setLoadingCsv : setLoadingPdf;
    setLoading(true);

    try {
      const response = await fetch(
        `/api/export/profile/${profileId}?format=${format}`
      );

      if (!response.ok) {
        throw new Error(`Export failed: ${response.statusText}`);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `profile-${profileId}.${format}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(`Failed to export ${format.toUpperCase()}:`, error);
      alert(`Failed to export ${format.toUpperCase()}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleExport('csv')}
        disabled={loadingCsv}
      >
        <FileText className="mr-2 h-4 w-4" />
        {loadingCsv ? 'Exporting...' : 'Export CSV'}
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={() => handleExport('pdf')}
        disabled={loadingPdf}
      >
        <Download className="mr-2 h-4 w-4" />
        {loadingPdf ? 'Exporting...' : 'Export PDF'}
      </Button>
    </div>
  );
}
