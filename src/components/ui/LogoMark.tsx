import Image from 'next/image';

/**
 * Brand mark (suitcase + plane), traced from the client's logo. Decorative:
 * it always sits next to, or inside a link labelled with, the brand name.
 * `onDark` swaps the dark-brown plane for the original white one.
 */
export function LogoMark({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  return (
    <Image
      src={onDark ? '/logo-mark-on-dark.svg' : '/logo-mark.svg'}
      alt=""
      width={888}
      height={1141}
      unoptimized
      loading="eager"
      className={`w-auto shrink-0 ${className}`}
    />
  );
}
