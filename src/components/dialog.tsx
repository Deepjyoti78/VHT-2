'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';

interface DialogProps {
  id: string;
  title: string;
  dialogRef: RefObject<HTMLDialogElement | null>;
  className?: string;
  onArrow?: (direction: number) => void;
  onClose?: () => void;
  children: ReactNode;
}

export function Dialog({
  id,
  title,
  dialogRef,
  className = '',
  onArrow,
  onClose,
  children,
}: DialogProps) {
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    const handleClose = () => {
      document.body.style.overflow = '';
      if (previousFocus.current && typeof previousFocus.current.focus === 'function') {
        previousFocus.current.focus();
      }
      onClose?.();
    };

    const observer = new MutationObserver(() => {
      if (el.open) {
        previousFocus.current = document.activeElement as HTMLElement | null;
        document.body.style.overflow = 'hidden';
      }
    });

    observer.observe(el, { attributes: true, attributeFilter: ['open'] });
    el.addEventListener('close', handleClose);

    return () => {
      observer.disconnect();
      el.removeEventListener('close', handleClose);
      document.body.style.overflow = '';
    };
  }, [dialogRef, onClose]);

  useEffect(() => {
    if (!onArrow) return;
    const el = dialogRef.current;
    if (!el) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onArrow(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onArrow(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialogRef, onArrow]);

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-label={title}
      className={`arch-dialog ${className}`}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current?.close();
        }
      }}
    >
      <button
        type="button"
        className="arch-dialog-close"
        onClick={() => dialogRef.current?.close()}
        aria-label={`Close ${title}`}
      >
        <span className="mono-label">CLOSE</span>
        <span aria-hidden="true" className="close-cross">×</span>
      </button>
      {children}
    </dialog>
  );
}
