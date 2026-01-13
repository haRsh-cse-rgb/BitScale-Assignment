'use client';

import { useState, useEffect } from 'react';
import {
  Home,
  Star,
  Download,
  ChevronDown,
  Settings,
  X,
  AlertCircle,
  Plus,
  Database,
  Sparkles,
  Zap,
  Trash2,
  ArrowUpDown,
  Cloud,
  User,
  Building2,
  LayoutList,
  Columns3,
  FilterIcon,
  Users,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Check,
  Hourglass,
  Layers,
  Building,
  MoreVertical,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { sampleData } from './sampleData';

export type GridRow = {
  id: string;
  data: Record<string, string>;
};

export type GridColumn = {
  id: string;
  name: string;
};

export default function GridPage() {
  const { toast } = useToast();
  const [showBanner, setShowBanner] = useState(true);
  const [columns, setColumns] = useState<GridColumn[]>([
    { id: 'name', name: 'Imported Data' },
    { id: 'lastUpdated', name: 'Last Updated At' },
    { id: 'company', name: 'Company Name' },
    { id: 'companyWebsite', name: 'Company Website' },
    { id: 'linkedinUrl', name: 'LinkedIn Job URL' },
    { id: 'emailWaterfall', name: 'Email Waterfall' },
    { id: 'emailStatus', name: 'Email Status' },
    { id: 'email', name: 'Email' },
    { id: 'icp', name: 'ICP' },
    // { id: 'derivedEmail', name: 'Derived Email' },
    { id: 'enrichCompany', name: 'Enrich Company' },
    { id: 'phoneWaterfall', name: 'Phone Waterfall' },
    { id: 'linkScraper1', name: 'Link Scraper 1' },
    { id: 'linkScraper2', name: 'Link Scraper 2' },
  ]);
  const [rows, setRows] = useState<GridRow[]>(() =>
    sampleData.map((row) => ({
      id: String(row.id),
      data: {
        name: row.name,
        lastUpdated: row.lastUpdated,
        company: row.company,
        companyLogoUrl: row.companyLogoUrl,
        companyWebsite: row.companyWebsite,
        linkedinUrl: row.linkedinUrl,
        emailWaterfall: row.emailWaterfall,
        emailStatus: row.emailStatus,
        statusType: row.statusType,
        email: row.email,
        icp: row.icp,
        // derivedEmail: row.derivedEmail,
        enrichCompany: row.enrichCompany,
        phoneWaterfall: row.phoneWaterfall,
        linkScraper1: row.linkScraper1,
        linkScraper2: row.linkScraper2,
      },
    }))
  );
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [filterColumn, setFilterColumn] = useState<string | null>(null);
  const [filterValue, setFilterValue] = useState('');
  const [newColumnName, setNewColumnName] = useState('');
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [loadedCount, setLoadedCount] = useState(sampleData.length);

  const loadMoreData = () => {
    const itemsToLoad = 10; // Load at least 10 more items
    const newRows: GridRow[] = [];
    
    // Generate new rows by cycling through sampleData and creating variations
    for (let i = 0; i < itemsToLoad; i++) {
      const baseData = sampleData[i % sampleData.length];
      const newId = loadedCount + i + 1;
      
      newRows.push({
        id: String(newId),
        data: {
          name: `${baseData.name} ${Math.floor(newId / sampleData.length) > 0 ? `(${Math.floor(newId / sampleData.length)})` : ''}`.trim(),
          lastUpdated: baseData.lastUpdated,
          company: baseData.company,
          companyLogoUrl: baseData.companyLogoUrl,
          companyWebsite: baseData.companyWebsite,
          linkedinUrl: baseData.linkedinUrl,
          emailWaterfall: baseData.emailWaterfall,
          emailStatus: baseData.emailStatus,
          statusType: baseData.statusType,
          email: baseData.email,
          icp: baseData.icp,
          enrichCompany: baseData.enrichCompany,
          phoneWaterfall: baseData.phoneWaterfall,
          linkScraper1: baseData.linkScraper1,
          linkScraper2: baseData.linkScraper2,
        },
      });
    }
    
    setRows((prevRows) => [...prevRows, ...newRows]);
    setLoadedCount(loadedCount + itemsToLoad);
    
    toast({
      title: 'Data Loaded',
      description: `Successfully loaded ${itemsToLoad} more items.`,
    });
  };

  const addColumn = () => {
    if (!newColumnName.trim()) {
      setIsAddingColumn(false);
      return;
    }

    const newId = `col_${Date.now()}`;
    const newColumn: GridColumn = {
      id: newId,
      name: newColumnName,
    };

    setColumns([...columns, newColumn]);
    setNewColumnName('');
    setIsAddingColumn(false);
  };

  const handleAddColumnClick = () => {
    setIsAddingColumn(true);
  };

  const addRow = () => {
    const newData: Record<string, string> = {};
    columns.forEach((col) => {
      newData[col.id] = '';
    });

    const newRow: GridRow = {
      id: `row_${Date.now()}`,
      data: newData,
    };

    setRows([...rows, newRow]);
  };

  const deleteRow = (rowId: string) => {
    setRows(rows.filter((r) => r.id !== rowId));
  };

  const deleteColumn = (columnId: string) => {
    setColumns(columns.filter((c) => c.id !== columnId));
    setRows(
      rows.map((row) => {
        const newData = { ...row.data };
        delete newData[columnId];
        return { ...row, data: newData };
      })
    );
  };

  const updateCell = (rowId: string, columnId: string, value: string) => {
    setRows(
      rows.map((r) =>
        r.id === rowId ? { ...r, data: { ...r.data, [columnId]: value } } : r
      )
    );
  };

  const getFilteredAndSortedRows = () => {
    let filtered = rows;

    if (filterColumn && filterValue) {
      filtered = rows.filter((row) => {
        const cellValue = String(row.data[filterColumn] || '').toLowerCase();
        return cellValue.includes(filterValue.toLowerCase());
      });
    }

    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        const aVal = String(a.data[sortBy] || '');
        const bVal = String(b.data[sortBy] || '');
        const comparison = aVal.localeCompare(bVal);
        return sortAsc ? comparison : -comparison;
      });
    }

    return filtered;
  };

  const displayedRows = getFilteredAndSortedRows();

  const renderCellContent = (row: GridRow, col: GridColumn) => {
    const value = row.data[col.id] || '';

    if (col.id === 'name') {
      return (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-sky-50/50 rounded-full border border-sky-100/50 w-fit group cursor-pointer hover:bg-sky-100 transition-colors">
          <Users className="w-4 h-4 text-sky-600/80" />
          <span className="text-sm text-slate-600 font-medium">
            {value}
          </span>
          <ChevronRight className="w-4 h-4 text-slate-400 ml-1" />
        </div>
      );
    }

    if (col.id === 'company') {
      const logoUrl = row.data.companyLogoUrl || '';

      const initials =
        value
          .split(' ')
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase() || '?';

      return (
        <div className="flex items-center gap-3">
          <div className="relative w-7 h-7">
            <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-600">
              {initials}
            </div>
            {logoUrl && (
              <img
                src={logoUrl}
                alt={value || 'Company logo'}
                className="absolute inset-0 w-7 h-7 rounded-full object-contain border border-gray-200"
                onError={(e) => {
                  // If Clearbit fails, just hide the image and show initials underneath
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
          </div>
          <span className="text-sm text-gray-900 font-medium truncate">
            {value || '-'}
          </span>
        </div>
      );
    }

    if (col.id === 'companyWebsite' || col.id === 'linkedinUrl') {
      if (!value) return <span className="text-sm text-gray-400">-</span>;
      return (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors group"
        >
          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
          <span className="truncate max-w-[220px]">
            {value.replace(/^https?:\/\//, '')}
          </span>
        </a>
      );
    }

    if (col.id === 'emailWaterfall') {
      const statusType = row.data.statusType || '';
      const isSuccess = statusType === 'success' || value === 'Email Found';
      const isWarning = statusType === 'warning' || value.toLowerCase().includes('run condition');
    
      if (isSuccess) {
        return (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-full group cursor-pointer hover:bg-slate-100 transition-colors">
            <div className="flex items-center justify-center w-4 h-4 bg-green-500 rounded-[3px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
              <Check className="w-3 h-3 text-white stroke-[4]" />
            </div>
            <span className="text-sm text-slate-600 font-medium">
              {value || 'Email Found'}
            </span>
            <ChevronRight className="w-4 h-4 text-slate-300 ml-1" />
          </div>
        );
      }
    
      if (isWarning) {
        return (
          <span className="text-sm text-amber-600 italic font-medium">
            {value}
          </span>
        );
      }
    
      return (
        <span className="text-sm text-slate-500">
          {value || '-'}
        </span>
      );
    }

    if (col.id === 'emailStatus') {
      const status = value?.toLowerCase() || '';
      const isSuccess = status.includes('found');
      const isWarning = status.includes('not met');
      const isLoading = status.includes('loading');
      const isError = status.includes('no email');
    
      // Pill style for "Email Found"
      if (isSuccess) {
        return (
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F0F5F9] rounded-full group cursor-pointer border border-transparent hover:border-slate-200 transition-all">
            <div className="flex items-center justify-center w-4 h-4 bg-[#13C002] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
              <Check className="w-3 h-3 text-white stroke-[4]" />
            </div>
            <span className="text-[13px] text-[#475569] font-medium">
              {value}
            </span>
            <ChevronRight className="w-4 h-4 text-[#94A3B8] ml-1" />
          </div>
        );
      }
    
      // Italicized Amber for "Run condition not met"
      if (isWarning) {
        return (
          <span className="text-[14px] text-[#B47814] italic font-medium">
            {value}
          </span>
        );
      }
    
      // Italicized Muted for "Loading..."
      if (isLoading) {
        return (
          <span className="text-[14px] text-[#94A3B8] italic">
            {value}
          </span>
        );
      }
    
      // Red X style for "No email"
      if (isError) {
        return (
          <div className="flex items-center gap-2">
            <X className="w-4 h-4 text-[#D0021B] stroke-[3]" />
            <span className="text-[14px] text-[#475569] font-medium">
              {value}
            </span>
          </div>
        );
      }
    
      // Default fallback
      return (
        <span className="text-[14px] text-[#475569]">
          {value || '-'}
        </span>
      );
    }

    if (col.id === 'email') {
      if (!value) return <span className="text-sm text-gray-400">-</span>;
      return (
        <a
          href={`mailto:${value}`}
          className="text-sm text-blue-600 hover:underline truncate max-w-[220px] block"
        >
          {value}
        </a>
      );
    }

    if (col.id === 'icp') {
      const isIcp = value === 'ICP';
      return (
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full border ${isIcp
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-gray-100 text-gray-700 border-gray-200'
            }`}
        >
          {value || '-'}
        </span>
      );
    }

    if (col.id === 'phoneWaterfall') {
      return (
        <span className="text-sm text-orange-500 truncate max-w-[240px] block">
          {value || '-'}
        </span>
      );
    }

    if (col.id === 'enrichCompany') {
      const isError = value.toLowerCase().includes('error');
      return (
        <span
          className={`text-sm truncate max-w-[240px] block ${isError ? 'text-orange-600' : 'text-gray-900'
            }`}
          title={value}
        >
          {value || '-'}
        </span>
      );
    }

    if (col.id === 'linkScraper1' || col.id === 'linkScraper2') {
      return (
        <span className="text-sm text-rose-500 truncate max-w-[200px] block">
          {value || '-'}
        </span>
      );
    }

    return <span className="text-sm text-gray-900">{value || '-'}</span>;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Home className="w-5 h-5 text-gray-600" />
          <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Workbook / Bitscale UX/UI testing flow /
          </span>

          <span className="text-sm font-semibold text-gray-900">
            Bitscale grid only...
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Cloud className="w-5 h-5 text-emerald-600" />
          <div className="flex items-center gap-2 border-2 border-dashed border-emerald-300 rounded-full px-3 py-1 bg-emerald-50">

            {/* Database Icon */}
            <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white border border-emerald-300">
              <Database className="w-3.5 h-3.5 text-emerald-600" />
            </div>

            {/* Usage text */}
            <span className="text-sm font-semibold text-emerald-700">
              {rows.length}/5000
            </span>

            {/* Cloud Icon (NEW) */}


            {/* Plan badge */}
            <Badge className="bg-emerald-600 hover:bg-emerald-700 text-[11px] font-semibold px-3 py-0.5 rounded-full">
              Free
            </Badge>
          </div>
        </div>

      </header>

      {showBanner && (
        <div className="bg-red-600 text-white px-4 py-3 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm font-medium">
              Payment failed. 450,000 credits will permanently expire in 30 days
            </span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="bg-white text-gray-900 hover:bg-gray-100"
          >
            Pay Now
          </Button>
        </div>
      )}

      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center gap-2 flex-wrap bg-gray-50/50 p-2 rounded-lg">
  {/* Load Data Button */}
  <Button 
    variant="outline" 
    size="sm" 
    onClick={loadMoreData}
    className="h-9 gap-2 rounded-xl bg-gray-100 border-gray-200 hover:bg-gray-200 text-slate-700 relative"
  >
    <div className="flex -space-x-2">
      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center border border-white">
        <User className="w-3 h-3 text-blue-500" />
      </div>
      <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center border border-white text-green-600">
        <Building2 className="w-3 h-3" />
      </div>
    </div>
    <span className="font-medium">Load Data</span>
    <ChevronDown className="w-4 h-4 opacity-50" />
    <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-blue-600 text-white border-2 border-white rounded-full text-[10px]">
      1
    </Badge>
  </Button>

  <div className="h-6 w-[1px] bg-gray-300 mx-1" />

  {/* Rows Info */}
  <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-sm text-slate-600 relative">
    <LayoutList className="w-4 h-4 text-slate-400" />
    <span>{rows.length} Rows</span>
    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full border border-white" />
  </div>

  {/* Columns Info */}
  <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-sm text-slate-600 relative">
    <Columns3 className="w-4 h-4 text-slate-400" />
    <span>{columns.length}/20 Columns</span>
    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full border border-white" />
  </div>

  {/* Sort Tool */}
  <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-sm text-slate-600 relative group">
    <div className="p-0.5 border border-amber-400 rounded bg-amber-50">
      <ArrowUpDown className="w-4 h-4 text-amber-500" />
    </div>
    <select
      value={sortBy || ''}
      onChange={(e) => setSortBy(e.target.value || null)}
      className="bg-transparent outline-none cursor-pointer pr-1"
    >
      <option value="">Sort by</option>
      {columns.map((col) => (
        <option key={col.id} value={col.id}>{col.name}</option>
      ))}
    </select>
    <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full border border-white" />
  </div>

  {/* Filter Tool */}
  <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-sm text-slate-600 relative">
    <FilterIcon className="w-4 h-4 text-slate-400" />
    <select
      value={filterColumn || ''}
      onChange={(e) => setFilterColumn(e.target.value || null)}
      className="bg-transparent outline-none cursor-pointer"
    >
      <option value="">Filter</option>
      {columns.map((col) => (
        <option key={col.id} value={col.id}>{col.name}</option>
      ))}
    </select>
    {filterColumn && (
      <input
        type="text"
        placeholder="Value..."
        value={filterValue}
        onChange={(e) => setFilterValue(e.target.value)}
        className="ml-1 w-20 outline-none border-l pl-2 border-gray-200"
      />
    )}
    <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-blue-600 text-white border-2 border-white rounded-full text-[10px]">
      1
    </Badge>
  </div>
</div>

        <div className="flex items-center gap-4">

          <Button variant="outline" size="sm" className="gap-2">
            Action <ChevronDown className="w-4 h-4" />
          </Button>
          <Button size="sm" className="gap-2 bg-gray-900 hover:bg-gray-800">
            <Sparkles className="w-4 h-4" />
            Enrichment <ChevronDown className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowBanner(!showBanner)}
            className="
    w-10 h-10
    rounded-full
    p-0
    bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500
    text-white
    shadow-md
    transition-all
  "
          >
            <Sparkles className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto overflow-x-auto">
        <div className="min-w-max">
          <table className="w-full border-collapse text-[13px]">
            <thead className="bg-gray-100 sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="border-r border-gray-200 px-4 py-2 text-left text-[11px] font-semibold text-gray-500 w-10 bg-gray-50">
                  #
                </th>
                {columns.map((col) => (
                  <th
                    key={col.id}
                    className="border-r border-gray-200 px-4 py-2 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wide min-w-[180px] bg-gray-50"
                  >
                    <div className="flex items-center gap-2 justify-between group">
                      <span>{col.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteColumn(col.id)}
                        className="opacity-0 group-hover:opacity-100 text-red-600 hover:text-red-700 hover:bg-red-50 w-6 h-6 p-0"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </th>
                ))}
                <th className="border-r border-gray-200 px-4 py-2 bg-gray-50">
                  {isAddingColumn ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Column name"
                        value={newColumnName}
                        onChange={(e) => setNewColumnName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            addColumn();
                          } else if (e.key === 'Escape') {
                            setIsAddingColumn(false);
                            setNewColumnName('');
                          }
                        }}
                        onBlur={() => {
                          if (!newColumnName.trim()) {
                            setIsAddingColumn(false);
                          }
                        }}
                        autoFocus
                        className="text-[11px] border border-gray-300 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-w-[150px]"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={addColumn}
                        className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 w-6 h-6 p-0"
                        title="Add Column"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setIsAddingColumn(false);
                          setNewColumnName('');
                        }}
                        className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 w-6 h-6 p-0"
                        title="Cancel"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleAddColumnClick}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded px-3 py-1"
                      title="Add New Column"
                    >
                      <Plus className="w-4 h-4" />
                      <span className="text-[11px] font-medium">Add New Column</span>
                    </Button>
                  )}
                </th>
                <th className="border-r border-gray-200 px-4 py-2 w-12 bg-gray-50"></th>
                <th className="border-r border-gray-200 px-4 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {displayedRows.map((row, index) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="border-r border-gray-200 px-4 py-3 text-xs text-gray-500 bg-gray-50">
                    {index + 1}
                  </td>
                  {columns.map((col) => (
                    <td
                      key={col.id}
                      className="border-r border-gray-200 px-4 py-3 text-sm align-top"
                    >
                      <div className="pr-2 min-w-[140px] max-w-[260px]">
                        {renderCellContent(row, col)}
                      </div>
                    </td>
                  ))}
                  <td className="border-r border-gray-200 px-4 py-3"></td>
                  <td className="border-r border-gray-200 px-4 py-3">
                    
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteRow(row.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="border-r border-gray-200 px-4 py-3 bg-gray-50">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={addRow}
                    className="w-full h-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                    title="Add Row"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </td>
                {columns.map((col) => (
                  <td key={col.id} className="border-r border-gray-200 px-4 py-3 bg-gray-50"></td>
                ))}
                <td className="border-r border-gray-200 px-4 py-3 bg-gray-50"></td>
                <td className="border-r border-gray-200 px-4 py-3 bg-gray-50"></td>
                <td className="px-4 py-3 bg-gray-50"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <footer className="bg-white border-t border-gray-200 px-4 py-2 flex items-center justify-between flex-wrap gap-2 min-h-[50px]">
  <div className="flex items-center gap-4 flex-wrap">
    {/* + Grid Button */}
    <Button
      variant="outline"
      size="sm"
      className="h-8 gap-1.5 rounded-md bg-white border-gray-200 hover:bg-gray-50 text-slate-700 shadow-sm px-3"
    >
      <Plus className="w-3.5 h-3.5 text-slate-500" />
      <span className="text-xs font-semibold">Grid</span>
    </Button>

    {/* Bitscale grid only text */}
    <div className="flex items-center gap-1.5">
      <span className="text-xs text-blue-600 font-semibold cursor-pointer">
        Bitscale grid only
      </span>
      <MoreVertical className="w-3.5 h-3.5 text-blue-600 cursor-pointer" />
    </div>

    {/* Category labels with scroll */}
    <div className="flex items-center gap-4 text-[12px] text-slate-400 font-medium ml-2">
      <span className="cursor-pointer hover:text-slate-600">User Engagement...</span>
      <span className="cursor-pointer hover:text-slate-600">Customer Insights...</span>
      <span className="cursor-pointer hover:text-slate-600">Audience Interact...</span>
      <span className="cursor-pointer hover:text-slate-600">Lead Generation...</span>
      
      <div className="flex items-center gap-4 ml-2">
        <ChevronLeft className="w-4 h-4 text-slate-300 cursor-pointer hover:text-slate-500" />
        <ChevronRight className="w-4 h-4 text-slate-300 cursor-pointer hover:text-slate-500" />
      </div>
    </div>
  </div>

  <div className="flex items-center gap-3">
    {/* Kill Run Button */}
    <Button
      variant="ghost"
      size="sm"
      className="h-8 gap-2 text-red-500 hover:text-red-600 hover:bg-red-50 px-2"
    >
      <div className="w-4 h-4 border border-red-500 rounded flex items-center justify-center">
        <X className="w-3 h-3 stroke-[3]" />
      </div>
      <span className="text-xs font-semibold">Kill Run</span>
    </Button>

    <div className="h-6 w-[1px] bg-gray-200 mx-1" />

    {/* Auto Run Button */}
    <Button
      variant="outline"
      size="sm"
      className="h-8 gap-2 rounded-lg border-gray-200 hover:bg-gray-50 text-slate-700 relative px-3 shadow-sm"
    >
      <Hourglass className="w-3.5 h-3.5 text-slate-500" />
      <span className="text-xs font-semibold">Auto Run</span>
      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full border border-white" />
    </Button>

    {/* Auto Dedupe Button */}
    <Button
      variant="outline"
      size="sm"
      className="h-8 gap-2 rounded-lg border-gray-200 hover:bg-gray-50 text-slate-700 relative px-3 shadow-sm"
    >
      <Layers className="w-3.5 h-3.5 text-slate-500" />
      <span className="text-xs font-semibold">Auto Dedupe</span>
      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full border border-white" />
    </Button>

    {/* Support Button */}
    <Button
      variant="outline"
      size="sm"
      className="h-8 gap-2 rounded-xl bg-[#E2E8F0] border-transparent hover:bg-slate-300 text-slate-700 px-4"
    >
      <div className="italic font-serif font-bold text-xs">B</div>
      <span className="text-xs font-semibold">Support</span>
    </Button>
  </div>
</footer>
    </div>
  );
}
