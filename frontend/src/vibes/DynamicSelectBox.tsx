/**
 * Reusable SelectBox component with native "Add New" feature
 */

import React, { useState } from "react";
import { COLORS } from "../constants/colors";

interface DynamicSelectBoxProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  options: Array<{ value: string; label: string }>;
  onOptionAdded?: (newOption: { value: string; label: string }) => void; // Callback to notify parent component
}

export function DynamicSelectBox({
  label,
  error,
  fullWidth = false,
  options,
  onOptionAdded,
  onChange,
  value,
  ...props
}: DynamicSelectBoxProps) {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newItemText, setNewItemText] = useState("");

  const ADD_NEW_TRIGGER = "ADD_NEW_TRIGGER_INTERNAL_VAL";

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === ADD_NEW_TRIGGER) {
      setIsAddingNew(true);
      setNewItemText("");
      
      if (onChange) {
        const syntheticEvent = {
          ...e,
          target: { ...e.target, value: "" }
        } as React.ChangeEvent<HTMLSelectElement>;
        onChange(syntheticEvent);
      }
    } else {
      setIsAddingNew(false);
      if (onChange) onChange(e);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = newItemText.trim();

    if (trimmedText) {
      const generatedValue = trimmedText.toLowerCase().replace(/\s+/g, "-");
      
      if (onOptionAdded) {
        onOptionAdded({ value: generatedValue, label: trimmedText });
      }

      if (onChange) {
        const mockEvent = {
          target: { value: generatedValue }
        } as unknown as React.ChangeEvent<HTMLSelectElement>;
        onChange(mockEvent);
      }

      setNewItemText("");
      setIsAddingNew(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    width: fullWidth ? "100%" : "auto",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: 600,
    color: COLORS.text.primary,
  };

  const selectStyle: React.CSSProperties = {
    padding: "0.5rem 0.75rem",
    fontSize: "1rem",
    border: `1px solid ${error ? COLORS.danger : COLORS.border}`,
    borderRadius: "0.375rem",
    outline: "none",
    transition: "border-color 0.2s",
    backgroundColor: COLORS.background.main,
    color: COLORS.text.primary,
    cursor: "pointer",
    width: "100%",
  };

  const inputStyle: React.CSSProperties = {
    flex: 1,
    padding: "0.5rem 0.75rem",
    fontSize: "1rem",
    border: `1px solid ${COLORS.border}`,
    borderRadius: "0.375rem",
    outline: "none",
    backgroundColor: COLORS.background.main,
    color: COLORS.text.primary,
  };

  const actionButtonStyle = (isCancel: boolean): React.CSSProperties => ({
    padding: "0.5rem 0.75rem",
    border: "none",
    borderRadius: "0.375rem",
    cursor: "pointer",
    fontWeight: 600,
    backgroundColor: isCancel ? COLORS.border : COLORS.text.primary,
    color: isCancel ? COLORS.text.primary : COLORS.background.main,
  });

  const errorStyle: React.CSSProperties = {
    fontSize: "0.75rem",
    color: COLORS.danger,
    marginTop: "-0.25rem",
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      
      <select 
        style={selectStyle} 
        onChange={handleSelectChange}
        value={isAddingNew ? "" : value}
        {...props}
      >
        <option value="">Select...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
        <option disabled>────────────────────</option>
        <option value={ADD_NEW_TRIGGER} style={{ fontWeight: "bold", color: COLORS.text.primary }}>
          ➕ Add New...
        </option>
      </select>

      {isAddingNew && (
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.25rem" }}>
          <input
            type="text"
            placeholder="Type new option..."
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            autoFocus
            style={inputStyle}
          />
          <button type="button" onClick={handleAddItem} style={actionButtonStyle(false)}>
            Add
          </button>
          <button type="button" onClick={() => setIsAddingNew(false)} style={actionButtonStyle(true)}>
            Cancel
          </button>
        </div>
      )}

      {error && <span style={errorStyle}>{error}</span>}
    </div>
  );
}
