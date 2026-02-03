import { useDays, useDeleteDay } from "@/hooks/use-itinerary";
import { HeartBackground } from "@/components/HeartBackground";
import { DayView } from "@/components/Itinerary";
import { AddDayDialog } from "@/components/AddDialogs";
import { CostCalculator } from "@/components/CostCalculator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Loader2, Calendar, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: days, isLoading } = useDays();
  const deleteDay = useDeleteDay();
  const [activeTab, setActiveTab] = useState<string>("day-0");

  // Sync active tab when days load
  useEffect(() => {
    if (days && days.length > 0 && !days.find(d => `day-${d.id}` === activeTab)) {
      setActiveTab(`day-${days[0].id}`);
    }
  }, [days, activeTab]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50">
        <Loader2 className="w-10 h-10 text-pink-500 animate-spin" />
      </div>
    );
  }

  const sortedDays = days?.sort((a, b) => a.order - b.order) || [];

  return (
    <div className="min-h-screen pb-24 relative">
      <HeartBackground />

      <header className="pt-12 pb-8 px-4 text-center relative z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600 mb-4 drop-shadow-sm p-4 leading-tight">
            Chuyến đi chơi Tết <br className="md:hidden" /> của Bill và Ngọng
          </h1>
          <div className="flex items-center justify-center gap-2 text-gray-500 font-medium bg-white/50 backdrop-blur-sm inline-flex px-4 py-2 rounded-full border border-pink-100 shadow-sm">
            <Heart className="w-4 h-4 text-red-500 fill-current heart-beat" />
            <span>3 Ngày 2 Đêm</span>
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <span>Kỉ niệm đáng nhớ</span>
          </div>
        </motion.div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 relative z-10">
        {sortedDays.length === 0 ? (
          <div className="text-center py-20 bg-white/50 backdrop-blur-md rounded-3xl border-2 border-dashed border-pink-200">
            <Calendar className="w-16 h-16 text-pink-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">Chưa có ngày nào được tạo</h3>
            <p className="text-gray-500 mb-6">Hãy bắt đầu kế hoạch cho chuyến đi tuyệt vời này!</p>
            <AddDayDialog />
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
              <TabsList className="bg-white/60 p-1.5 rounded-full border border-pink-100 shadow-sm overflow-x-auto max-w-full flex justify-start md:justify-center h-auto">
                {sortedDays.map((day) => (
                  <TabsTrigger
                    key={day.id}
                    value={`day-${day.id}`}
                    className="rounded-full px-6 py-2.5 data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500 data-[state=active]:text-white font-medium transition-all"
                  >
                    {day.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              <div className="flex gap-2">
                <AddDayDialog />
                {sortedDays.length > 0 && (
                   <Button 
                     variant="outline" 
                     className="border-red-100 text-red-400 hover:bg-red-50 hover:text-red-500"
                     onClick={() => {
                        const currentId = parseInt(activeTab.replace('day-', ''));
                        if (confirm('Bạn có chắc muốn xóa ngày này không?')) {
                          deleteDay.mutate(currentId);
                        }
                     }}
                   >
                     <Trash2 className="w-4 h-4" />
                   </Button>
                )}
              </div>
            </div>

            {sortedDays.map((day) => (
              <TabsContent key={day.id} value={`day-${day.id}`} className="mt-0 focus-visible:outline-none">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <DayView day={day} />
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </main>

      <CostCalculator />
      
      {/* Footer Decoration */}
      <footer className="mt-20 text-center pb-8 text-pink-300 font-display text-lg">
        Made with love for you ❤️
      </footer>
    </div>
  );
}
