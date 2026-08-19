"use client";
import { ProductType } from "@/types/productType";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";

const ProductDetailsPage = () => {
  const [product, setProduct] = useState<ProductType>({
    sku: "MASSA-0001",
    name: "Macarrão espaguete",
    description: "Macarrão tipo espaguete, massa seca para uso alimentício.",
    barcode: "7891234567890",
    image:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAMCAggNCgoKCgoKCgoKCggICAgKCAgICAgICAgICAgICAgICAgICAgICAgICAoICAgICgkKCAcNDQoIDQcICQgBAwQEBgUGCgYGCg0NCg0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDf/AABEIALAAsAMBEQACEQEDEQH/xAAdAAABBQEBAQEAAAAAAAAAAAAFAwQGBwgCAAEJ/8QASRAAAQMCAwQFBgsGAwkBAAAAAQACAwQRBQYhBxIxQSJRYXGxCBNzgbLRFCMkMkJScpGSwdIzQ2KTofAVRPEYNFNUgoOEouEX/8QAGwEAAwEBAQEBAAAAAAAAAAAAAAECAwQFBgf/xAAnEQEBAAIBBAICAQUBAAAAAAAAAQIRAwQSITEFQRNRBhQiYYGhMv/aAAwDAQACEQMRAD8Ao/IlLH8EprsZ+wi1LW/UHYtJpeIv8Gj+o38DfctGvbP06bRx/UZ+BvuQO2HUVBH9Rn4G+5A7YVFBF9Rn4G+5B9sLR4dF9Rn4G+5KwdsEMNwhhNhGw/8Abb+lH0O2LcyFsW845plhYyPiXOiaDblbQXWNykV4W5R7MsGhN2wskOvz42Eaa8LHip74PAiypoW/MoaYcdfNR/mxZ93ktQnPizD/AJaAdghi/JidyLthGGYX0pYv5Ef6VGz7I7qYXn/LRt/8eL9KNj8cM6nBgeNPH/Ii/JqwzyLshhNgLf8Al4v5Mf6Vl3H2kG0FP/wYv5Uf6U+6jtfRhtMf3MX8qP8ASjdHa5rNleEygB1OxpP0mgNdc92mnUnjbKOyIpjXkmxO1pJmB2nxc0bCLdQc1t79912TJNxVdnnY/iVKN6SlDmD95HGx7O8kN09dlUyT2oLS5mcDbcYOzzTL6f8AStZodp/Lm9wa47sfA/u2dR/hVdsTqIHkh/yWm9BF7ASx9KmGkiHBW1dMKCLNqFQEKalugtxY+zvYpVVDgbbsX0pXaNA7NOKVsnst/pdWD5Lo6UhrWNkkA1ldrrqOj6ly5cq5BefMTutZ72AapxDVI+2eyRrll3UUYy/icYPxgJb2K8bspEyo88U7dWxg2+sfyVNTbFNphcR8XGAOGiAAV2cXE8h3LPLFJm/MTjz8Fl2p2GGZqVxN8LxyS0HTCUwK0uLubwPrV72EmwrOjj0X2Lba31v3gomViQTM2wrCKy7reZl1HnI7NOvHQaH1haTPQUVtu8mGohj87A7z8bWkSBrWtewAHWwtvaWN9ea6sMt1nWaskv8AktN6CL2AtMfSsbuDHwsdatXh988gCOBYW+R4Yxpc4kANAuSToAPWrnpnv6bQ2TeS/BFG2ev+eQ17Yb2Dedn9Z5WWdzkE8pPnHO3R8zEBHG06BthpwtouDPk3VyK8mq1llVm8tYn3VJB8pWm/C/pxvlZkI0sumqcug+yVgTmSoYSYktDIPxJKzZaKR4kmix9NcsrBC1LXqJIZ9HVJ6gLtnRoHNPKi+AUNe5uoJCndoLVuMPewhxJBa64PA9Eq8bfpOn515HqPklNr+5j9kL0pNRzTdmxhkl+a0lVN/tJMp5XnmkZFEwyPe4Na1ouSTwRaN6b12T7CqXDKfz9RZ1U9rSSd28brE+ajBJ6Q5nvXNnn40Wr4CszZ/kk+cdBcNF+A6tFx5Zt4htTil+axpmMlUmHjVq4cIDFdVRljjAukDKvx08ijQgTLjx60aPbzcU7UfYcuxNbKLR4ggFTiHassvbH7O6LEFBicVcnDPYatGxs+gq1Vu5oU5JWZO7dE/Zd7JWmHsPznyVJ8mg9EzwXpRz4+kjwikc97WNBJcQ1oHEk8AE0P0T8nbYvTYdTNrqrp1LgdxlxZnG1gdd7ldYZcn6OS0z2h5/fM4ueehe8beFtOf9etcmWW3TJ4VjWYxcrGmaGt7UArHLfW6YIVuJ8lcUEy4knA83Ex/ZV6itOp6gWulYQbLUBSTg1ic9mSdXrRRaDE0A/ZVLHK+WJ5S1KMTgtSzqtyDQjEswf0UtkAWhqQgHjvmn7LvArbGeA/OLJQ+TU/omeC7458fTc3kkbFomRf4lVEAD9kwlvZ0yDqLdvYsc8tXR447S7aPtgM8hDX3Y3RtrWNidfdouXuayK8zDjbi0arGqkRCWud1pUB9XjThzTgPsPzOmClaSTcKlAVdXOaqx0cMYczm+pV7UIQ5rB0umD5lXfmErC0+ulS0HBCoysEaCogx6wsrI8p5URUE6eqVGLRVSiJPoJSkZ/TSJkPwnon7LvAp7oYM2EZeEracO0Y2KIvdwA0HM6X9a9OenNi0XnDbG8sFNASyCNrYwPpOtxLiOs39VupZWbrbFFcLxnXissppext2JXGpuuPL2cuwyeYoFDayIlMjC5CKD2HHCOaYercT3mkafmgRDK8EFV9qA5MSIP/ANW0qhCizWRbUn1piJfhOcAeI+/VENJabF2G3DXVIxBkgQzrlsyEnMUyz7dHJ4PoZEjF6adQkUgnQD6mnQBB9Y4NNj9F3P8AhKDjF2znGNygpmM4ughfI7mSWDTuHJenLrw5MRinmJUOmTSS4Y0rPJWhi5XHlj5GtPsIKJ4MR+B6I34AdXYcbKNgG+BHtVbBzFhp7UdwMsRwoEH1q8YaCYph9rrSeDiOyykFUZ1T44RbVASfCM3gEX8EBO8MzI13AoAvHUoR2nkcyVVo8hnKz0QnTViO0tCtNWpaLQrSVSghPdu13c72SqhxjDZxhxdS03oYrfhC68q58NLTw3I5tc+CMctOrGLBwPZ3vWFtfFLKr8aSSv2OSbugWVsShWJ5LlZxFur/AFWWSTnC6HrXPlfojqrwtpCU3DM6HK1+Sru2YizKX96qbkHsY2dEN3rHXXgnOXTSY1U2ZsrkHgt8c9/abKrzMWWXDpajsstplCQ951VGcU8yAkmD44fBAWVgWNAgX7EAe87qgHtPKgCNM9AFKVynL0mi1FKufRJDTydE/Zd7JVhmvyfcuukpaQjQCGC9+egXRXJjPtdmZMTjY8x2GmnJJvMrvSR5OxC5Fioyilp4dnuCMASEP62m1rd/FLt2ezfMWLUUo6O71httR2BX+MlfVWWWkktGixz49ArTZFceRXNFJXguz5oHSFvvQ0xkGKfKMAPBc2eWmu4snBMgwSR2IuLdlx/ReRycll8Jzz16UntX2Ilr3Oawlt9CBy67KeLrMpdVWGsvbM+1HL7mtI6geXWvouDlmU2LgzziDLHuXfLGJhNPZMFaTECEBN8uYyRb1ICyMPrwQDdAFYahAF6KdZW2Mt0YppFNtoE6aVTs9pLTnoH7J8CqNS3ktYew0dNcje8xAbHW1mjUetbuXH09thr9ypcAdDd3HrsfzW3HjGmq075KmF0kmHBzgHyulkEpdbebY2aBroA3npxK07ItSe0xxbUShp0D3NFjyBsl26VpBmY9KDo4/eUiSbKm0+VjgCbi+t7n7lFkoaIy3tLY+McCRpfmubLGSHs4mzWHEC5FyAubIrVxZOyDG9ge4XvwXNcN+EdybYZgLWXDdBwso/ots7mdzYcHAgi68vrukuGG4rjzu1IbX9hUE7TutDHHS4HM8x7l+Y8vzPL0fNrd1K9bjsyjAW2Xycqune47m836w5911938Z/JuHqfFvlX4t+lI1WX3g6iy+24eox5P/NY549pmKE3XUwp9RVhBQSd5bzGOBKAndBUXVWENUcnBY5RNnkapplmkVp5FOgktNWN3NTrunTXqKuGojyfsT3KWktzghB7g0LtscuKc7WcoedZ58cWAg9t+HbyV4x24478q/wAjYxVxEiKR8bXfOAcRe3cVqMsfCeYu4loceJ4ntUJgPHg7ncAe+xWWWX0ehrLWw+vmePNRk34E3A7ybcFhlkV8NQ7IfJkma29Ud3+FrrnhzUy2xnuLH/2cYA4ObI4WN7GxXNljds7Vq4DhXm2NZx3Ra9rKsOPyilns1K9CTwl5rxrdcnVYy4WWCewWvbc9i/Gflfi5yclsx+3dhyaiLZnypFKN17A4cgQvz/quDl6PkuWEsehx8k9VkbbT5LxJfJBHutBvYN1JOptbjxX2PwP8o/FOzm/6rmw7vTIOZ8nSRuc1zSC021Frr9j6TrsOowlxrk7PHlCTfVerKy1dndHVWN1QWFlnMHAEoCe4ZiQKRJFSyrKooxTfkpITHzXdzvAoCpNiWFfIaJ3XTQu/9AV6GnIuChlBZuOGhFiEpdPR48voLrcpxt6QGn5rSXas7DGtaCALKM2Cz9jmWA5zbtuAR9xN1x55aU2ngVLAxrWtDW2FhYAerRY97nzt9D8bAunGysKV3VrcQ+WT7ZARnhvwT7oDGVc+d34MiILrzeTo8MvJ706/wznzXzPX/CY827I2x5NB9Xhdwb8PV7l+Xdf/AB3PDeWP1+nfhzM37b/JtilY+RjSX6nQgW/pqsPjflup6Ozjz9R34ZY5sDZ+2VSQOcC1wtfj/f8AVfsvxfyt6mTftlnxq7qYbcrL6nDLucWWOjmkxIiy0QleCZndcXQSyMv5jaRqVl7SmmHVwKrsg7Rcz9F3c7wKO2FpUeyHPMbKGjZumwpoG3Nr/swCSu6efblki1MLzTA61jZZ11y6L41mpgFhYolp27RluOXNk8vRLy2OYxZwt2XXDyY0ttL4bRPc5pBNuK5ZjYyy8rFpybC/FdXHkwL766O/6DxcnctTyCEkq83n5+3HexIbS1a+c6j5nDis7q1nHaWhqgvW6X5Ph5daqbhYcXC9zG45eIzJyQBcnP02OUs0qXQZX4fcEW4r84+Z+Dtx7sMXXxcvbWddt+xJsrHPa3XmOuy+b6Hlz6TLV8PawyxzfnxtS2dSRPtunieWnL7l+p/H9dOWObqcZPSuH0rhxC+hl24dlqZxCoJJhWJkHilIFhZezKNNUzWJh+IBzCb/AET4FAZoyJWn4LTDqhh9kLq24cU4o8XFuKrUbY3Yh/it01i2E1PNZ0Lg2eZmay1zbtWGcC/MF29sbYb4sB/dlh2MrEvwnygoj85ze/3rK7RYk9DtqpCdXtHrWct2Jic//slDr8a0Wv8ASHJRzZXXhcwJt2r0ThcTM1/iX518p1fNjLjhLt248BjXbRqe3RlYezesvx/5TquvvjVduHDotg+eY3cHD77j7153R/OdZ09kz2rLp5ZtJcOzEwm1wV+q/C/zPGZ9vL4edydPfodgrAV+s9H8xwdRP7bHDlhcXb3L2+3Dkx/e0Gddh4I1AK+O+U+Gx5J3Yzy3w5bjWZ9vOwlsjXyMbqbuIA6uNl8x0/5Oly8vTxzmUYK2g5FdE43FtdNF9103VY5yeWWeOlc7mq9eefTA4hRLoClPVkK5T2meCZoIBHYdfUVQqn8pzn4PB6KP2Quj7c0njaTQYlwXVrbXH2OUVaVm0kSLD6lZaTZpJsMx0jRTUnpzOQUtIscy54eP9U7xxJNu0uQczc8TdZXj20DMR2kSHQuP32Wd4ZfCpdI5XbRpBezz+Jcl+L4crux1TmsRet2yVDb2kf8AjK4+X4Hpc7u4r/qbCmCeU/XRuG693eXE/ffkvE6v+IdJzT1J/pc6yrjyb5bdS39oQ4E8erusF8R1P8Lxxy3xtpzStK7PvLXpZLCTTtBGummhseK8jD4zrfj8u7C2z/bmyky+mjsp7S6aZrXMkabgG28L93FfadB87y8cmPJHHnw6SuKrBX2PTfLcfPNXTmvHY5rKVpBFuNx6is+v6Xj5MN4jDO4st+Ud5PUb4zLGD0bkgDhp4L5PHLLizkehjl3R+fOZsnOje4HkT6l950vN3YxOU1QU0hXdWfh01iiAQgdYHuPgi5WFbpBsqn5PB6KL2QvQcuN8C8Euq68fTbC+fI7Q1aysdFv6GqOpKzsZW7Haeqso0z35IVOI9qJFB1RiK02jtNJsRFlS4D1VclcdmieOYoqk+xEPra8lFFNmvWd9A/gqiubsnpWOWhzCMZka4briFF6fDP3PDXHkXFkvazWRW3JXAacx7l4vP8NwZ+Y2l20ls88saoj3WyXI7Te68S/DXjvdgjKNVbOvKGpKizS5rHnrcLH3LomeeH9tc2WMg9tBzzCyNzbtdvBwIuDoWm2nfZc/Jx99l0jG6YE2iYDHJK5wtqbnquva4OK4xv3RB6rJDeQXoXei8B1Zkq3Bqz3QEVeX3AHTkfBVtFVRlX/d4PRR+yF6/wCnPhfAixuq6N6bQQpZAlbtWxKlxPVLSRE4umX2b1GIpKDKivSATPiCWgZ/DyqIAx2VBovLIU4VfYnFKxJ3AFjlFpBhUKWE8jaY4U3gssp5dG9RJ8PdayeU3GG0twLMD2ODmkgjgVx3hl+oi79p1BtKqXaOeT3qfwY/pG9G4xAm9+a0mMl0ueRCkbotNeFHjKcLDKaaY36O5svscx3XunwKjSfbF+Vp/iIPRR+yF6rkxgkZ1pHS8KxWHcdaVvQeCsWNmg4lrVID56soBjLKgEGv4lADa3VOeQDT0+qrWk16KFBCVHTLOqiU4Xh6UNJKCn1U00ipoVllr6IXoo1gB2ieVHenUG6RaDEboTop3FCtOAVll7Gh6KHok/wu8Co90aYRytF8ng9HH7IXpOfH0IBi1a47cSsVLejaq7qDlGV2HtxSDKWMrTsBlMEdgcRtU2aBKSFGPsGNTS6q8k1zHSqSG6HDuajKaWlWGUmigD9HSKbloDNNTFc+wL0lKoAzRUqnthDFHCqKehmliXOoVo4U/pUSWGIbh+y7wKRsIZTh+Tweii9kL0XPjJoXmox1Lqx/y0+zf4IjKXZkTTKdUOvNlGqCkUZRqgnLCnukF1EaJlQb7iVuxHgUjIyQrXHz7D5HCpy/wWkhweBRb+zTCho1hcv0BmlplGwK01MVOgKU0CnKeDg1RwLHK0r7GKWnR2ELw06zsoE6aJT5PY6xnxZ+y7wKY2xpkTAJDSUrgBYwQniL23AvVmNc0orLgp6l09raOBgx5haaWbz4P2JA1fhqA5NB1JX0DSahKwAfNQIBnJShAJCEIDh9J1KpdB9ioHKQkmAUBvw5e5ZZy30E7osN7Fz4gTp6VXoCdPS9idAlT06xtLehekgCytPu2LwMTuWiEWOU27hnsEqgQaY/oH7LvAo7aK//2Q==",
    purchasePrice: 37.99,
    salePrice: 37.99,
    stock: 30,
    minimumStock: 5,
    unit: "UN",
    supplierName: "Macarrões LTDA",
    categoryId: 1,
    // status: "Disponível",
  });

  return (
    <div className="min-h-110 h-full w-full text-blue-950 lg:px-16 py-5">
      <Link
        href={"/productList"}
        className="hover:underline ml-4 lg:m-0"
      >
        {"<- Voltar"}
      </Link>{" "}
      <h1 className="text-2xl font-bold mt-2.5 ml-4 lg:m-0">
        Produto: {product.name} - {product.sku}
      </h1>
      <div className="bg-white lg:border-2 border-blue-500 w-full max-w-5xl min-h-fit mt-4 rounded-2xl text-blue-900 p-4 sm:p-5 lg:p-6 box-border flex flex-col gap-4 font-bold">
        {/* CAMPOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base">
          {/* NOME */}
          <div className="flex flex-col gap-1">
            <p>Nome:</p>
            <div className="w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.name}</p>
              <FaEdit />
            </div>
          </div>

          {/* SKU */}
          <div className="flex flex-col gap-1">
            <p>SKU:</p>

            <div className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.sku}</p>
            </div>
          </div>

          {/* CÓDIGO DE BARRAS */}
          <div className="flex flex-col gap-1">
            <p>Código de barras:</p>

            <div className="w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.barcode}</p>
              <FaEdit />
            </div>
          </div>

          {/* UNIDADE */}
          <div className="flex flex-col gap-1">
            <p>Unidade de medida:</p>

            <div className="w-full border border-blue-500 rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.unit}</p>
              <FaEdit />
            </div>
          </div>

          {/* IMAGEM */}
          <div className="md:col-span-1 border border-blue-500 rounded-md p-3 relative">
            <p className="mb-2.5 border-b border-blue-500 pb-1.5">Imagem:</p>
            <Image
              width={100}
              height={100}
              src={product.image}
              alt="Imagem de produto"
            />
            <FaEdit className="absolute top-5 right-2" />
          </div>

          {/* DESCRIÇÃO */}
          <div className="w-full border border-blue-500 rounded-md line-clamp-4 resize-y outline-none focus:ring-2 focus:ring-blue-300 overflow-hidden p-3 relative">
            <p className="mb-2.5 border-b border-blue-500 pb-1.5">Descrição:</p>

            <div className="flex items-center justify-between ">
              {product.description}
              <FaEdit className="absolute top-4 right-2" />
            </div>
          </div>

          {/* QUANTIDADE */}
          <div className="flex flex-col gap-1">
            <p>Quantidade:</p>

            <div className="w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.stock}</p>
              <FaEdit />
            </div>
          </div>

          {/* PREÇO DE VENDA */}
          <div className="flex flex-col gap-1">
            <p>Preço de venda:</p>

            <div className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.salePrice}</p>
              <FaEdit />
            </div>
          </div>

          {/* PREÇO DE COMPRA */}
          <div className="flex flex-col gap-1">
            <p>Preço de compra:</p>

            <div className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.purchasePrice}</p>
              <FaEdit />
            </div>
          </div>

          {/* CATEGORIA */}
          <div className="flex flex-col gap-1">
            <p>Categoria:</p>
            <div className=" w-full border border-blue-500 rounded-md p-2 bg-white outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.categoryId}</p>
              <FaEdit />
              {/* Fazer algo no back-end para que seja retornado a categoria em texto de lá */}
            </div>
          </div>

          {/* FORNECEDOR */}
          <div className="md:col-span-1 flex flex-col gap-1">
            <p>Fornecedor:</p>

            <div className=" w-full border border-blue-500 rounded-md p-2 outline-none focus:ring-2 focus:ring-blue-300 flex items-center justify-between">
              <p>{product.supplierName}</p>
              <FaEdit />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
