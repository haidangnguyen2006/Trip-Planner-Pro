import { type DayWithSlots, type Slot, type Option } from "@shared/schema";
import { AddSlotDialog, AddOptionDialog } from "./AddDialogs";
import { OptionCard } from "./OptionCard";
import { useDeleteSlot } from "@/hooks/use-itinerary";
import { Clock, Trash2, CalendarDays } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

function SlotItem({ slot }: { slot: Slot & { options: Option[] } }) {
  const deleteSlot = useDeleteSlot();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative pl-8 pb-8 border-l-2 border-pink-100 last:border-0 last:pb-0"
    >
      {/* Time Bubble */}
      <div className="absolute -left-[9px] top-0 w-[18px] h-[18px] rounded-full bg-pink-200 border-4 border-white shadow-sm" />
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4 group">
        <div className="flex items-center gap-3">
          <div className="bg-pink-50 text-pink-600 px-3 py-1 rounded-full text-sm font-bold flex items-center shadow-sm">
            <Clock className="w-3 h-3 mr-1.5" />
            {slot.time}
          </div>
          <h3 className="font-bold text-gray-700 text-lg">{slot.title}</h3>
        </div>
        
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <AddOptionDialog slotId={slot.id} />
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-gray-300 hover:text-red-500 hover:bg-red-50 h-8 w-8"
            onClick={() => deleteSlot.mutate(slot.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {slot.options.length === 0 ? (
          <div className="col-span-full py-6 text-center border-2 border-dashed border-gray-100 rounded-xl text-gray-400 text-sm">
            Chưa có lựa chọn nào. Thêm ngay nhé! ✨
          </div>
        ) : (
          slot.options.map((option) => (
            <OptionCard key={option.id} option={option} />
          ))
        )}
      </div>
    </motion.div>
  );
}

export function DayView({ day }: { day: DayWithSlots }) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-xl shadow-pink-100/50 border border-white min-h-[60vh]">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white shadow-lg shadow-pink-200">
          <CalendarDays className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-display text-3xl text-gray-800">{day.name}</h2>
          <p className="text-gray-500 text-sm font-medium">Lên kế hoạch chi tiết</p>
        </div>
      </div>

      <div className="space-y-2">
        {day.slots
          .sort((a, b) => a.order - b.order)
          .map((slot) => (
            <SlotItem key={slot.id} slot={slot} />
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-pink-100">
        <AddSlotDialog dayId={day.id} />
      </div>
    </div>
  );
}
