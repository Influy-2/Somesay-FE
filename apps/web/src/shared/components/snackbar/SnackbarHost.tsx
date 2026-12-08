import { Snackbar } from './Snackbar';
import { useSnackbarStore } from '@/shared/stores';

export const SnackbarHost = () => {
  const current = useSnackbarStore((state) => state.current);
  const hideSnackbar = useSnackbarStore((state) => state.hideSnackbar);

  if (!current) return null;

  return (
    <Snackbar
      key={current.id}
      message={current.message}
      placement={current.placement}
      onClose={() => hideSnackbar(current.id)}
      {...(current.action ? { action: current.action } : {})}
    />
  );
};
