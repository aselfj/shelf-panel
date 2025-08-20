"use client";

import { useState, useEffect, useRef } from 'react';

interface SearchableSelectProps {
  placeholder: string;
  options: Array<{
    id: string;
    assetTag: string;
    manufacturer?: string;
    model?: string;
    status: string;
    assigneeId?: string | null;
    originalData?: any;
  }>;
  onSelect: (option: any) => void;
  loading: boolean;
  currentEmployeeId?: string;
}

export function SearchableSelect({ 
  placeholder, 
  options, 
  onSelect, 
  loading,
  currentEmployeeId 
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 过滤选项
  useEffect(() => {
    const filtered = options.filter(option => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        option.assetTag.toLowerCase().includes(searchLower) ||
        (option.manufacturer && option.manufacturer.toLowerCase().includes(searchLower)) ||
        (option.model && option.model.toLowerCase().includes(searchLower));
      
      // 只显示可用的设备（库存、未分配、或当前员工的设备）
      const isAvailable = 
        option.status === 'stock' || 
        option.assigneeId === currentEmployeeId || 
        !option.assigneeId;
      
      return matchesSearch && isAvailable;
    });
    setFilteredOptions(filtered);
  }, [searchTerm, options, currentEmployeeId]);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (option: any) => {
    onSelect(option);
    setIsOpen(false);
    setSearchTerm('');
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  const getStatusText = (status: string, assigneeId?: string | null) => {
    if (status === 'stock') return '库存';
    if (assigneeId === currentEmployeeId) return '当前分配';
    if (assigneeId) return '已分配';
    return '未分配';
  };

  const getStatusColor = (status: string, assigneeId?: string | null) => {
    if (status === 'stock') return 'text-blue-600';
    if (assigneeId === currentEmployeeId) return 'text-green-600';
    if (assigneeId) return 'text-orange-600';
    return 'text-gray-600';
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={loading}
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          {loading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          ) : (
            <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </div>
      </div>

      {isOpen && !loading && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <div
                key={option.id}
                onClick={() => handleSelect(option)}
                className="px-3 py-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{option.assetTag}</div>
                    <div className="text-sm text-gray-600">
                      {option.manufacturer} {option.model}
                    </div>
                  </div>
                  <div className={`text-xs ${getStatusColor(option.status, option.assigneeId)}`}>
                    {getStatusText(option.status, option.assigneeId)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-3 py-2 text-sm text-gray-500">
              {searchTerm ? '未找到匹配的设备' : '暂无可用设备'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
