import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDaySchema, insertSlotSchema, insertOptionSchema, type InsertDay, type InsertSlot, type InsertOption } from "@shared/schema";
import { useCreateDay, useCreateSlot, useCreateOption, useUpdateOption } from "@/hooks/use-itinerary";
import { Plus, Clock, MapPin, Image as ImageIcon, DollarSign, Pencil } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

// === ADD DAY ===
export function AddDayDialog() {
  const [open, setOpen] = useState(false);
  const createDay = useCreateDay();
  const form = useForm<InsertDay>({
    resolver: zodResolver(insertDaySchema),
    defaultValues: {
      name: "",
      order: 1
    }
  });

  const onSubmit = (data: InsertDay) => {
    createDay.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-pink-200 text-pink-500 hover:bg-pink-50 hover:text-pink-600">
          <Plus className="w-4 h-4 mr-2" /> Thêm ngày
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] border-pink-100">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-primary text-center">Thêm ngày mới</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Tên ngày (Ví dụ: Ngày 1)</Label>
            <Input {...form.register("name")} placeholder="Ngày X..." className="border-pink-200 focus:ring-pink-300" />
          </div>
          <div className="space-y-2">
            <Label>Thứ tự</Label>
            <Input type="number" {...form.register("order", { valueAsNumber: true })} className="border-pink-200 focus:ring-pink-300" />
          </div>
          <Button type="submit" className="w-full bg-primary hover:bg-pink-500 text-white" disabled={createDay.isPending}>
            {createDay.isPending ? "Đang tạo..." : "Tạo ngày"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// === ADD SLOT ===
export function AddSlotDialog({ dayId }: { dayId: number }) {
  const [open, setOpen] = useState(false);
  const createSlot = useCreateSlot();
  const form = useForm<InsertSlot>({
    resolver: zodResolver(insertSlotSchema),
    defaultValues: {
      dayId,
      time: "",
      title: "",
      order: 1
    }
  });

  const onSubmit = (data: InsertSlot) => {
    createSlot.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset({ dayId, time: "", title: "", order: 1 });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="ghost" className="text-pink-400 hover:text-pink-600 hover:bg-pink-50 w-full border border-dashed border-pink-200 mt-4">
          <Plus className="w-4 h-4 mr-2" /> Thêm khung giờ
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-primary text-center">Thêm khung giờ</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Thời gian</Label>
              <Input {...form.register("time")} placeholder="08:00 - 10:00" />
            </div>
            <div className="space-y-2">
              <Label>Thứ tự</Label>
              <Input type="number" {...form.register("order", { valueAsNumber: true })} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Hoạt động chính</Label>
            <Input {...form.register("title")} placeholder="Ăn sáng, đi dạo..." />
          </div>
          <Button type="submit" className="w-full bg-primary text-white" disabled={createSlot.isPending}>
            {createSlot.isPending ? "Đang thêm..." : "Thêm khung giờ"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// === ADD OPTION ===
// Extend schema to handle number coercion for cost
const formOptionSchema = insertOptionSchema.extend({
  cost: z.coerce.number().default(0),
});

export function AddOptionDialog({ slotId }: { slotId: number }) {
  const [open, setOpen] = useState(false);
  const createOption = useCreateOption();
  const form = useForm<z.infer<typeof formOptionSchema>>({
    resolver: zodResolver(formOptionSchema),
    defaultValues: {
      slotId,
      title: "",
      description: "",
      locationUrl: "",
      imageUrl: "",
      cost: 0,
    }
  });

  const onSubmit = (data: z.infer<typeof formOptionSchema>) => {
    createOption.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        form.reset({ slotId, title: "", description: "", locationUrl: "", imageUrl: "", cost: 0 });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="bg-white text-pink-500 border border-pink-200 hover:bg-pink-50 shadow-sm">
          <Plus className="w-3 h-3 mr-1" /> Option
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-primary">Thêm lựa chọn</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label>Tên địa điểm / món ăn</Label>
            <Input {...form.register("title")} placeholder="Phở bò, Cafe..." />
          </div>
          
          <div className="space-y-2">
            <Label>Mô tả ngắn</Label>
            <Input {...form.register("description")} placeholder="Ngon, view đẹp..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> Chi phí dự kiến</Label>
              <Input type="number" {...form.register("cost")} placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Link Google Maps</Label>
              <Input {...form.register("locationUrl")} placeholder="https://maps..." />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1"><ImageIcon className="w-3 h-3" /> Link ảnh (URL)</Label>
            <Input {...form.register("imageUrl")} placeholder="https://..." />
          </div>

          <Button type="submit" className="w-full bg-primary text-white" disabled={createOption.isPending}>
            {createOption.isPending ? "Đang lưu..." : "Lưu lựa chọn"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// === EDIT OPTION ===
export function EditOptionDialog({ option, trigger }: { option: any, trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  // We'll assume useUpdateOption is available or will be added
  const updateOption = useUpdateOption(); 
  
  const form = useForm<z.infer<typeof formOptionSchema>>({
    resolver: zodResolver(formOptionSchema),
    defaultValues: {
      slotId: option.slotId,
      title: option.title,
      description: option.description || "",
      locationUrl: option.locationUrl || "",
      imageUrl: option.imageUrl || "",
      cost: option.cost || 0,
    }
  });

  const onSubmit = (data: z.infer<typeof formOptionSchema>) => {
    updateOption.mutate({ id: option.id, ...data }, {
      onSuccess: () => {
        setOpen(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
           <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-500">
             <Pencil className="w-4 h-4" />
           </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-primary">Sửa lựa chọn</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label>Tên địa điểm / món ăn</Label>
            <Input {...form.register("title")} placeholder="Phở bò, Cafe..." />
          </div>
          
          <div className="space-y-2">
            <Label>Mô tả ngắn</Label>
            <Input {...form.register("description")} placeholder="Ngon, view đẹp..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> Chi phí dự kiến</Label>
              <Input type="number" {...form.register("cost")} placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Link Google Maps</Label>
              <Input {...form.register("locationUrl")} placeholder="https://maps..." />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-1"><ImageIcon className="w-3 h-3" /> Link ảnh (URL)</Label>
            <Input {...form.register("imageUrl")} placeholder="https://..." />
          </div>

          <Button type="submit" className="w-full bg-primary text-white" disabled={updateOption.isPending}>
            {updateOption.isPending ? "Đang lưu..." : "Lưu thay đổi"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
