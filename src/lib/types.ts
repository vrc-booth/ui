import type { IconSearchOff } from '@tabler/icons-svelte';
import type { Snippet } from 'svelte';
import type {
  HTMLAnchorAttributes,
  HTMLAttributes,
  HTMLInputAttributes,
  HTMLTextareaAttributes,
} from 'svelte/elements';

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
  surface?: ControlSurface;
  triggerClass?: string;
  disabled?: boolean;
  placeholder?: string;
};

export type CarouselProps = {
  items: readonly { id: string }[];
  labels: {
    region: string;
    previous: string;
    next: string;
    position: (current: number, total: number) => string;
  };
  children: Snippet<[index: number]>;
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
  variant?: 'default' | 'compact';
  onNavigate: (page: number) => void;
};

export type ToasterPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type ToasterProps = {
  dark: boolean;
  position?: ToasterPosition;
  offset?: string | number;
  mobileOffset?: string | number;
};

export type ControlSurface = 'page' | 'raised' | 'card';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'text'
  | 'link'
  | 'icon'
  | 'danger'
  | 'danger-outline';

type PressableAttributes = Omit<
  HTMLAttributes<HTMLElement>,
  'class' | 'children'
> & {
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  form?: string;
  name?: string;
  value?: string;
};

export type ButtonProps = Omit<PressableAttributes, 'href'> & {
  variant?: ButtonVariant;
  size?: 'default' | 'wide' | 'small';
  surface?: ControlSurface;
  class?: string;
  children: Snippet;
} & (
    | { href?: undefined; pending?: boolean; disabled?: boolean }
    | { href: string; pending?: never; disabled?: never }
  );

export type BlockProps = {
  variant: 'card' | 'tile' | 'notice' | 'outline';
  tone?: 'default' | 'brand' | 'danger';
  pressable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'section' | 'article' | 'li' | 'nav' | 'a';
  class?: string;
  children: Snippet;
} & Omit<HTMLAttributes<HTMLElement>, 'class' | 'children'> & {
    href?: string;
    rel?: string;
    target?: string;
  };

export type InputProps = {
  variant: 'search' | 'form' | 'outline-small';
  surface?: ControlSurface;
  value?: string | number | null;
  ref?: HTMLInputElement;
  class?: string;
} & Omit<HTMLInputAttributes, 'value' | 'class'>;

export type TextareaProps = {
  variant: 'form' | 'outline';
  surface?: ControlSurface;
  value?: string | null;
  ref?: HTMLTextAreaElement;
  class?: string;
} & Omit<HTMLTextareaAttributes, 'value' | 'class'>;

export type ChipProps = Omit<PressableAttributes, 'href'> & {
  class?: string;
  children: Snippet;
} & (
    | { href?: undefined; disabled?: boolean }
    | { href: string; disabled?: never }
  ) &
  (
    | { variant: 'filter' | 'active' | 'tag'; surface?: never }
    | { variant: 'subject'; surface?: 'default' | 'tile' }
  );

export type BadgeProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  'class' | 'children'
> & { class?: string } & (
    | {
        variant: 'count' | 'info' | 'sale' | 'lang' | 'brand';
        tone?: never;
        surface?: never;
        children: Snippet;
      }
    | {
        variant: 'status';
        tone: 'red' | 'amber' | 'green';
        surface?: 'default' | 'image';
        children: Snippet;
      }
    | { variant: 'dot'; tone?: never; surface?: never; children?: never }
  );

export type TabItem = { key: string; label: string } & (
  | { href: string }
  | { onselect: () => void }
);

export type TabsProps = {
  items: TabItem[];
  current: string;
  class?: string;
};

export type SwitchProps = {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  class?: string;
  children: Snippet;
};

export type EmptyStateProps = {
  tone?: 'empty' | 'error';
  title: string;
  description?: string;
  icon?: typeof IconSearchOff;
  details?: Snippet;
  children?: Snippet;
  tertiary?: Snippet;
};

