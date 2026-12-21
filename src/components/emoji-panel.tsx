import { useState } from "react";
import {
  EmojiPicker,
  EmojiPickerSearch,
  EmojiPickerContent,
  EmojiPickerFooter,
} from "@/components/ui/emoji-picker";

import { emojiToImage } from "../lib/favicon";
import { SourcePreview } from "./source-preview";

interface EmojiPanelProps {
  onImageReady: (img: HTMLImageElement, previewUrl: string) => void;
  onClear: () => void;
}

export function EmojiPanel({ onImageReady, onClear }: EmojiPanelProps): React.JSX.Element {
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleEmojiSelect = async ({ emoji }: { emoji: string }) => {
    const char = Array.from(emoji)[0];
    if (!char) return;
    setSelectedEmoji(char);

    const img = await emojiToImage(char);
    const url = img.src;
    setPreviewUrl(url);
    onImageReady(img, url);
  };

  const clearSelection = () => {
    setSelectedEmoji(null);
    setPreviewUrl(null);
    onClear();
  };

  if (selectedEmoji && previewUrl) {
    return <SourcePreview url={previewUrl} onClear={clearSelection} />;
  }

  return (
    <EmojiPicker
      className="h-[250px] w-full rounded-lg border border-border"
      onEmojiSelect={handleEmojiSelect}
    >
      <EmojiPickerSearch placeholder="emoji" />
      <EmojiPickerContent />
      <EmojiPickerFooter />
    </EmojiPicker>
  );
}
