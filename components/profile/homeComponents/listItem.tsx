"use client";
import { FaEdit } from "react-icons/fa";

import { useState } from "react";
import { useRouter } from "next/navigation";

type ListItemProps = {
  sku: string;
  name: string;
  stock: number;
};

const ListItem = (props: ListItemProps) => {
  const [name, setName] = useState<string>(props.name);
  const router = useRouter();
  return (
    <li className="w-full sm:w-3/5 max-w-3xl flex justify-between border border-blue-500 rounded-xl min-h-15 items-center bg-white flex-col gap-y-2.5 lg:flex-row lg:items-center px-5 py-2.5 lg:py-0 relative overflow-hidden text-blue-950">
      <div className="lg:border-r lg:border-b-0 border-b w-full lg:w-auto border-blue-500 pr-5 py-1 lg:py-0">
        <p>{props.sku}</p>
      </div>
      <div className="grow lg:px-2.5 w-full lg:w-auto">
        <p>{props.name}</p>
      </div>
      <div className="flex items-center gap-x-2.5 lg:static absolute right-5 top-4">
        <div
          className={`rounded-4xl w-2.5 h-2.5 ${props.stock > 0 ? "bg-green-600" : "bg-red-600"}`}
        ></div>
        <button
          className="text-2xl text-blue-500 cursor-pointer"
          onClick={() => router.push(`/productData/${props.sku}`)}
        >
          <FaEdit />
        </button>
      </div>
    </li>
  );
};

export default ListItem;
