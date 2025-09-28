"use client";

import type { AuraResultData } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { History } from "lucide-react";

interface SessionHistoryProps {
  history: AuraResultData[];
  onSelect: (result: AuraResultData) => void;
  currentResultId?: string;
}

export default function SessionHistory({ history, onSelect, currentResultId }: SessionHistoryProps) {
  return (
    <div className="space-y-4">
      <h2 className="font-headline text-2xl flex items-center gap-2 text-muted-foreground">
        <History className="w-5 h-5" />
        Session History
      </h2>
      {history.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          Your previous aura readings from this session will appear here.
        </p>
      ) : (
        <ScrollArea className="h-64 pr-4">
          <div className="space-y-2">
            {history.map((item) => (
              <Button
                key={item.timestamp.toISOString()}
                variant="ghost"
                onClick={() => onSelect(item)}
                className={cn(
                  "w-full justify-start h-auto py-2 px-3",
                  currentResultId === item.timestamp.toISOString() && "bg-muted hover:bg-muted"
                )}
              >
                <div
                  className="w-3 h-3 rounded-full mr-3 shrink-0"
                  style={{ backgroundColor: item.dominantColor }}
                />
                <div className="flex-grow text-left">
                  <p className="font-semibold">{item.name}'s Aura</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                  </p>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
