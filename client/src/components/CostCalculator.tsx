import { useDays } from "@/hooks/use-itinerary";
import { Calculator, DollarSign, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function CostCalculator() {
  const { data: days } = useDays();
  const [isOpen, setIsOpen] = useState(false);

  // Calculate total cost of selected options
  const totalCost = days?.reduce((total, day) => {
    return total + day.slots.reduce((dayTotal, slot) => {
      return dayTotal + slot.options.reduce((slotTotal, option) => {
        return option.isSelected ? slotTotal + (option.cost || 0) : slotTotal;
      }, 0);
    }, 0);
  }, 0) || 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <>
      <motion.button
        className="fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-lg shadow-pink-300 hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 font-bold"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Calculator className="w-6 h-6" />
        <span className="hidden md:inline">Chi phí</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-80 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-2xl border-2 border-pink-100"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-display text-2xl text-primary">Tổng chi phí</h3>
              <div className="bg-pink-100 p-2 rounded-full text-pink-500">
                <Heart className="w-5 h-5 fill-current" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-gray-500 font-medium">Đã chọn:</span>
                <span className="text-3xl font-bold text-gray-800 tracking-tight">
                  {formatCurrency(totalCost)}
                </span>
              </div>
              
              <div className="h-px bg-pink-100 w-full" />
              
              <p className="text-sm text-gray-400 italic text-center">
                "Tiền ko quan trọng, quan trọng là phải có tiền để dẫn bé iu của anh đi chơi!" ❤️
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