export type LoadErrorProps = {
  labels: { message: string; retry: string };
  pending: boolean;
  onretry: () => void;
  variant?: 'inline' | 'block';
  surface?: 'page' | 'card';
};

export type LoadingLabels = { loading: string; slow: string };

export type ListSkeletonProps = {
  labels: LoadingLabels;
  count: number;
  lines?: number;
  avatar?: boolean;
  class?: string;
};

export type ProductGridSkeletonProps = {
  labels: LoadingLabels;
  count: number;
  gridClass: string;
  class?: string;
};

export type TextSkeletonProps = {
  labels: LoadingLabels;
  width?: string;
  height?: string;
  class?: string;
};

export type TooltipProps = {
  text: string;
  children: Snippet<[{ props: Record<string, unknown> }]>;
};

export type DisclosureProps = {
  variant?: 'icon' | 'row';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  trigger: Snippet<[{ open: boolean }]>;
  triggerLabel?: string;
  children: Snippet;
  class?: string;
  contentClass?: string;
};

export type NavigationProgressProps = {
  pending: boolean;
  label: string;
};

export type BackLinkProps = {
  href: string;
  label: string;
  class?: string;
};

export type NavLinkProps = Omit<
  HTMLAnchorAttributes,
  'href' | 'class' | 'children' | 'aria-current'
> & {
  href: string;
  current?: boolean;
  surface?: ControlSurface;
  class?: string;
  children: Snippet;
};

export type TopMenuItem = {
  key: string;
  label: string;
  href: string;
  current: boolean;
};

export type ScoreStarsProps = {
  score: number | null | undefined;
  label: string | ((stars: number) => string);
  countText?: string;
  class?: string;
} & (
  | { variant?: 'stars'; size?: 'sm' | 'md' }
  | { variant: 'compact'; size?: never }
);

export type ScoreInputProps = {
  score: number;
  label: string;
  valueText?: string;
  clearLabel?: string;
  disabled?: boolean;
  size?: 'default' | 'compact';
  onchange?: (score: number) => void;
  class?: string;
};

type Dismissible =
  | { ondismiss?: undefined; dismissLabel?: undefined }
  | { ondismiss: () => void; dismissLabel: string };

export type AlertProps = {
  tone?: 'neutral' | 'warning' | 'success' | 'error';
  variant?: 'inline' | 'box';
  title?: string;
  role?: 'status' | 'alert';
  action?: Snippet;
  children: Snippet;
  class?: string;
} & Dismissible;

export type CheckboxProps = Omit<
  HTMLInputAttributes,
  'type' | 'checked' | 'class' | 'children' | 'onchange' | 'value'
> & {
  checked?: boolean;
  onchange?: (checked: boolean) => void;
  disabled?: boolean;
  description?: string;
  placement?: 'start' | 'end';
  id?: string;
  name?: string;
  value?: string;
  class?: string;
  children: Snippet;
};

export type FormFieldCounter = {
  current: number;
  max: number;
  label?: string;
  id?: string;
};

export type FormFieldProps = {
  label: string;
  forId?: string;
  help?: string;
  helpId?: string;
  error?: string;
  errorId?: string;
  counter?: FormFieldCounter;
  required?: boolean;
  class?: string;
  children: Snippet;
};

export type SummaryPillProps = {
  class?: string;
  children: Snippet;
} & (
  | {
      href: string;
      target?: string;
      rel?: string;
      onclick?: (event: MouseEvent) => void;
    }
  | {
      href?: undefined;
      target?: never;
      rel?: never;
      onclick: (event: MouseEvent) => void;
    }
) &
  Dismissible;

export type TopMenuProps = {
  open?: boolean;
  brandHref: string;
  brandLabel: string;
  brandIcon?: string;
  navLabel: string;
  items: TopMenuItem[];
  tools: Snippet;
  mobileUser: Snippet;
  mobileFooter: Snippet;
};
