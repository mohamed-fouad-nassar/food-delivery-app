import { Badge } from "@/components/ui/badge";
import type { MenuCategory } from "@/features/restaurants/types";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { badgeVariants } from "@/features/dashboard/menu-categories/menu-category-row";

export default function MenuCategoryDetails({
  category,
}: {
  category: MenuCategory;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Menu Category Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Id</TableCell>
              <TableCell>{category.id}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>{category.name}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Display Order</TableCell>
              <TableCell>{category.displayOrder}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Status</TableCell>
              <TableCell>
                <Badge variant={badgeVariants[category.status]}>
                  {category.status}
                </Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
