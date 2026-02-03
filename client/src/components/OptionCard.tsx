import { type Option } from "@shared/schema";
import { useDeleteOption, useToggleOptionSelection } from "@/hooks/use-itinerary";
import { MapPin, DollarSign, Trash2, Heart, ExternalLink, Pencil } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { EditOptionDialog } from "./AddDialogs";

interface OptionCardProps {
  option: Option;
}

export function OptionCard({ option }: OptionCardProps) {
  const toggleSelection = useToggleOptionSelection();
  const deleteOption = useDeleteOption();

  const formatCurrency = (amount: number | null) => {
    if (!amount) return "Miễn phí";
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -2 }}
      className={cn(
        "group relative flex flex-col md:flex-row gap-4 p-4 rounded-2xl border transition-all duration-300",
        option.isSelected 
          ? "bg-pink-50/80 border-pink-300 shadow-md shadow-pink-100" 
          : "bg-white border-gray-100 hover:border-pink-200 hover:shadow-lg hover:shadow-pink-50"
      )}
    >
      {/* Image Section */}
      <div className="relative w-full md:w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
        {option.imageUrl ? (
          <img 
            src={option.imageUrl} 
            alt={option.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-pink-200">
            <Heart className="w-10 h-10" />
          </div>
        )}
        
        {/* Selection Indicator */}
        <button
          onClick={() => toggleSelection.mutate(option.id)}
          className={cn(
            "absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm transition-all duration-300",
            option.isSelected 
              ? "bg-pink-500 text-white shadow-lg scale-110" 
              : "bg-white/50 text-gray-400 hover:bg-white hover:text-pink-400"
          )}
        >
          <Heart className={cn("w-4 h-4", option.isSelected && "fill-current")} />
        </button>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <h4 className={cn("font-bold text-lg", option.isSelected ? "text-pink-600" : "text-gray-800")}>
              {option.title}
            </h4>
            <div className="flex gap-1">
              <EditOptionDialog 
                option={option} 
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-300 hover:text-blue-500 hover:bg-blue-50 -mt-1 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                }
              />
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-300 hover:text-red-500 hover:bg-red-50 -mt-1 -mr-1 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => deleteOption.mutate(option.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          {option.description && (
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{option.description}</p>
          )}
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-dashed border-gray-100">
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center text-gray-600 font-medium">
              <DollarSign className="w-3 h-3 mr-1 text-green-500" />
              {formatCurrency(option.cost)}
            </span>
            
            {option.locationUrl && (
              <a 
                href={option.locationUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center text-blue-500 hover:text-blue-600 hover:underline"
              >
                <MapPin className="w-3 h-3 mr-1" />
                Bản đồ
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
