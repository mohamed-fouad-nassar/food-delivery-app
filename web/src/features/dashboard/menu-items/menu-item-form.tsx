import { cn } from "cn";
import { useSearchParams } from "react-router";
import { Controller, useForm } from "react-hook-form";

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import {
  Select,
  SelectItem,
  SelectValue,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import SubmitBtn from "@/components/submit-btn";
import { handleValidationErrors } from "@/lib/api";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  createMenuItemSchema,
  createMenuItemValues,
  updateMenuItemValues,
} from "@/features/dashboard/menu-items/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import type { MenuCategory, MenuItem } from "@/features/restaurants/types";
import type { CreateMenuItemValues } from "@/features/dashboard/menu-items/types";
import { useCreateMenuItem } from "@/features/dashboard/menu-items/useCreateMenuItem";
import { useUpdateMenuItem } from "@/features/dashboard/menu-items/useUpdateMenuItem";

export default function MenuItemForm({
  menuItem,
  className,
  categoryId,
  categories,
}: {
  categoryId: string;
  className?: string;
  menuItem?: MenuItem;
  categories: MenuCategory[];
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const isUpdate = menuItem !== undefined;
  const form = useForm<CreateMenuItemValues>({
    resolver: zodResolver(createMenuItemSchema),
    defaultValues: isUpdate
      ? updateMenuItemValues(menuItem)
      : createMenuItemValues(categoryId),
  });

  const { isCreating, createItem } = useCreateMenuItem();
  const { isUpdating, updateItem } = useUpdateMenuItem();

  function onsubmit(data: CreateMenuItemValues) {
    form.clearErrors();
    const onError = (err: unknown) =>
      handleValidationErrors<CreateMenuItemValues>(form, err);

    if (menuItem) {
      updateItem(
        {
          id: menuItem.id,
          data,
          previousCategoryId: menuItem.menuCategoryId,
        },
        { onError },
      );
      return;
    }

    createItem({ data }, { onError });
  }

  return (
    <form
      onSubmit={form.handleSubmit(onsubmit)}
      className={cn("space-y-4", className)}
    >
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="name">
                Name <span className="text-destructive">*</span>
              </FieldLabel>
              <Input {...field} aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <FieldGroup>
        <Controller
          name="categoryId"
          control={form.control}
          render={({ field, fieldState }) => {
            const selectedValue = categories
              .filter((cat) => cat.status !== "PENDING")
              .find((cat) => String(cat.id) === String(field.value));

            return (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="categoryId">
                  Category <span className="text-destructive">*</span>
                </FieldLabel>
                <Select
                  value={field.value ? String(field.value) : undefined}
                  onValueChange={(value) => {
                    field.onChange(value);

                    // @TODO: Replace this with a new global manage url search params function
                    const newParams = new URLSearchParams(searchParams);
                    if (value) {
                      newParams.set("category", value);
                    } else {
                      newParams.delete("category");
                    }
                    setSearchParams(newParams, { replace: true });
                  }}
                >
                  <SelectTrigger
                    id="categoryId"
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Select a Category">
                      {selectedValue ? selectedValue.name : undefined}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {categories
                      .filter((cat) => cat.status !== "PENDING")
                      .map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            );
          }}
        />
      </FieldGroup>

      <FieldGroup>
        <Controller
          name="imgUrl"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="imgUrl">Image Url</FieldLabel>
              <Input
                {...field}
                aria-invalid={fieldState.invalid}
                placeholder="https://placehold.co/600x400?Menu+Item"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <FieldGroup>
        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="description">
                Description <span className="text-destructive">*</span>
              </FieldLabel>
              <Textarea {...field} aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <div className="flex flex-col sm:flex-row gap-4">
        <FieldGroup>
          <Controller
            name="unitPrice"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="unitPrice">
                  Unit Price ($)<span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  type="number"
                  value={field.value ?? ""}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="prepTimeMinutes"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="prepTimeMinutes">
                  Preparation Time (Min)
                  <span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  type="number"
                  value={field.value ?? ""}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    field.onChange(value === "" ? undefined : Number(value));
                  }}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </div>

      <FieldGroup>
        <Controller
          name="isActive"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="isActive"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  aria-invalid={fieldState.invalid}
                />
                <FieldLabel htmlFor="isActive">
                  Is This Item Active Currently
                </FieldLabel>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <SubmitBtn
        isPending={isUpdate ? isUpdating : isCreating}
        title={isUpdate ? "Update Item" : "Create new Item"}
        pendingTitle={isUpdate ? "Updating item... " : "Creating item..."}
      />
    </form>
  );
}
