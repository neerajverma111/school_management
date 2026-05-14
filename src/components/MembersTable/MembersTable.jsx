import React, { useRef, useState, useMemo } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function MembersTable({ data, onRowClick }) {
  const [sorting, setSorting] = useState([]);

  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Member Name',
        cell: (info) => (
          <div className="font-medium text-foreground">{info.getValue()}</div>
        ),
      },
      {
        accessorKey: 'role',
        header: 'Role',
        cell: (info) => {
          const role = info.getValue();
          return (
            <Badge variant={role === 'teacher' ? 'default' : 'secondary'} className="capitalize">
              {role}
            </Badge>
          );
        },
      },
      {
        accessorKey: 'schoolName',
        header: 'School',
        cell: (info) => <div className="text-muted-foreground">{info.getValue()}</div>,
      },
      {
        accessorKey: 'teacherName',
        header: 'Assigned Teacher',
        cell: (info) => <div className="text-muted-foreground">{info.getValue() || '—'}</div>,
      },
      {
        accessorKey: 'marks',
        header: 'Marks',
        cell: (info) => {
          const marks = info.getValue();
          if (marks == null) return <span className="text-muted-foreground">—</span>;
          const color = marks >= 80 ? 'text-emerald-500' : marks >= 60 ? 'text-blue-500' : 'text-rose-500';
          return <span className={`font-semibold ${color}`}>{marks}</span>;
        },
      },
      {
        accessorKey: 'created_at',
        header: 'Joining Date',
        cell: (info) => (
          <div className="text-muted-foreground text-sm">
            {format(new Date(info.getValue()), 'MMM dd, yyyy')}
          </div>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const { rows } = table.getRowModel();
  const tableContainerRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 52, // Expected row height
    overscan: 10,
  });

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
      <div 
        ref={tableContainerRef} 
        className="flex-1 overflow-auto custom-scrollbar relative"
        style={{ minHeight: '400px', maxHeight: '600px' }}
      >
        <table className="w-full text-sm text-left relative">
          <thead className="text-xs text-muted-foreground uppercase bg-secondary/50 sticky top-0 z-10 backdrop-blur-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <th 
                      key={header.id} 
                      className="px-6 py-4 font-semibold cursor-pointer hover:bg-secondary/70 transition-colors select-none"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center gap-2">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {header.column.getCanSort() && (
                          <span className="text-muted-foreground/50">
                            {{
                              asc: <ChevronUp className="w-4 h-4 text-primary" />,
                              desc: <ChevronDown className="w-4 h-4 text-primary" />,
                            }[header.column.getIsSorted()] ?? <ArrowUpDown className="w-4 h-4" />}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody
            className="divide-y divide-border relative"
            style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const row = rows[virtualRow.index];
              return (
                <tr
                  key={row.id}
                  className="absolute w-full flex items-center hover:bg-secondary/30 transition-colors cursor-pointer"
                  style={{
                    height: `${virtualRow.size}px`,
                    top: 0,
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                  onClick={() => onRowClick && onRowClick(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td 
                      key={cell.id} 
                      className="px-6 flex-1 flex items-center truncate"
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No members found matching your criteria.
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border bg-secondary/20 flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing {rows.length} records</span>
      </div>
    </div>
  );
}
