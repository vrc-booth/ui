import type { Snippet } from 'svelte';

export type DialogProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: Snippet;
  title: Snippet;
  titleClass?: string;
  children: Snippet;
  variant?: 'default' | 'wide';
  focusAfterClose?: HTMLElement | null;
};

export type MenuProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: 'start' | 'center' | 'end';
  trigger: Snippet<[{ props: Record<string, unknown> }]>;
  children: Snippet;
  contentClass?: string;
};

export type SelectMenuProps = {
  options: { value: string; label: string }[];
  value: string;
  onSelect: (value: string) => void;
  ariaLabel: string;
  triggerClass?: string;
  disabled?: boolean;
  placeholder?: string;
};

export type PaginationProps = {
  page: number;
  maxPage: number;
  labels: {
    navigation: string;
    first: string;
    previous: string;
    next: string;
    last: string;
  };
  pendingPage?: number;
  disabled?: boolean;
  onNavigate: (page: number) => void;
};

export type ToasterProps = {
  dark: boolean;
};
