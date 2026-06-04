import React from "react";
import { createCategory, fetchCategories } from "../services/api";

const useCategory = () => {
    const [categories, setCategories] = React.useState<string[]>([]);
    const [loading, setLoading] = React.useState<boolean>(true);
    const [error, setError] = React.useState<string | null>(null);

    const loadCategories = async () => {
        try {
            setLoading(true);
            const data = await fetchCategories();
            setCategories(data.map((cat) => cat.name));
        } catch (err) {
            console.error("Error fetching categories:", err);
            setError("Failed to load categories");
        } finally {
            setLoading(false);
        }
    }
    const addCategory = (newCategory: string) => {
        createCategory(newCategory).then(() => {
            loadCategories();
        }).catch((err) => {
            console.error("Error creating category:", err);
        });
    }
    
    return {
        categories,
        loading,
        error,
        loadCategories,
        addCategory,
    };
}

export interface IUseCategory extends ReturnType<typeof useCategory> {}
export default useCategory;