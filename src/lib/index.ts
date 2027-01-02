import { DropdownMenu } from 'bits-ui';
import type { Component } from 'svelte';
import AlertComponent from './Alert.svelte';
import BackLinkComponent from './BackLink.svelte';
import BadgeComponent from './Badge.svelte';
import BlockComponent from './Block.svelte';
import ButtonComponent from './Button.svelte';
import CarouselComponent from './Carousel.svelte';
import CheckboxComponent from './Checkbox.svelte';
import ChipComponent from './Chip.svelte';
import DialogComponent from './Dialog.svelte';
import DisclosureComponent from './Disclosure.svelte';
import EmptyStateComponent from './EmptyState.svelte';
import FormFieldComponent from './FormField.svelte';
import InputComponent from './Input.svelte';
import LoadErrorComponent from './LoadError.svelte';
import MenuComponent from './Menu.svelte';
import NavigationProgressComponent from './NavigationProgress.svelte';
import NavLinkComponent from './NavLink.svelte';
import PaginationComponent from './Pagination.svelte';
import ScoreInputComponent from './ScoreInput.svelte';
import ScoreStarsComponent from './ScoreStars.svelte';
import SelectMenuComponent from './SelectMenu.svelte';
import SummaryPillComponent from './SummaryPill.svelte';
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
  AlertProps,
  BackLinkProps,
  BadgeProps,
  BlockProps,
  ButtonProps,
  CarouselProps,
  CheckboxProps,
  ChipProps,
  DialogProps,
  DisclosureProps,
  EmptyStateProps,
  FormFieldProps,
  InputProps,
  ListSkeletonProps,
  LoadErrorProps,
  MenuProps,
  NavigationProgressProps,
  NavLinkProps,
  PaginationProps,
  ProductGridSkeletonProps,
  ScoreInputProps,
  ScoreStarsProps,
  SelectMenuProps,
  SummaryPillProps,
  SwitchProps,
  TabsProps,
  TextareaProps,
  TextSkeletonProps,
  ToasterProps,
  TooltipProps,
  TopMenuProps,
} from './types.js';

export type {
  FormFieldCounter,
  LoadingLabels,
  TabItem,
  ToasterPosition,
  TopMenuItem,
} from './types.js';

export const Alert: Component<AlertProps, object, ''> = AlertComponent;
export const BackLink: Component<BackLinkProps, object, ''> = BackLinkComponent;
export const Badge: Component<BadgeProps, object, ''> = BadgeComponent;
export const Block: Component<BlockProps, object, ''> = BlockComponent;
export const Button: Component<ButtonProps, object, ''> = ButtonComponent;
export const Carousel: Component<CarouselProps, object, ''> = CarouselComponent;
export const Checkbox: Component<CheckboxProps, object, 'checked'> =
  CheckboxComponent;
export const Chip: Component<ChipProps, object, ''> = ChipComponent;
export const Dialog: Component<DialogProps, object, 'open'> = DialogComponent;
export const Disclosure: Component<DisclosureProps, object, 'open'> =
  DisclosureComponent;
export const EmptyState: Component<EmptyStateProps, object, ''> =
  EmptyStateComponent;
export const FormField: Component<FormFieldProps, object, ''> =
  FormFieldComponent;
export const Input: Component<InputProps, object, 'value' | 'ref'> =
  InputComponent;
export const ListSkeleton: Component<ListSkeletonProps, object, ''> =
  ListSkeletonComponent;
export const LoadError: Component<LoadErrorProps, object, ''> =
  LoadErrorComponent;
export const Menu: Component<MenuProps, object, 'open'> = MenuComponent;
export const MenuItem = DropdownMenu.Item;
export const NavigationProgress: Component<
  NavigationProgressProps,
  object,
  ''
> = NavigationProgressComponent;
export const NavLink: Component<NavLinkProps, object, ''> = NavLinkComponent;
export const Pagination: Component<PaginationProps, object, ''> =
  PaginationComponent;
export const ProductGridSkeleton: Component<
  ProductGridSkeletonProps,
  object,
  ''
> = ProductGridSkeletonComponent;
export const ScoreInput: Component<ScoreInputProps, object, 'score'> =
  ScoreInputComponent;
export const ScoreStars: Component<ScoreStarsProps, object, ''> =
  ScoreStarsComponent;
export const SelectMenu: Component<SelectMenuProps, object, ''> =
  SelectMenuComponent;
export const SummaryPill: Component<SummaryPillProps, object, ''> =
  SummaryPillComponent;
export const Switch: Component<SwitchProps, object, ''> = SwitchComponent;
export const Tabs: Component<TabsProps, object, ''> = TabsComponent;
export const Textarea: Component<TextareaProps, object, 'value' | 'ref'> =
  TextareaComponent;
export const TextSkeleton: Component<TextSkeletonProps, object, ''> =
  TextSkeletonComponent;
export const Toaster: Component<ToasterProps, object, ''> = ToasterComponent;
export const Tooltip: Component<TooltipProps, object, ''> = TooltipComponent;
export const TopMenu: Component<TopMenuProps, object, 'open'> =
  TopMenuComponent;
