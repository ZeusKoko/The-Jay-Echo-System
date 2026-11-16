import Image from 'next/image';
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AspectRatio = '16/9' | '4/3' | '3/2' | '1/1';

export interface ImagePlaceholderProps {
  label: string;
  alt: string;
  aspectRatio?: AspectRatio;
  src?: string;
  className?: string;
}

const aspectClasses: Record<AspectRatio, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
};

export function ImagePlaceholder({
  label,
  alt,
  aspectRatio = '4/3',
  src,
  className,
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-lg border border-neutral-300/90 bg-neutral-200',
        aspectClasses[aspectRatio],
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-neutral-700"
        >
          <ImageIcon
            className="h-6 w-6 text-neutral-500"
            aria-hidden="true"
            strokeWidth={1.75}
          />
          <span className="text-sm font-medium leading-snug">{label}</span>
        </div>
      )}
    </div>
  );
}
