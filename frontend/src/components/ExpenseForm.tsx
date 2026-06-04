/**
 * Form component for adding/editing expenses
 */

import React, { useEffect } from "react";
import { ExpenseFormData } from "../types";
import { EXPENSE_CATEGORIES } from "../constants/categories";
import { TextField, SelectBox, Button } from "../vibes";
import { useExpenseForm } from "../hooks/useExpenseForm";
import { DynamicSelectBox } from "../vibes/DynamicSelectBox";
import { createCategory } from "../services/api";
import useCategory from "../hooks/useCategory";

interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Expense",
}: ExpenseFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } =
    useExpenseForm({
      initialData,
      onSubmit,
    });

  const category = useCategory();

  useEffect(() => {
    category.loadCategories();
  }, [])

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  const handleOptionAdded = (newOpt: {
    value: string;
    label: string;
  }) => {
    if (newOpt.label.trim()) {
      if (!category.categories.includes(newOpt.label)) {
        createCategory(newOpt.label).then(() => {
          category.loadCategories();
        }).catch((err) => {
          console.error("Error creating category:", err);
        });
      }
      else {
        handleChange("category", newOpt.value);
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <TextField
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        value={formData.amount}
        onChange={(e) => handleChange("amount", e.target.value)}
        error={errors.amount}
        fullWidth
        required
      />

      <TextField
        label="Description"
        type="text"
        placeholder="Enter description"
        value={formData.description}
        onChange={(e) => handleChange("description", e.target.value)}
        error={errors.description}
        fullWidth
        required
      />

      <DynamicSelectBox
        label="Category"
        options={category.categories.map((cat) => ({ value: cat, label: cat }))}
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        onOptionAdded={handleOptionAdded}
        error={errors.category}
        fullWidth
        required
      />

      <TextField
        label="Date"
        type="date"
        max={new Date().toISOString().split("T")[0]}
        value={formData.date}
        onChange={(e) => handleChange("date", e.target.value)}
        error={errors.date}
        fullWidth
        required
      />

      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
