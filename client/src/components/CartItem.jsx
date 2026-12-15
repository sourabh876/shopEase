function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 shadow-sm hover:shadow-md transition">
      {/* Product Image */}
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-slate-100 shrink-0"
      />

      {/* Details */}
      <div className="flex-1 min-w-0">
        <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
          {item.category}
        </span>

        <h3 className="text-base font-bold text-slate-900 truncate mt-0.5">
          {item.name}
        </h3>

        <p className="font-semibold text-slate-800 text-sm mt-1">
          ₹{Number(item.price).toLocaleString('en-IN')} <span className="text-xs text-slate-400 font-normal">each</span>
        </p>

        {/* Quantity and Actions */}
        <div className="flex items-center gap-4 mt-3">
          {/* Quantity selector */}
          <div className="flex items-center border border-slate-300 rounded-lg bg-slate-50 overflow-hidden">
            <button
              onClick={() => onUpdateQuantity(item.id, -1)}
              className="w-7 h-7 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-200 transition"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-8 text-center text-xs font-bold text-slate-900">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.id, 1)}
              className="w-7 h-7 flex items-center justify-center font-bold text-slate-700 hover:bg-slate-200 transition"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={() => onRemove(item.id)}
            className="text-xs font-semibold text-slate-400 hover:text-red-600 transition flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Remove
          </button>
        </div>
      </div>

      {/* Subtotal */}
      <div className="sm:text-right w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 flex sm:flex-col justify-between items-center sm:items-end">
        <span className="text-xs text-slate-400 sm:block">Item Total</span>
        <span className="text-lg font-black text-slate-900">
          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  )
}

export default CartItem