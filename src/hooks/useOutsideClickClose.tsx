import { useEffect } from 'react';

type UseOutsideClickClose = {
  isOpen: boolean;
  rootRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
};

export const useOutsideClickClose = ({
  isOpen,
  rootRef,
  onClose,
}: UseOutsideClickClose): void => {
  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (event: MouseEvent): void => {
      const { target } = event;
      if (target instanceof Node && !rootRef.current?.contains(target)) {
        onClose();
      }
    };

    window.addEventListener('mousedown', handleClick);

    return (): void => {
      window.removeEventListener('mousedown', handleClick);
    };
  }, [isOpen, rootRef, onClose]);
};
