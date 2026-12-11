export type ToastVariant = "success" | "info" | "warning" | "error";

export interface TodoItemData {
  id: number;
  text: string;
}
export interface ToastData {
  message: string;
  variant?: ToastVariant;
}
