"use client";

import { useEffect, useRef, useState } from "react";
import { NEXT_API_URL } from "@/utils/apiURL";
import Loading from "@/components/loading";
import AddProductForm from "@/components/profile/homeComponents/addProductForm";
import ListItem from "@/components/profile/homeComponents/listItem";
import { ProductType } from "@/types/productType";

import { useRouter } from "next/navigation";

type ProductProps = Pick<ProductType, "name" | "sku" | "stock">;

type API_DATA = {
  data: {
    hasNext: boolean;
    next?: string;
    productsData: ProductProps[] | null;
  };
};

const ProductList = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [serverError, setServerError] = useState<boolean>(false);
  const [serverSuccess, setServerSuccess] = useState<boolean>(false);
  const [invalidValueError, setInvalidValueError] = useState<boolean>(false);
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [showAddItemBox, setShowAddItemBox] = useState<boolean>(false);

  const [hasNext, setHasNext] = useState<boolean>(false);
  const [nextItemSKU, setNextItemSKU] = useState<string>("");
  const hasLoaded = useRef<boolean>(false);

  // const [showExitBox, setShowExitBox] = useState<boolean>(false);
  // const exit = async () => {
  //   const request = await fetch(`${NEXT_API_URL}/user/logout`, {
  //     method: "GET",
  //     credentials: "include",
  //   });

  //   if (!request.ok) {
  //     return setErrorMessage(true);
  //   }

  //   router.push("/login");
  // };

  // const removeItem = async (data: { id: number }) => {
  //   // const newArray = items.filter((item) => item.id !== data.id);
  //   // try {
  //   //   setIsLoading(true);
  //   //   const deleteItem = await fetch(`${NEXT_API_URL}/item/delete/${data.id}`, {
  //   //     method: "DELETE",
  //   //     credentials: "include",
  //   //   });
  //   //   if (!deleteItem.ok) {
  //   //     return setServerError(true);
  //   //   }
  //   //   setServerSuccess(true);
  //   //   setItems(newArray);
  //   // } catch (error) {
  //   //   setServerError(true);
  //   // } finally {
  //   //   setIsLoading(false);
  //   // }
  // };

  const addItem = async () => {
    // const itemSchema = z.object({
    //   itemName: z.string().min(1),
    //   amount: z.coerce.number().int().min(1).max(9999),
    // });
    // try {
    //   setIsLoading(true);
    //   itemSchema.parse(newItem);
    //   const data = await fetch(`${NEXT_API_URL}/item/create`, {
    //     method: "POST",
    //     credentials: "include",
    //     body: JSON.stringify(newItem),
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //   });
    //   if (!data.ok) {
    //     return setError(true);
    //   }
    //   const newArray = [...items];
    //   const itemCreatedData = await data.json();
    //   newArray.unshift({ ...newItem, id: itemCreatedData.itemData.id });
    //   setItems(newArray);
    //   setServerSuccess(true);
    //   setShowAddItemBox(false);
    // } catch (error: any) {
    //   if (error instanceof ZodError) {
    //     return setInvalidValueError(true);
    //   }
    // } finally {
    //   setIsLoading(false);
    // }
  };

  const loadItems = async () => {
    try {
      setIsLoading(true);
      const data = await fetch(`${NEXT_API_URL}/product?from=${nextItemSKU}`, {
        method: "GET",
        credentials: "include",
      });
      if (!data.ok) {
        setError(true);
      }
      const itemData: API_DATA = await data.json();
      console.log(itemData);
      if (itemData.data.hasNext) {
        setHasNext(true);
        setNextItemSKU(itemData.data.next!);
      } else {
        setHasNext(false);
      }
      const newData = [...products, ...itemData.data.productsData!];
      setProducts(newData);
    } catch (error) {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // const getUserData = async () => {
    //   try {
    //     setIsLoading(true);
    //     const request = await fetch(`${NEXT_API_URL}/user`, {
    //       method: "GET",
    //       credentials: "include",
    //     });
    //     if (request.status === 401) {
    //       router.push("/refresh_auth?redirect=/profile");
    //       return;
    //     }
    //     if (!request.ok) {
    //       router.push("/login");
    //     }
    //     const userData = await request.json();
    //     console.log(userData);
    //     // setProducts(userData.data);
    //   } catch (error) {
    //     router.push("/login");
    //   } finally {
    //     setIsLoading(false);
    //   }
    // };
    // getUserData();

    const firstLoad = async () => {
      try {
        setIsLoading(true);

        const data = await fetch(`${NEXT_API_URL}/product`, {
          method: "GET",
          credentials: "include",
        });

        if (!data.ok) {
          setError(true);
          return;
        }

        const itemData: API_DATA = await data.json();
 
        if (itemData.data.hasNext) {
          setHasNext(true);
          setNextItemSKU(itemData.data.next!);
        } else {
          setHasNext(false);
        }

        setProducts(itemData.data.productsData ?? []);

        hasLoaded.current = true;
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    firstLoad();
  }, []);

  if (isLoading && !hasLoaded.current) {
    return <Loading />;
  }

  return (
    <section className="h-vdh bg-white bg-linear-to-t from-gray-100 via-gray-200 to-slate-200 min-h-200 w-full px-16 py-5 flex flex-col gap-y-2.5 relative">
      {showAddItemBox && <AddProductForm showProductForm={setShowAddItemBox} />}

      <div className="w-full flex justify-between">
        <h1 className="text-blue-950 font-bold text-2xl">Lista de produtos:</h1>
        <button
          className="bg-green-600 w-10 sm:w-48 h-10 rounded-xl text-xl font-bold cursor-pointer hover:bg-green-700 transition-[background-color] duration-500 flex items-center justify-center gap-x-2.5"
          onClick={() => setShowAddItemBox((prev) => !prev)}
        >
          +<p className="hidden sm:block">Adicionar</p>
        </button>
      </div>
      <ul className="w-full space-y-2.5">
        {products.length > 0 &&
          products.map((product) => (
            <ListItem
              key={product.sku}
              name={product.name}
              sku={product.sku}
              stock={product.stock}
            />
          ))}

        {hasNext && !isLoading && (
          <button
            className="w-2xs h-10 rounded-lg bg-blue-500 border border-blue-400 font-bold text-white cursor-pointer transition[background-color] duration-500 hover:bg-blue-600"
            onClick={loadItems}
          >
            Ver mais
          </button>
        )}

        {isLoading && !serverError && !hasLoaded && (
          <div className="w-2xs h-10 rounded-lg bg-blue-500 border border-blue-400 font-bold text-white flex items-center justify-center">
            <Loading />
          </div>
        )}
      </ul>
    </section>
  );
};

export default ProductList;
