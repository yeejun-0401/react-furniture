import { useRepositoryContext } from "../../context/RepositoryContext"
import { ProductQueryKeys } from "../../lib/query-keys/productQueryKeys"
import { useQuery } from "@tanstack/react-query";


export function useProductQuery(id: string) {
  const { productRepository } = useRepositoryContext();

  return useQuery({
    queryKey: ProductQueryKeys.getProductById(id),
    queryFn: () => productRepository.getProductById(id),
  });
}