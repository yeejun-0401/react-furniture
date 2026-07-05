import { createContext, useMemo, useContext } from "react";
import { ProductRepository } from "../data/product/productRepository";
import { ProductRepositoryMock } from "../data/product/productRepositoryMock"
import type { PropsWithChildren } from "react";

export interface RepositoryContextType{
    productRepository: ProductRepository;
}

const RepositoryContext = createContext<RepositoryContextType>(null as never);

function internalCreateDefaultRepositoryContextValue(){
    const productRepository: ProductRepository = new ProductRepositoryMock();

    const repositoryContext = {
        productRepository,
    }

    return repositoryContext;
}

export function createDefaultRepositoryContextValue(
){
    const internalContext = internalCreateDefaultRepositoryContextValue();
    const repositoryContext = {
        ...internalContext,
    };
    return repositoryContext;
}

export function RepositoryProvider(props: PropsWithChildren){
    const { children } = props;
    const defaultRepositoryContextValue = useMemo(()=>{
        return createDefaultRepositoryContextValue();
    },[])
    return(
        <RepositoryContext.Provider value={defaultRepositoryContextValue}>
            {children}
        </RepositoryContext.Provider>
    );
}
export function useRepositoryContext() {
  return useContext(RepositoryContext);
}