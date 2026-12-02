import { DropdownMenu } from 'bits-ui';
import type { Component } from 'svelte';
import BadgeComponent from './Badge.svelte';
import BlockComponent from './Block.svelte';
import ButtonComponent from './Button.svelte';
import ChipComponent from './Chip.svelte';
import DialogComponent from './Dialog.svelte';
import EmptyStateComponent from './EmptyState.svelte';
import InputComponent from './Input.svelte';
import LoadErrorComponent from './LoadError.svelte';
import MenuComponent from './Menu.svelte';
import PaginationComponent from './Pagination.svelte';
import SelectMenuComponent from './SelectMenu.svelte';
import SwitchComponent from './Switch.svelte';
import TabsComponent from './Tabs.svelte';
import TextareaComponent from './Textarea.svelte';
import ToasterComponent from './Toaster.svelte';
import ListSkeletonComponent from './skeleton/ListSkeleton.svelte';
import ProductGridSkeletonComponent from './skeleton/ProductGridSkeleton.svelte';
import TextSkeletonComponent from './skeleton/TextSkeleton.svelte';
import type {
  BadgeProps,
  BlockProps,
  ButtonProps,
  ChipProps,
  DialogProps,
  EmptyStateProps,
  InputProps,
  ListSkeletonProps,
  LoadErrorProps,
  MenuProps,
  PaginationProps,
  ProductGridSkeletonProps,
  SelectMenuProps,
  SwitchProps,
  TabsProps,
  TextareaProps,
  TextSkeletonProps,
  ToasterProps,
} from './types.js';

export type { LoadingLabels, TabItem } from './types.js';

export const Badge: Component<BadgeProps> = BadgeComponent;
export const Block: Component<BlockProps> = BlockComponent;
export const Button: Component<ButtonProps> = ButtonComponent;
export const Chip: Component<ChipProps> = ChipComponent;
export const Dialog: Component<DialogProps> = DialogComponent;
export const EmptyState: Component<EmptyStateProps> = EmptyStateComponent;
export const Input: Component<InputProps, object, 'value' | 'ref'> =
  InputComponent;
export const ListSkeleton: Component<ListSkeletonProps> = ListSkeletonComponent;
export const LoadError: Component<LoadErrorProps> = LoadErrorComponent;
export const Menu: Component<MenuProps> = MenuComponent;
export const MenuItem = DropdownMenu.Item;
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
