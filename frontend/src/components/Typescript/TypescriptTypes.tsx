// Login & Register Props
export type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  setCurrentPage: (num: number) => void;
};

export type FieldConfig = {
  label: string;
  name: string;
  type?: string;
  validation?: any;
};

export type InputFieldProps = {
  field: FieldConfig;
  register: (name: string, validation?: any) => any;
  errors: Record<string, any>;
  clearErrors: (name?: string) => void;
  showPassword: Record<string, boolean>;
  setShowPassword: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
};

// Custom Tooltip
export interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string | number;
}

// Main chart component
export interface ExpensesChartProps {
  height?: number | `${number}%`;
}

// Navbar Props
export type Navbarprops = {
  sidebarOpen: boolean;
  setSidebarOpen: (arg0: boolean) => void;
};

// Sidbar Props
export type sideBarProps = {
  currentPage: Number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  setIsAuthOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

// Theme color
export type Theme = "light" | "dark";

// Theme color props
export type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

export type UserType = {
  profileImg: any;
  id: string;
  name?: string;
  email?: string;
};

export interface ExtendedThemeContextType extends ThemeContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
  user: UserType | null;
  setUser: (user: UserType | null) => void;
}

export interface TransactionFormData {
  title: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  date: string;
}
