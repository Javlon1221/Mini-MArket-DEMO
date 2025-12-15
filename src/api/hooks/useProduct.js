import { useQuery } from "@tanstack/react-query";
import { api } from "../index"; 

// Barcha mahsulotlarni olish
export const useGetProducts = () => {
    return useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const response = await api.get('/products');
            return response.data;
        },
        staleTime: 5 * 60 * 1000, 
    });
};

// Bitta mahsulotni olish
export const useOneProduct = (id) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: async () => {
            if (!id) throw new Error("Product ID is required");
            const response = await api.get(`/products/${id}`);
            return response.data;
        },
        enabled: !!id, // Faqat ID bo'lsa so'rov yuborish
    });
};