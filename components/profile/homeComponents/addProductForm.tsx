"use client";

import React, { useRef, useState } from "react";

type AddProductFormProps = {
  showProductForm: Function;
};

type ItemType = {
  sku: string;
  name: string;
  description: string;
  barcode: string;
  image: string;
  purchasePrice: number;
  salePrice: number;
  stock: number;
  minimumStock: number;
  unit: string;
  supplierName: string;
  categoryId: number;
};

const AddProductForm = (props: AddProductFormProps) => {
  const [newItem, setNewItem] = useState<Omit<ItemType, "id">>({
    sku: "",
    name: "",
    description: "",
    barcode: "",
    image: "",
    purchasePrice: 0,
    salePrice: 0,
    stock: 0,
    minimumStock: 0,
    unit: "",
    supplierName: "",
    categoryId: 1,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const insertProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(newItem);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Selecione apenas arquivos de imagem.");

      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      if (typeof reader.result !== "string") {
        return;
      }

      setNewItem((prev) => ({
        ...prev,
        image: reader.result as string,
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setNewItem((prev) => ({
      ...prev,
      image: "",
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[1px] overflow-y-auto p-3 sm:p-5">
      <div className="min-h-full flex items-start justify-center">
        <form
          className="bg-white border-2 border-blue-500 w-full max-w-5xl min-h-fit mt-4 sm:mt-10 lg:mt-16 rounded-2xl text-blue-900 p-4 sm:p-5 lg:p-6 box-border flex flex-col gap-4 font-bold"
          onClick={(e) => e.stopPropagation()}
          onSubmit={insertProduct}
        >
          {/* CABEÇALHO */}
          <div className="flex justify-between items-center gap-3">
            <p className="font-bold text-xl sm:text-2xl">Adicionar produto</p>

            <button
              type="button"
              className="shrink-0 w-9 h-9 rounded-lg bg-blue-500 border border-blue-400 font-bold text-white cursor-pointer transition-[background-color] duration-500 hover:bg-blue-600"
              onClick={() => props.showProductForm(false)}
            >
              X
            </button>
          </div>

          {/* CAMPOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base">
            {/* NOME */}
            <div className="flex flex-col gap-1">
              <label htmlFor="name">Nome:</label>

              <input
                type="text"
                name="name"
                id="name"
                className="w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* SKU */}
            <div className="flex flex-col gap-1">
              <label htmlFor="sku">SKU:</label>

              <input
                type="text"
                name="sku"
                id="sku"
                className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* CÓDIGO DE BARRAS */}
            <div className="flex flex-col gap-1">
              <label htmlFor="barcode">Código de barras:</label>

              <input
                type="text"
                name="barcode"
                id="barcode"
                className="w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* UNIDADE */}
            <div className="flex flex-col gap-1">
              <label htmlFor="unit">Unidade de medida:</label>

              <select
                name="unit"
                id="unit"
                className=" w-full border border-blue-500 rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="">Selecione</option>
                <option value="UN">Unidade</option>
                <option value="KG">Quilograma</option>
                <option value="G">Grama</option>
                <option value="L">Litro</option>
                <option value="ML">Mililitro</option>
              </select>
            </div>

            {/* IMAGEM */}
            <div className="md:col-span-2 border border-blue-500 rounded-xl p-3">
              <p className="mb-2">Imagem:</p>

              <label
                htmlFor="image"
                className=" relative w-full h-48 sm:h-56 border-2 border-dashed border-blue-400 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden bg-blue-50 hover:bg-blue-100 transition-colors"
              >
                {newItem.image ? (
                  <>
                    <img
                      src={newItem.image}
                      alt="Imagem do produto"
                      className="w-full h-full object-contain"
                    />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        removeImage();
                      }}
                      className=" absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm px-2 sm:px-3 py-1.5 rounded-md cursor-pointer transition-colors"
                    >
                      Excluir imagem
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-blue-500 gap-2 text-center px-4">
                    <span className="text-4xl">+</span>

                    <span className="text-sm">
                      Clique para adicionar uma imagem
                    </span>

                    <span className="text-xs text-blue-400">
                      PNG, JPG, JPEG ou WEBP
                    </span>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  name="image"
                  id="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* DESCRIÇÃO */}
            <div className="md:col-span-2 flex flex-col gap-1">
              <label htmlFor="description">Descrição:</label>

              <textarea
                name="description"
                id="description"
                rows={4}
                className="w-full border border-blue-500 rounded-md p-2 line-clamp-4 resize-y outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* QUANTIDADE */}
            <div className="flex flex-col gap-1">
              <label htmlFor="stock">Quantidade inicial:</label>

              <input
                type="number"
                name="stock"
                id="stock"
                className="w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* PREÇO DE VENDA */}
            <div className="flex flex-col gap-1">
              <label htmlFor="salePrice">Preço de venda:</label>

              <input
                type="number"
                step="0.01"
                name="salePrice"
                id="salePrice"
                className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* PREÇO DE COMPRA */}
            <div className="flex flex-col gap-1">
              <label htmlFor="purchasePrice">Preço de compra:</label>

              <input
                type="number"
                step="0.01"
                name="purchasePrice"
                id="purchasePrice"
                className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* CATEGORIA */}
            <div className="flex flex-col gap-1">
              <label htmlFor="category">Categoria:</label>

              <select
                name="category"
                id="category"
                className=" w-full border border-blue-500 rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="">Selecione</option>
              </select>
            </div>

            {/* FORNECEDOR */}
            <div className="md:col-span-2 flex flex-col gap-1">
              <label htmlFor="supplierName">Fornecedor:</label>

              <input
                type="text"
                name="supplierName"
                id="supplierName"
                className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </div>

          {/* BOTÃO */}
          <button
            type="submit"
            className=" bg-green-500 w-full sm:w-40 h-10 rounded-lg border border-green-400 font-bold text-white cursor-pointer transition-[background-color] duration-500 hover:bg-green-600 flex items-center justify-center self-center"
          >
            + Adicionar +
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProductForm;
