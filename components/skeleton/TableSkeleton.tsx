import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Skeleton } from "@/components/ui/skeleton";

export default function TableSkeleton() {
  return (
    <Table className="w-3/4 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Body</TableHead>
          <TableHead className="text-center">Completed</TableHead>
          <TableHead className="text-center">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {Array.from({ length: 5 }).map((_, index) => (
          <TableRow key={index}>
            {/* Title */}
            <TableCell>
              <Skeleton className="h-5 w-32" />
            </TableCell>

            {/* Body */}
            <TableCell>
              <Skeleton className="h-5 w-48" />
            </TableCell>

            {/* Completed */}
            <TableCell>
              <Skeleton className="h-8 w-24 rounded-full mx-auto" />
            </TableCell>

            {/* Actions */}
            <TableCell>
              <div className="flex justify-center gap-4">
                <Skeleton className="h-9 w-9 rounded-md" />
                <Skeleton className="h-9 w-9 rounded-md" />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
