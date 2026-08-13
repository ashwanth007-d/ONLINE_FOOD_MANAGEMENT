"use client";

import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useAppStore } from "@/store/app-store";
import type { InventoryItem } from "@/types";

let socket: Socket | null = null;

export function useInventorySync() {
  const updateInventoryItem = useAppStore((s) => s.updateInventoryItem);
  const addInventoryItem = useAppStore((s) => s.addInventoryItem);
  const removeInventoryItem = useAppStore((s) => s.removeInventoryItem);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || "";
    if (!wsUrl) return;

    socket = io(wsUrl, { path: "/api/socket", autoConnect: false });

    socket.on("inventory:update", (item: InventoryItem) => {
      updateInventoryItem(item.id, item);
    });

    socket.on("inventory:add", (item: InventoryItem) => {
      addInventoryItem(item);
    });

    socket.on("inventory:remove", (id: string) => {
      removeInventoryItem(id);
    });

    return () => {
      socket?.disconnect();
      socket = null;
    };
  }, [updateInventoryItem, addInventoryItem, removeInventoryItem]);
}

export function emitInventoryChange(event: string, data: unknown) {
  socket?.emit(event, data);
}
