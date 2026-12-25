"use client";

import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { showWarningToast } from "@/lib/toast";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addItem,
  getConflictingCartItem,
  removeItem,
  singleServiceCartMessage,
  updateQty,
} from "@/store/slices/cartSlice";
import type { Service } from "@/store/slices/serviceSlice";

/** Add-to-cart button that turns into a quantity stepper once the service is in the cart. */
export default function CartControl({ service }: { readonly service: Service }) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((s) => s.cart.items);
  const quantity = items[service._id]?.quantity ?? 0;

  const handleAdd = () => {
    const conflict = getConflictingCartItem(items, service._id);
    if (conflict) {
      showWarningToast(singleServiceCartMessage(conflict.name));
      return;
    }
    dispatch(
      addItem({
        id: service._id,
        name: service.name,
        price: service.price,
        businessVolume: service.businessVolume,
        bvPercentage: service.bvPercentage,
        quantity: 1,
        paymentType: service.paymentType,
        fixedUpiId: service.fixedUpiId,
      })
    );
  };

  const handleDecrease = () => {
    if (quantity <= 1) dispatch(removeItem({ id: service._id }));
    else dispatch(updateQty({ id: service._id, quantity: quantity - 1 }));
  };

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={handleAdd}
        className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
      >
        <ShoppingCart className="h-4 w-4" aria-hidden="true" />
        Add to Cart
      </button>
    );
  }

  const stepClass =
    "flex h-full w-11 cursor-pointer items-center justify-center text-sky-700 transition hover:bg-sky-100";

  return (
    <div className="flex h-11 w-full items-center justify-between overflow-hidden rounded-xl border border-sky-200 bg-sky-50">
      <button
        type="button"
        onClick={handleDecrease}
        className={stepClass}
        aria-label={quantity === 1 ? "Remove from cart" : "Decrease quantity"}
      >
        {quantity === 1 ? <Trash2 className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
      </button>
      <span className="text-sm font-bold text-[#071c4d]" aria-live="polite">{quantity} in cart</span>
      <button
        type="button"
        onClick={() => dispatch(updateQty({ id: service._id, quantity: quantity + 1 }))}
        className={stepClass}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
