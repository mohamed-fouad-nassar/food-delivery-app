import { cn } from "cn";
import { Controller, useForm } from "react-hook-form";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import SubmitBtn from "@/components/submit-btn";
import { handleValidationErrors } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  menuCategoryStatus,
  updateMenuCategorySchema,
  updateMenuCategoryValues,
} from "@/features/dashboard/menu-categories/validations";
import type { MenuCategory } from "@/features/restaurants/types";
import type { UpdateMenuCategoryValues } from "@/features/dashboard/menu-categories/types";
import { useUpdateCategory } from "@/features/dashboard/menu-categories/useUpdateCategory";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function UpdateMenuCategoryForm({
  category,
  className,
}: {
  className?: string;
  category: MenuCategory;
}) {
  const form = useForm<UpdateMenuCategoryValues>({
    resolver: zodResolver(updateMenuCategorySchema),
    defaultValues: updateMenuCategoryValues(category),
  });

  const { isUpdating, updateCategory } = useUpdateCategory();

  function onSubmit(data: UpdateMenuCategoryValues) {
    form.clearErrors();
    updateCategory(
      { categoryId: category.id, data },
      {
        onError: (err) =>
          handleValidationErrors<UpdateMenuCategoryValues>(form, err),
      },
    );
  }

  return (
    <form
      className={cn("space-y-4", className)}
      onSubmit={form.handleSubmit(onSubmit)}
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
          name="displayOrder"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="displayOrder">
                DisplayOrder <span className="text-destructive">*</span>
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
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <FieldGroup>
        <Controller
          name="status"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="status">
                Status <span className="text-destructive">*</span>
              </FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id="form-rhf-select-language"
                  aria-invalid={fieldState.invalid}
                  className="min-w-30"
                >
                  <SelectValue placeholder="Select the Status" />
                </SelectTrigger>
                <SelectContent>
                  {menuCategoryStatus.map(({ value, label }) => (
                    <SelectItem key={label} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      {form.formState.errors.root?.server && (
        <p role="alert" className="text-sm text-destructive">
          {form.formState.errors.root.server.message}
        </p>
      )}

      <SubmitBtn
        title="Update Category"
        isPending={isUpdating}
        pendingTitle="Updating Category..."
      />
    </form>
  );
}
