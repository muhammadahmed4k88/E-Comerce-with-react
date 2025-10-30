
import { ShoppingBag } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <ShoppingBag size={28} className="text-yellow-300" />
      <h1 className="text-2xl font-bold text-white">
        Shop<span className="text-yellow-300">Ease</span>
      </h1>
    </div>
  );
}
