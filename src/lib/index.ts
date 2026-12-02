import { DropdownMenu } from 'bits-ui';
import type { Component } from 'svelte';
import BackLinkComponent from './BackLink.svelte';
import BadgeComponent from './Badge.svelte';
import BlockComponent from './Block.svelte';
import ButtonComponent from './Button.svelte';
import ChipComponent from './Chip.svelte';
import DialogComponent from './Dialog.svelte';
import DisclosureComponent from './Disclosure.svelte';
import EmptyStateComponent from './EmptyState.svelte';
import InputComponent from './Input.svelte';
import LoadErrorComponent from './LoadError.svelte';
import MenuComponent from './Menu.svelte';
import NavigationProgressComponent from './NavigationProgress.svelte';
import NavLinkComponent from './NavLink.svelte';
import PaginationComponent from './Pagination.svelte';
import SelectMenuComponent from './SelectMenu.svelte';
import SwitchComponent from './Switch.svelte';
import TabsComponent from './Tabs.svelte';
import TextareaComponent from './Textarea.svelte';
import ToasterComponent from './Toaster.svelte';
import TooltipComponent from './Tooltip.svelte';
import TopMenuComponent from './TopMenu.svelte';
import ListSkeletonComponent from './skeleton/ListSkeleton.svelte';
import ProductGridSkeletonComponent from './skeleton/ProductGridSkeleton.svelte';
import TextSkeletonComponent from './skeleton/TextSkeleton.svelte';
import type {
  BackLinkProps,
  BadgeProps,
  BlockProps,
  ButtonProps,
  ChipProps,
  DialogProps,
  DisclosureProps,
  EmptyStateProps,
  InputProps,
  ListSkeletonProps,
  LoadErrorProps,
  MenuProps,
  NavigationProgressProps,
  NavLinkProps,
  PaginationProps,
  ProductGridSkeletonProps,
  SelectMenuProps,
  SwitchProps,
  TabsProps,
  TextareaProps,
  TextSkeletonProps,
  ToasterProps,
  TooltipProps,
  TopMenuProps,
} from './types.js';

export type { LoadingLabels, TabItem, TopMenuItem } from './types.js';

export const BackLink: Component<BackLinkProps, object, ''> = BackLinkComponent;
export const Badge: Component<BadgeProps> = BadgeComponent;
export const Block: Component<BlockProps> = BlockComponent;
export const Button: Component<ButtonProps> = ButtonComponent;
export const Chip: Component<ChipProps> = ChipComponent;
export const Dialog: Component<DialogProps> = DialogComponent;
export const Disclosure: Component<DisclosureProps, object, 'open'> =
  DisclosureComponent;
export const EmptyState: Component<EmptyStateProps> = EmptyStateComponent;
export const Input: Component<InputProps, object, 'value' | 'ref'> =
  InputComponent;
export const ListSkeleton: Component<ListSkeletonProps> = ListSkeletonComponent;
export const LoadError: Component<LoadErrorProps> = LoadErrorComponent;
export const Menu: Component<MenuProps> = MenuComponent;
export const MenuItem = DropdownMenu.Item;
export const NavigationProgress: Component<
  NavigationProgressProps,
  object,
  ''
> = NavigationProgressComponent;
export const NavLink: Component<NavLinkProps, object, ''> = NavLinkComponent;
export const Pagination: Component<PaginationProps> = PaginationComponent;
export const ProductGridSkeleton: Component<ProductGridSkeletonProps> =
  ProductGridSkeletonComponent;
export const SelectMenu: Component<SelectMenuProps> = SelectMenuComponent;
export const Switch: Component<SwitchProps, object, ''> = SwitchComponent;
export const Tabs: Component<TabsProps> = TabsComponent;
export const Textarea: Component<TextareaProps, object, 'value' | 'ref'> =
  TextareaComponent;
export const TextSkeleton: Component<TextSkeletonProps> = TextSkeletonComponent;
export const Toaster: Component<ToasterProps> = ToasterComponent;
export const Tooltip: Component<TooltipProps, object, ''> = TooltipComponent;
export const TopMenu: Component<TopMenuProps, object, 'open'> =
  TopMenuComponent;
