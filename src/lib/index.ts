import { DropdownMenu } from 'bits-ui';
import type { Component } from 'svelte';
import DialogComponent from './Dialog.svelte';
import MenuComponent from './Menu.svelte';
import PaginationComponent from './Pagination.svelte';
import SelectMenuComponent from './SelectMenu.svelte';
import ToasterComponent from './Toaster.svelte';
import type {
  DialogProps,
  MenuProps,
  PaginationProps,
  SelectMenuProps,
  ToasterProps,
} from './types.js';

export const Dialog: Component<DialogProps> = DialogComponent;
export const Menu: Component<MenuProps> = MenuComponent;
export const MenuItem = DropdownMenu.Item;
export const Pagination: Component<PaginationProps> = PaginationComponent;
export const SelectMenu: Component<SelectMenuProps> = SelectMenuComponent;
export const Toaster: Component<ToasterProps> = ToasterComponent;
