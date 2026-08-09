"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Smartphone,
  Layers,
  Sparkles,
  Download,
  Copy,
  Plus,
  Trash2,
  Copy as DuplicateIcon,
  Play,
  Settings,
  Grid,
  ChevronRight,
  User,
  Heart,
  MessageSquare,
  Lock,
  Search,
  Check,
  ChevronDown,
  ArrowLeft,
  Sliders,
  Type as TextIcon,
  Image as ImageIcon,
  Square,
  Eye,
  Undo2,
  RefreshCw,
  SlidersHorizontal,
  FolderOpen,
  Info,
  HelpCircle,
  FileCode,
  Laptop,
  ArrowUp,
  ArrowDown,
  Tablet,
  Monitor,
  GripHorizontal,
  Pencil
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Types & Interfaces ---
interface ComponentState {
  name: string;
  type: "string" | "boolean" | "number";
  defaultValue: any;
}

interface ComponentNode {
  id: string;
  type:
    | "SafeAreaView"
    | "ScrollView"
    | "View"
    | "Card"
    | "Text"
    | "Heading"
    | "Button"
    | "TextInput"
    | "Switch"
    | "Checkbox"
    | "Image"
    | "Icon"
    | "Header"
    | "TabBar"
    | "ListItem"
    | "FAB"
    | "Chart";
  name: string;
  parentId?: string;
  styles: Record<string, any>;
  props: Record<string, any>;
  actions?: {
    onPress?: {
      type: "alert" | "toggleState" | "setState" | "incrementState" | "navigate";
      targetState?: string;
      value?: string;
      targetScreen?: string;
    };
  };
  children?: string[];
}

interface Screen {
  id: string;
  name: string;
  components: Record<string, ComponentNode>;
  rootComponentId: string;
  states: ComponentState[];
}

// --- Predefined Templates ---
const TEMPLATES: Record<string, { states: ComponentState[]; components: Record<string, ComponentNode> }> = {
  Login: {
    states: [
      { name: "email", type: "string", defaultValue: "" },
      { name: "password", type: "string", defaultValue: "" },
      { name: "isRemebered", type: "boolean", defaultValue: false }
    ],
    components: {
      root: {
        id: "root",
        type: "SafeAreaView",
        name: "LoginRoot",
        styles: { flex: 1, backgroundColor: "#F9FAFB" },
        props: {},
        children: ["scroll_container"]
      },
      scroll_container: {
        id: "scroll_container",
        type: "ScrollView",
        name: "ScrollContainer",
        parentId: "root",
        styles: { flex: 1, paddingLeft: 24, paddingRight: 24 },
        props: {},
        children: ["logo_wrapper", "welcome_heading", "subtitle", "form_card", "login_btn", "signup_row"]
      },
      logo_wrapper: {
        id: "logo_wrapper",
        type: "View",
        name: "LogoWrapper",
        parentId: "scroll_container",
        styles: { alignItems: "center", marginTop: 40, marginBottom: 20 },
        props: {},
        children: ["logo_icon"]
      },
      logo_icon: {
        id: "logo_icon",
        type: "Icon",
        name: "LogoIcon",
        parentId: "logo_wrapper",
        styles: { backgroundColor: "#EEF2F6", padding: 16, borderRadius: 24 },
        props: { iconName: "Lock", iconSize: 32, iconColor: "#3B82F6" }
      },
      welcome_heading: {
        id: "welcome_heading",
        type: "Heading",
        name: "WelcomeHeading",
        parentId: "scroll_container",
        styles: { fontSize: 28, fontWeight: "bold", color: "#1E293B", textAlign: "center", marginBottom: 6 },
        props: { text: "Welcome Back" }
      },
      subtitle: {
        id: "subtitle",
        type: "Text",
        name: "SubtitleText",
        parentId: "scroll_container",
        styles: { fontSize: 14, color: "#64748B", textAlign: "center", marginBottom: 32 },
        props: { text: "Enter your details to access your account" }
      },
      form_card: {
        id: "form_card",
        type: "Card",
        name: "FormCard",
        parentId: "scroll_container",
        styles: { backgroundColor: "#FFFFFF", padding: 20, borderRadius: 16, marginBottom: 24, gap: 16 },
        props: {},
        children: ["email_label", "email_input", "password_label", "password_input", "remember_row"]
      },
      email_label: {
        id: "email_label",
        type: "Text",
        name: "EmailLabel",
        parentId: "form_card",
        styles: { fontSize: 12, fontWeight: "bold", color: "#475569" },
        props: { text: "EMAIL ADDRESS" }
      },
      email_input: {
        id: "email_input",
        type: "TextInput",
        name: "EmailInput",
        parentId: "form_card",
        styles: { backgroundColor: "#F8FAFC", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#CBD5E1", fontSize: 14 },
        props: { placeholder: "name@example.com", valueBinding: "email", onValueChangeStateBinding: "email", keyboardType: "email-address" }
      },
      password_label: {
        id: "password_label",
        type: "Text",
        name: "PasswordLabel",
        parentId: "form_card",
        styles: { fontSize: 12, fontWeight: "bold", color: "#475569" },
        props: { text: "PASSWORD" }
      },
      password_input: {
        id: "password_input",
        type: "TextInput",
        name: "PasswordInput",
        parentId: "form_card",
        styles: { backgroundColor: "#F8FAFC", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#CBD5E1", fontSize: 14 },
        props: { placeholder: "••••••••", valueBinding: "password", onValueChangeStateBinding: "password", secureTextEntry: true }
      },
      remember_row: {
        id: "remember_row",
        type: "View",
        name: "RememberRow",
        parentId: "form_card",
        styles: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
        props: {},
        children: ["remember_label", "remember_switch"]
      },
      remember_label: {
        id: "remember_label",
        type: "Text",
        name: "RememberLabel",
        parentId: "remember_row",
        styles: { fontSize: 14, color: "#64748B" },
        props: { text: "Remember me" }
      },
      remember_switch: {
        id: "remember_switch",
        type: "Switch",
        name: "RememberSwitch",
        parentId: "remember_row",
        styles: {},
        props: { valueBinding: "isRemebered", onValueChangeStateBinding: "isRemebered" }
      },
      login_btn: {
        id: "login_btn",
        type: "Button",
        name: "LoginButton",
        parentId: "scroll_container",
        styles: { backgroundColor: "#1E293B", padding: 16, borderRadius: 12, alignItems: "center", marginBottom: 20 },
        props: { text: "Sign In" },
        actions: {
          onPress: {
            type: "alert",
            value: "Signing in with email: {email}"
          }
        }
      },
      signup_row: {
        id: "signup_row",
        type: "View",
        name: "SignUpRow",
        parentId: "scroll_container",
        styles: { flexDirection: "row", justifyContent: "center", gap: 6, marginBottom: 40 },
        props: {},
        children: ["signup_text", "signup_btn"]
      },
      signup_text: {
        id: "signup_text",
        type: "Text",
        name: "SignUpText",
        parentId: "signup_row",
        styles: { fontSize: 14, color: "#64748B" },
        props: { text: "Don't have an account?" }
      },
      signup_btn: {
        id: "signup_btn",
        type: "Text",
        name: "SignUpButton",
        parentId: "signup_row",
        styles: { fontSize: 14, fontWeight: "bold", color: "#3B82F6" },
        props: { text: "Sign Up" },
        actions: {
          onPress: {
            type: "alert",
            value: "Navigate to sign up flow!"
          }
        }
      }
    }
  },
  Dashboard: {
    states: [
      { name: "balance", type: "number", defaultValue: 12450.8 },
      { name: "isPremium", type: "boolean", defaultValue: true },
      { name: "username", type: "string", defaultValue: "Sarah Jenkins" }
    ],
    components: {
      root: {
        id: "root",
        type: "SafeAreaView",
        name: "DashboardRoot",
        styles: { flex: 1, backgroundColor: "#F8FAFC" },
        props: {},
        children: ["header_view", "scroll_content", "nav_tab_bar"]
      },
      header_view: {
        id: "header_view",
        type: "Header",
        name: "DashboardHeader",
        parentId: "root",
        styles: { backgroundColor: "#FFFFFF" },
        props: { text: "Financial Workspace" }
      },
      scroll_content: {
        id: "scroll_content",
        type: "ScrollView",
        name: "DashboardScroll",
        parentId: "root",
        styles: { flex: 1, paddingLeft: 16, paddingRight: 16 },
        props: {},
        children: ["welcome_bar", "balance_card", "actions_row", "transactions_title", "tx_list"]
      },
      welcome_bar: {
        id: "welcome_bar",
        type: "View",
        name: "WelcomeBar",
        parentId: "scroll_content",
        styles: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20, marginBottom: 16 },
        props: {},
        children: ["welcome_text_col", "user_avatar"]
      },
      welcome_text_col: {
        id: "welcome_text_col",
        type: "View",
        name: "WelcomeTextCol",
        parentId: "welcome_bar",
        styles: {},
        props: {},
        children: ["hello_text", "name_text"]
      },
      hello_text: {
        id: "hello_text",
        type: "Text",
        name: "HelloText",
        parentId: "welcome_text_col",
        styles: { fontSize: 14, color: "#64748B" },
        props: { text: "Hello," }
      },
      name_text: {
        id: "name_text",
        type: "Heading",
        name: "NameHeading",
        parentId: "welcome_text_col",
        styles: { fontSize: 20, fontWeight: "bold", color: "#1E293B" },
        props: { text: "Sarah Jenkins" }
      },
      user_avatar: {
        id: "user_avatar",
        type: "Image",
        name: "UserAvatar",
        parentId: "welcome_bar",
        styles: { width: 44, height: 44, borderRadius: 22 },
        props: { imageUrl: "https://picsum.photos/seed/avatar1/120/120" }
      },
      balance_card: {
        id: "balance_card",
        type: "Card",
        name: "BalanceCard",
        parentId: "scroll_content",
        styles: { backgroundColor: "#6366F1", padding: 24, borderRadius: 20, marginBottom: 24 },
        props: {},
        children: ["bal_lbl", "bal_val", "bal_sub"]
      },
      bal_lbl: {
        id: "bal_lbl",
        type: "Text",
        name: "BalanceLabel",
        parentId: "balance_card",
        styles: { fontSize: 13, color: "#E0E7FF", fontWeight: "500", marginBottom: 6 },
        props: { text: "ACTIVE WALLET BALANCE" }
      },
      bal_val: {
        id: "bal_val",
        type: "Heading",
        name: "BalanceValue",
        parentId: "balance_card",
        styles: { fontSize: 32, fontWeight: "bold", color: "#FFFFFF", marginBottom: 12 },
        props: { text: "$12,450.80" }
      },
      bal_sub: {
        id: "bal_sub",
        type: "Text",
        name: "BalanceSubtext",
        parentId: "balance_card",
        styles: { fontSize: 12, color: "#E0E7FF", opacity: 0.8 },
        props: { text: "Updated just now • Secured Vault" }
      },
      actions_row: {
        id: "actions_row",
        type: "View",
        name: "ActionsRow",
        parentId: "scroll_content",
        styles: { flexDirection: "row", justifyContent: "space-between", marginBottom: 24 },
        props: {},
        children: ["act_send", "act_request", "act_pay", "act_cards"]
      },
      act_send: {
        id: "act_send",
        type: "View",
        name: "ActionSend",
        parentId: "actions_row",
        styles: { alignItems: "center", flex: 1 },
        props: {},
        children: ["send_icn", "send_lbl"]
      },
      send_icn: {
        id: "send_icn",
        type: "Icon",
        name: "SendIcon",
        parentId: "act_send",
        styles: { backgroundColor: "#FFFFFF", padding: 14, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: "#E2E8F0" },
        props: { iconName: "Smartphone", iconSize: 22, iconColor: "#6366F1" },
        actions: { onPress: { type: "alert", value: "Transfer Funds initiated" } }
      },
      send_lbl: {
        id: "send_lbl",
        type: "Text",
        name: "SendLabel",
        parentId: "act_send",
        styles: { fontSize: 12, fontWeight: "500", color: "#1E293B" },
        props: { text: "Send" }
      },
      act_request: {
        id: "act_request",
        type: "View",
        name: "ActionRequest",
        parentId: "actions_row",
        styles: { alignItems: "center", flex: 1 },
        props: {},
        children: ["req_icn", "req_lbl"]
      },
      req_icn: {
        id: "req_icn",
        type: "Icon",
        name: "RequestIcon",
        parentId: "act_request",
        styles: { backgroundColor: "#FFFFFF", padding: 14, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: "#E2E8F0" },
        props: { iconName: "Plus", iconSize: 22, iconColor: "#10B981" },
        actions: { onPress: { type: "alert", value: "Request Payment initiated" } }
      },
      req_lbl: {
        id: "req_lbl",
        type: "Text",
        name: "RequestLabel",
        parentId: "act_request",
        styles: { fontSize: 12, fontWeight: "500", color: "#1E293B" },
        props: { text: "Receive" }
      },
      act_pay: {
        id: "act_pay",
        type: "View",
        name: "ActionPay",
        parentId: "actions_row",
        styles: { alignItems: "center", flex: 1 },
        props: {},
        children: ["pay_icn", "pay_lbl"]
      },
      pay_icn: {
        id: "pay_icn",
        type: "Icon",
        name: "PayIcon",
        parentId: "act_pay",
        styles: { backgroundColor: "#FFFFFF", padding: 14, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: "#E2E8F0" },
        props: { iconName: "Sliders", iconSize: 22, iconColor: "#F59E0B" },
        actions: { onPress: { type: "alert", value: "Utility bill payments open" } }
      },
      pay_lbl: {
        id: "pay_lbl",
        type: "Text",
        name: "PayLabel",
        parentId: "act_pay",
        styles: { fontSize: 12, fontWeight: "500", color: "#1E293B" },
        props: { text: "Bills" }
      },
      act_cards: {
        id: "act_cards",
        type: "View",
        name: "ActionCards",
        parentId: "actions_row",
        styles: { alignItems: "center", flex: 1 },
        props: {},
        children: ["cards_icn", "cards_lbl"]
      },
      cards_icn: {
        id: "cards_icn",
        type: "Icon",
        name: "CardsIcon",
        parentId: "act_cards",
        styles: { backgroundColor: "#FFFFFF", padding: 14, borderRadius: 16, marginBottom: 8, borderWidth: 1, borderColor: "#E2E8F0" },
        props: { iconName: "Lock", iconSize: 22, iconColor: "#EF4444" },
        actions: { onPress: { type: "alert", value: "Card vault opened" } }
      },
      cards_lbl: {
        id: "cards_lbl",
        type: "Text",
        name: "CardsLabel",
        parentId: "act_cards",
        styles: { fontSize: 12, fontWeight: "500", color: "#1E293B" },
        props: { text: "Cards" }
      },
      transactions_title: {
        id: "transactions_title",
        type: "Heading",
        name: "TxTitle",
        parentId: "scroll_content",
        styles: { fontSize: 18, fontWeight: "bold", color: "#1E293B", marginBottom: 14 },
        props: { text: "Recent Activity" }
      },
      tx_list: {
        id: "tx_list",
        type: "View",
        name: "TxList",
        parentId: "scroll_content",
        styles: { gap: 10, marginBottom: 30 },
        props: {},
        children: ["tx_item_1", "tx_item_2", "tx_item_3"]
      },
      tx_item_1: {
        id: "tx_item_1",
        type: "ListItem",
        name: "TxItem1",
        parentId: "tx_list",
        styles: { backgroundColor: "#FFFFFF", borderRadius: 12, borderWidth: 1, borderColor: "#F1F5F9" },
        props: { text: "Figma Pro Subscription", placeholder: "-$15.00 • Software" }
      },
      tx_item_2: {
        id: "tx_item_2",
        type: "ListItem",
        name: "TxItem2",
        parentId: "tx_list",
        styles: { backgroundColor: "#FFFFFF", borderRadius: 12, borderWidth: 1, borderColor: "#F1F5F9" },
        props: { text: "Salary Deposit Stripe", placeholder: "+$3,450.00 • Income" }
      },
      tx_item_3: {
        id: "tx_item_3",
        type: "ListItem",
        name: "TxItem3",
        parentId: "tx_list",
        styles: { backgroundColor: "#FFFFFF", borderRadius: 12, borderWidth: 1, borderColor: "#F1F5F9" },
        props: { text: "Whole Foods Market", placeholder: "-$64.30 • Groceries" }
      },
      nav_tab_bar: {
        id: "nav_tab_bar",
        type: "TabBar",
        name: "BottomNav",
        parentId: "root",
        styles: {},
        props: {}
      }
    }
  }
};

// Module-level utility helpers to satisfy React render-purity rules
function generateTimestampId(prefix: string): string {
  return `${prefix}_${Date.now()}`;
}

function generateShortTimestampId(prefix: string): string {
  return `${prefix}_${Date.now().toString().slice(-4)}`;
}

interface DeviceConfig {
  id: string;
  name: string;
  width: number;
  height: number;
  borderRadius: string;
  borderWidth: string;
  hasNotch: boolean;
  notchType: "island" | "punch-hole" | "none";
  hasHomeBar: boolean;
  type: "mobile" | "tablet";
}

const DEVICES: DeviceConfig[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    width: 393,
    height: 852,
    borderRadius: "rounded-[48px]",
    borderWidth: "border-[8px]",
    hasNotch: true,
    notchType: "island",
    hasHomeBar: true,
    type: "mobile"
  },
  {
    id: "iphone-se",
    name: "iPhone SE",
    width: 375,
    height: 667,
    borderRadius: "rounded-[32px]",
    borderWidth: "border-[6px]",
    hasNotch: false,
    notchType: "none",
    hasHomeBar: false,
    type: "mobile"
  },
  {
    id: "pixel-8",
    name: "Google Pixel 8",
    width: 412,
    height: 892,
    borderRadius: "rounded-[40px]",
    borderWidth: "border-[8px]",
    hasNotch: true,
    notchType: "punch-hole",
    hasHomeBar: true,
    type: "mobile"
  },
  {
    id: "s24-ultra",
    name: "Galaxy S24 Ultra",
    width: 412,
    height: 900,
    borderRadius: "rounded-[24px]",
    borderWidth: "border-[7px]",
    hasNotch: true,
    notchType: "punch-hole",
    hasHomeBar: true,
    type: "mobile"
  },
  {
    id: "ipad-mini",
    name: "iPad Mini",
    width: 580,
    height: 820,
    borderRadius: "rounded-[32px]",
    borderWidth: "border-[12px]",
    hasNotch: false,
    notchType: "none",
    hasHomeBar: true,
    type: "tablet"
  },
  {
    id: "ipad-pro",
    name: "iPad Pro 11\"",
    width: 720,
    height: 980,
    borderRadius: "rounded-[36px]",
    borderWidth: "border-[14px]",
    hasNotch: false,
    notchType: "none",
    hasHomeBar: true,
    type: "tablet"
  },
  {
    id: "custom",
    name: "Custom Device",
    width: 375,
    height: 800,
    borderRadius: "rounded-[28px]",
    borderWidth: "border-[6px]",
    hasNotch: false,
    notchType: "none",
    hasHomeBar: true,
    type: "mobile"
  }
];

// --- Main Builder Component ---
export default function BuilderPage() {
  // Screens & Projects Configuration
  const [screens, setScreens] = useState<Record<string, Screen>>({
    Login: {
      id: "Login",
      name: "Login Screen",
      components: JSON.parse(JSON.stringify(TEMPLATES.Login.components)),
      rootComponentId: "root",
      states: JSON.parse(JSON.stringify(TEMPLATES.Login.states))
    },
    Dashboard: {
      id: "Dashboard",
      name: "Main Dashboard",
      components: JSON.parse(JSON.stringify(TEMPLATES.Dashboard.components)),
      rootComponentId: "root",
      states: JSON.parse(JSON.stringify(TEMPLATES.Dashboard.states))
    }
  });

  const [activeScreenId, setActiveScreenId] = useState<string>("Login");
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>("iphone-15-pro");
  const [isDeviceDropdownOpen, setIsDeviceDropdownOpen] = useState<boolean>(false);
  const [customWidth, setCustomWidth] = useState<number>(393);
  const [customHeight, setCustomHeight] = useState<number>(852);
  const [editingScreenId, setEditingScreenId] = useState<string | null>(null);
  const [editingScreenName, setEditingScreenName] = useState<string>("");

  const [panelPos, setPanelPos] = useState({ x: 24, y: 80 });
  const [isDraggingPanel, setIsDraggingPanel] = useState(false);
  const dragStartOffset = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (!target.closest(".drag-handle")) return;

    setIsDraggingPanel(true);
    dragStartOffset.current = {
      x: e.clientX - panelPos.x,
      y: e.clientY - panelPos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingPanel) return;
    let nextX = e.clientX - dragStartOffset.current.x;
    let nextY = e.clientY - dragStartOffset.current.y;
    
    // Constraint bounds relative to screen size
    nextX = Math.max(10, Math.min(nextX, 1200));
    nextY = Math.max(10, Math.min(nextY, 1400));
    
    setPanelPos({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDraggingPanel(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  // Left Sidebar Panel Tabs & Accordion States
  const [leftTab, setLeftTab] = useState<"screens" | "elements" | "outline">("screens");
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    screens: true,
    templates: true,
    elements: true,
    outline: true,
    custom_components: true
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Modern Dialog Modal States (for Iframe compatibility)
  const [isCreateScreenOpen, setIsCreateScreenOpen] = useState(false);
  const [newScreenName, setNewScreenName] = useState("");

  const [isAddStateOpen, setIsAddStateOpen] = useState(false);
  const [newStateName, setNewStateName] = useState("");
  const [newStateType, setNewStateType] = useState<"string" | "boolean" | "number">("string");

  const [deleteScreenTarget, setDeleteScreenTarget] = useState<string | null>(null);

  // Builder Settings & Workspace Stats
  const [viewMode, setViewMode] = useState<"design" | "play">("design");
  const [activeTab, setActiveTab] = useState<"styles" | "props" | "interactions" | "state" | "ai" | "code">("styles");
  const [exportFramework, setExportFramework] = useState<"stylesheet" | "tailwind">("stylesheet");
  const [exportScope, setExportScope] = useState<"modular" | "full">("modular");

  // Dynamic Simulator State (Live Interactive Simulator)
  const [simulatorStateValues, setSimulatorStateValues] = useState<Record<string, any>>({});

  // AI Copilot State
  const [aiPrompt, setAiPrompt] = useState<string>("");
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [selectedAiModel, setSelectedAiModel] = useState<string>("gemini-3.5-flash");

  // Custom Components State
  interface SavedCustomComponent {
    id: string;
    name: string;
    rootType: string;
    components: ComponentNode[];
  }
  const [savedCustomComponents, setSavedCustomComponents] = useState<SavedCustomComponent[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("saved_custom_components");
        if (saved) {
          return JSON.parse(saved);
        }
      } catch (err) {
        console.error("Failed to load saved custom components:", err);
      }
    }
    return [];
  });

  const saveCustomComponentsToStorage = (comps: SavedCustomComponent[]) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("saved_custom_components", JSON.stringify(comps));
      } catch (err) {
        console.error("Failed to save custom components:", err);
      }
    }
  };

  // Helper to recursively fetch component subtree
  const getComponentSubtree = (componentId: string, comps: Record<string, ComponentNode>): ComponentNode[] => {
    const node = comps[componentId];
    if (!node) return [];
    let subtree = [node];
    if (node.children) {
      node.children.forEach(childId => {
        subtree = [...subtree, ...getComponentSubtree(childId, comps)];
      });
    }
    return subtree;
  };

  // Save selected element as custom component
  const handleSaveAsCustomComponent = () => {
    if (!selectedComponentId) {
      alert("Please select a component in the design area first.");
      return;
    }

    const node = activeScreen.components[selectedComponentId];
    if (!node) return;

    if (node.id === "root") {
      alert("Saving the root screen component as a custom component is not allowed. Please select a child element.");
      return;
    }

    const compName = prompt("Enter a name for this custom component:", node.name || "My Custom Component");
    if (!compName) return;

    const subtreeComponents = getComponentSubtree(selectedComponentId, activeScreen.components);

    const newCustomComp: SavedCustomComponent = {
      id: generateTimestampId("custom"),
      name: compName,
      rootType: node.type,
      components: subtreeComponents
    };

    const updated = [...savedCustomComponents, newCustomComp];
    setSavedCustomComponents(updated);
    saveCustomComponentsToStorage(updated);
    alert(`Successfully saved "${compName}" to your Custom Components Library!`);
  };

  const handleDeleteCustomComponent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this custom component from your library?")) return;
    const updated = savedCustomComponents.filter(c => c.id !== id);
    setSavedCustomComponents(updated);
    saveCustomComponentsToStorage(updated);
  };

  const handleAddCustomComponent = (customComp: SavedCustomComponent) => {
    if (!selectedComponentId) {
      alert("Please select a parent component in the design area first.");
      return;
    }
    const parentNode = activeScreen.components[selectedComponentId];
    if (!parentNode) return;

    const parentCanHaveChildren = ["SafeAreaView", "ScrollView", "View", "Card", "root"].includes(parentNode.type) || parentNode.id === "root";
    if (!parentCanHaveChildren) {
      alert("Selected component cannot have children! Please select a Container component (View, Card, etc.).");
      return;
    }

    // Map old component IDs to new unique component IDs to avoid collisions
    const idMap: Record<string, string> = {};
    customComp.components.forEach((node) => {
      const suffix = Date.now().toString().slice(-4) + "_" + Math.floor(Math.random() * 100);
      idMap[node.id] = `${node.type.toLowerCase()}_cust_${suffix}`;
    });

    // Find the root of the custom component tree
    const savedIds = customComp.components.map(n => n.id);
    const rootNodeInSubtree = customComp.components.find(n => !n.parentId || !savedIds.includes(n.parentId));
    if (!rootNodeInSubtree) {
      alert("Invalid saved component structure.");
      return;
    }

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      customComp.components.forEach((node) => {
        const newId = idMap[node.id];
        const isRoot = node.id === rootNodeInSubtree.id;
        
        const clonedNode: ComponentNode = {
          ...node,
          id: newId,
          parentId: isRoot ? selectedComponentId : (node.parentId ? idMap[node.parentId] : selectedComponentId),
          children: node.children ? node.children.map(cid => idMap[cid]).filter(Boolean) : []
        };

        currentScreen.components[newId] = clonedNode;
      });

      const newSubtreeRootId = idMap[rootNodeInSubtree.id];
      const parentComponent = currentScreen.components[selectedComponentId];
      parentComponent.children = [...(parentComponent.children || []), newSubtreeRootId];

      return updatedScreens;
    });

    alert(`Inserted custom component "${customComp.name}" into selected parent!`);
  };

  // Drag and Drop States
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  // Searchable Icons list
  const [iconSearchQuery, setIconSearchQuery] = useState("");
  const ICON_LIST = [
    "Smartphone", "Lock", "User", "Heart", "MessageSquare", "Search", "Check", "Plus", "Trash2",
    "ArrowLeft", "Sliders", "Settings", "Grid", "ChevronRight", "Info", "HelpCircle", "FileCode",
    "Bell", "CreditCard", "Home", "Compass", "ShoppingBag", "Menu", "MoreVertical", "MapPin",
    "Calendar", "Mail", "Phone", "Star", "Camera", "Share2", "LogOut", "Cloud", "Activity"
  ];

  // Load / Save features (from browser LocalStorage)
  const handleSaveProject = () => {
    localStorage.setItem("react_native_ui_designer_project", JSON.stringify(screens));
    alert("Project saved successfully to browser storage!");
  };

  const handleLoadProject = () => {
    const saved = localStorage.getItem("react_native_ui_designer_project");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setScreens(parsed);
        const keys = Object.keys(parsed);
        if (keys.length > 0) {
          setActiveScreenId(keys[0]);
        }
        alert("Project loaded successfully!");
      } catch (err) {
        alert("Error loading saved project!");
      }
    } else {
      alert("No saved project found!");
    }
  };

  const activeScreen = screens[activeScreenId] || Object.values(screens)[0];

  // Component manipulation helpers
  const handleSelectComponent = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setSelectedComponentId(id);
  };

  const handleUpdateComponentStyle = (property: string, value: any) => {
    if (!selectedComponentId) return;

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (currentScreen && currentScreen.components[selectedComponentId]) {
        currentScreen.components[selectedComponentId].styles = {
          ...currentScreen.components[selectedComponentId].styles,
          [property]: value
        };
      }
      return updatedScreens;
    });
  };

  const handleUpdateComponentProp = (property: string, value: any) => {
    if (!selectedComponentId) return;

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (currentScreen && currentScreen.components[selectedComponentId]) {
        currentScreen.components[selectedComponentId].props = {
          ...currentScreen.components[selectedComponentId].props,
          [property]: value
        };
      }
      return updatedScreens;
    });
  };

  const handleUpdateComponentAction = (actionType: string, payload: any) => {
    if (!selectedComponentId) return;

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (currentScreen && currentScreen.components[selectedComponentId]) {
        currentScreen.components[selectedComponentId].actions = {
          ...currentScreen.components[selectedComponentId].actions,
          [actionType]: payload
        };
      }
      return updatedScreens;
    });
  };

  // Add Component Dialog & Handler
  const handleAddComponent = (type: ComponentNode["type"], customStyles?: Record<string, any>) => {
    const newId = `${type.toLowerCase()}_${Date.now().toString().slice(-4)}`;
    const defaultStyles: Record<string, any> = {};
    const defaultProps: Record<string, any> = {};

    switch (type) {
      case "Text":
        defaultStyles.fontSize = 14;
        defaultStyles.color = "#1F2937";
        defaultProps.text = "New paragraph text";
        break;
      case "Heading":
        defaultStyles.fontSize = 20;
        defaultStyles.fontWeight = "bold";
        defaultStyles.color = "#111827";
        defaultProps.text = "Headline Title";
        break;
      case "Button":
        defaultStyles.backgroundColor = "#3B82F6";
        defaultStyles.paddingTop = 12;
        defaultStyles.paddingBottom = 12;
        defaultStyles.paddingLeft = 16;
        defaultStyles.paddingRight = 16;
        defaultStyles.borderRadius = 8;
        defaultStyles.alignItems = "center";
        defaultProps.text = "Click Me";
        break;
      case "TextInput":
        defaultStyles.backgroundColor = "#FFFFFF";
        defaultStyles.borderWidth = 1;
        defaultStyles.borderColor = "#D1D5DB";
        defaultStyles.borderRadius = 8;
        defaultStyles.paddingTop = 10;
        defaultStyles.paddingBottom = 10;
        defaultStyles.paddingLeft = 14;
        defaultStyles.paddingRight = 14;
        defaultProps.placeholder = "Enter text...";
        break;
      case "Switch":
        defaultStyles.alignSelf = "flex-start";
        break;
      case "Image":
        defaultStyles.width = 200;
        defaultStyles.height = 150;
        defaultStyles.borderRadius = 8;
        defaultProps.imageUrl = "https://picsum.photos/seed/image1/400/300";
        break;
      case "Icon":
        defaultProps.iconName = "Smartphone";
        defaultProps.iconSize = 24;
        defaultProps.iconColor = "#3B82F6";
        break;
      case "Card":
        defaultStyles.backgroundColor = "#FFFFFF";
        defaultStyles.borderRadius = 12;
        defaultStyles.paddingTop = 16;
        defaultStyles.paddingBottom = 16;
        defaultStyles.paddingLeft = 16;
        defaultStyles.paddingRight = 16;
        defaultStyles.borderWidth = 1;
        defaultStyles.borderColor = "#E5E7EB";
        break;
      case "View":
        defaultStyles.paddingTop = 12;
        defaultStyles.paddingBottom = 12;
        break;
      case "ListItem":
        defaultStyles.backgroundColor = "#FFFFFF";
        defaultStyles.paddingTop = 14;
        defaultStyles.paddingBottom = 14;
        defaultStyles.paddingLeft = 16;
        defaultStyles.paddingRight = 16;
        defaultProps.text = "List Item Title";
        defaultProps.placeholder = "Subtitle detail";
        break;
      case "Header":
        defaultStyles.backgroundColor = "#FFFFFF";
        defaultProps.text = "Navigation Title";
        break;
    }

    if (customStyles) {
      Object.assign(defaultStyles, customStyles);
    }

    const newComponent: ComponentNode = {
      id: newId,
      type,
      name: `${type}${newId.split("_")[1]}`,
      styles: defaultStyles,
      props: defaultProps,
      children: []
    };

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      // Determine parent
      let targetParentId = selectedComponentId || "root";
      const parentNode = currentScreen.components[targetParentId];

      // If chosen parent cannot accept children, traverse up to find parent or fallback to root
      if (
        parentNode &&
        !["View", "ScrollView", "SafeAreaView", "Card", "root"].includes(parentNode.type) &&
        targetParentId !== "root"
      ) {
        targetParentId = parentNode.parentId || "root";
      }

      newComponent.parentId = targetParentId;
      currentScreen.components[newId] = newComponent;

      const updatedParent = currentScreen.components[targetParentId];
      if (updatedParent) {
        updatedParent.children = [...(updatedParent.children || []), newId];
      }

      return updatedScreens;
    });

    setSelectedComponentId(newId);
  };

  // Delete Component Handler (recursively removes children)
  const handleDeleteComponent = (idToDelete: string) => {
    if (idToDelete === "root") {
      alert("Cannot delete the root workspace container!");
      return;
    }

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      const deleteRecursive = (id: string) => {
        const comp = currentScreen.components[id];
        if (comp && comp.children) {
          comp.children.forEach((childId) => deleteRecursive(childId));
        }
        delete currentScreen.components[id];
      };

      // Remove from parent's children array
      const parentId = currentScreen.components[idToDelete]?.parentId;
      if (parentId && currentScreen.components[parentId]) {
        currentScreen.components[parentId].children = currentScreen.components[parentId].children?.filter(
          (cId) => cId !== idToDelete
        );
      }

      deleteRecursive(idToDelete);
      return updatedScreens;
    });

    setSelectedComponentId(null);
  };

  // Duplicate Component Handler
  const handleDuplicateComponent = (idToDuplicate: string) => {
    if (idToDuplicate === "root") return;

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      const sourceComp = currentScreen.components[idToDuplicate];
      if (!sourceComp) return prev;

      const duplicateRecursive = (origId: string, newParentId?: string): string => {
        const orig = currentScreen.components[origId];
        const newId = `${orig.type.toLowerCase()}_${Date.now().toString().slice(-4)}_${Math.floor(
          Math.random() * 10
        )}`;

        const duplicatedNode: ComponentNode = {
          ...JSON.parse(JSON.stringify(orig)),
          id: newId,
          name: `${orig.name}_copy`,
          parentId: newParentId,
          children: []
        };

        currentScreen.components[newId] = duplicatedNode;

        if (orig.children) {
          duplicatedNode.children = orig.children.map((childId) => duplicateRecursive(childId, newId));
        }

        return newId;
      };

      const newId = duplicateRecursive(idToDuplicate, sourceComp.parentId);

      // Append copy ID to parent children list
      const parentId = sourceComp.parentId;
      if (parentId && currentScreen.components[parentId]) {
        const parentNode = currentScreen.components[parentId];
        const index = parentNode.children?.indexOf(idToDuplicate) ?? -1;
        if (index !== -1 && parentNode.children) {
          const updatedChildren = [...parentNode.children];
          updatedChildren.splice(index + 1, 0, newId);
          parentNode.children = updatedChildren;
        } else {
          parentNode.children = [...(parentNode.children || []), newId];
        }
      }

      return updatedScreens;
    });
  };

  // Move component layout index ordering
  const handleMoveComponent = (direction: "up" | "down") => {
    if (!selectedComponentId || selectedComponentId === "root") return;

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      const comp = currentScreen.components[selectedComponentId];
      if (!comp || !comp.parentId) return prev;

      const parent = currentScreen.components[comp.parentId];
      if (!parent || !parent.children) return prev;

      const index = parent.children.indexOf(selectedComponentId);
      if (index === -1) return prev;

      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= parent.children.length) return prev;

      const updatedChildren = [...parent.children];
      // Swap elements
      updatedChildren[index] = updatedChildren[newIndex];
      updatedChildren[newIndex] = selectedComponentId;

      parent.children = updatedChildren;
      return updatedScreens;
    });
  };

  // HTML5 Drag and Drop event handlers for visual reordering and nesting
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.stopPropagation();
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (dragOverId !== targetId) {
      setDragOverId(targetId);
    }
  };

  const handleDragLeave = (e: React.DragEvent, targetId: string) => {
    e.stopPropagation();
    if (dragOverId === targetId) {
      setDragOverId(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOverId(null);

    const draggedId = e.dataTransfer.getData("text/plain");
    if (!draggedId || draggedId === targetId) return;

    // Prevent cyclic containment (dragging a parent inside its descendant)
    const isDescendant = (parent: string, child: string): boolean => {
      let current = activeScreen.components[child];
      while (current && current.parentId) {
        if (current.parentId === parent) return true;
        current = activeScreen.components[current.parentId];
      }
      return false;
    };

    if (isDescendant(draggedId, targetId)) {
      alert("Cannot place a layout container inside its own children!");
      return;
    }

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      const comp = currentScreen.components[draggedId];
      const targetComp = currentScreen.components[targetId];
      if (!comp || !targetComp) return prev;

      // Remove component from its old parent's children
      const oldParentId = comp.parentId;
      if (oldParentId && currentScreen.components[oldParentId]) {
        const oldParent = currentScreen.components[oldParentId];
        oldParent.children = oldParent.children?.filter((id) => id !== draggedId) || [];
      }

      const isTargetContainer = ["SafeAreaView", "ScrollView", "View", "Card", "root"].includes(targetComp.type);
      
      if (isTargetContainer) {
        // Drop inside container as a child
        comp.parentId = targetId;
        targetComp.children = [...(targetComp.children || []), draggedId];
      } else {
        // Drop next to the target element (sibling)
        const parentId = targetComp.parentId || "root";
        comp.parentId = parentId;
        const parentComp = currentScreen.components[parentId];
        if (parentComp && parentComp.children) {
          const targetIndex = parentComp.children.indexOf(targetId);
          const newChildren = [...parentComp.children];
          if (targetIndex !== -1) {
            newChildren.splice(targetIndex + 1, 0, draggedId);
          } else {
            newChildren.push(draggedId);
          }
          parentComp.children = newChildren;
        }
      }

      return updatedScreens;
    });
  };

  // Screen creation and deletion
  const handleCreateScreen = () => {
    setIsCreateScreenOpen(true);
    setNewScreenName("");
  };

  const handleCreateScreenSubmit = (screenName: string) => {
    if (!screenName || !screenName.trim()) return;
    const cleanName = screenName.trim();
    const screenId = cleanName.replace(/\s+/g, "");
    if (screens[screenId]) {
      alert("A screen with this identifier already exists!");
      return;
    }

    setScreens((prev) => ({
      ...prev,
      [screenId]: {
        id: screenId,
        name: cleanName,
        states: [],
        rootComponentId: "root",
        components: {
          root: {
            id: "root",
            type: "SafeAreaView",
            name: `${screenId}Root`,
            styles: { flex: 1, backgroundColor: "#F9FAFB", paddingLeft: 16, paddingRight: 16, paddingTop: 20 },
            props: {},
            children: ["title_placeholder"]
          },
          title_placeholder: {
            id: "title_placeholder",
            type: "Heading",
            name: "PlaceholderTitle",
            parentId: "root",
            styles: { fontSize: 24, fontWeight: "bold", color: "#111827", marginBottom: 12 },
            props: { text: cleanName }
          }
        }
      }
    }));

    setActiveScreenId(screenId);
    setSelectedComponentId(null);
    setIsCreateScreenOpen(false);
    setNewScreenName("");
  };

  const handleDeleteScreen = (screenId: string) => {
    if (Object.keys(screens).length <= 1) {
      alert("Your mobile app project must contain at least one screen layout!");
      return;
    }
    setDeleteScreenTarget(screenId);
  };

  const confirmDeleteScreen = (screenId: string) => {
    setScreens((prev) => {
      const copy = { ...prev };
      delete copy[screenId];
      return copy;
    });
    setSelectedComponentId(null);
    // Fallback to first available screen
    const remaining = Object.keys(screens).filter((k) => k !== screenId);
    setActiveScreenId(remaining[0]);
    setDeleteScreenTarget(null);
  };

  const handleRenameScreenName = (screenId: string, newName: string) => {
    if (!newName || !newName.trim()) {
      setEditingScreenId(null);
      return;
    }
    setScreens((prev) => {
      const copy = { ...prev };
      if (copy[screenId]) {
        copy[screenId] = {
          ...copy[screenId],
          name: newName.trim()
        };
      }
      return copy;
    });
    setEditingScreenId(null);
  };

  // Custom State Manager operations
  const handleAddStateVariable = () => {
    setIsAddStateOpen(true);
    setNewStateName("");
    setNewStateType("string");
  };

  const handleAddStateSubmit = (name: string, type: "string" | "boolean" | "number") => {
    if (!name || !name.trim()) return;
    const cleanName = name.trim().replace(/[^a-zA-Z0-9_]/g, "");
    if (!cleanName) return;

    const exists = activeScreen.states.some((st) => st.name === cleanName);
    if (exists) {
      alert("State variable already exists on this screen!");
      return;
    }

    let defaultValue: any = "";
    if (type === "boolean") defaultValue = false;
    if (type === "number") defaultValue = 0;

    setScreens((prev) => {
      const updated = { ...prev };
      const scr = updated[activeScreenId];
      if (scr) {
        scr.states = [...scr.states, { name: cleanName, type, defaultValue }];
      }
      return updated;
    });

    setIsAddStateOpen(false);
    setNewStateName("");
  };

  const handleDeleteStateVariable = (varName: string) => {
    setScreens((prev) => {
      const updated = { ...prev };
      const scr = updated[activeScreenId];
      if (scr) {
        scr.states = scr.states.filter((st) => st.name !== varName);
      }
      return updated;
    });
  };

  // AI Copilot Integration handler
  const handleAiTrigger = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiGenerating(true);
    setAiError(null);

    try {
      const response = await fetch("/api/generate-ui", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          action: activeTab === "ai" && selectedComponentId ? "edit_component" : "generate_screen",
          selectedComponentId,
          selectedComponentType: selectedComponentId ? activeScreen.components[selectedComponentId]?.type : undefined,
          model: selectedAiModel
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || data.details || "Failed to parse AI layout response.");
      }

      if (selectedComponentId && activeTab === "ai") {
        // AI component edit
        const { styles, props } = data.data;
        setScreens((prev) => {
          const updated = { ...prev };
          const scr = updated[activeScreenId];
          if (scr && scr.components[selectedComponentId]) {
            scr.components[selectedComponentId].styles = {
              ...scr.components[selectedComponentId].styles,
              ...styles
            };
            scr.components[selectedComponentId].props = {
              ...scr.components[selectedComponentId].props,
              ...props
            };
          }
          return updated;
        });
        alert("Component styled via AI Copilot!");
      } else {
        // AI screen generation
        const { states, components } = data.data;

        let normalizedComponents = { ...components };

        // 1. Check if we actually got components. If empty or invalid, throw error
        if (!normalizedComponents || Object.keys(normalizedComponents).length === 0) {
          throw new Error("AI returned an empty set of components. Please try a different prompt.");
        }

        // 2. Ensure each component has styles, props, and children defined safely
        Object.keys(normalizedComponents).forEach((key) => {
          const comp = normalizedComponents[key];
          if (!comp.styles) comp.styles = {};
          if (!comp.props) comp.props = {};
          if (!comp.children) comp.children = [];
          // Filter to make sure children contains unique, valid string IDs
          comp.children = Array.from(new Set(comp.children)).filter((childId) => typeof childId === "string");
        });

        // 3. Find and Rename the root component to "root" if it isn't named "root"
        if (!normalizedComponents["root"]) {
          const keys = Object.keys(normalizedComponents);
          // Find component with no parentId, or parentId not present in the record
          let rootKey = keys.find((k) => {
            const parentId = normalizedComponents[k].parentId;
            return !parentId || !normalizedComponents[parentId];
          });

          // Fallbacks if no obvious root key is found
          if (!rootKey) {
            rootKey = keys.find((k) => ["SafeAreaView", "ScrollView", "View", "Card"].includes(normalizedComponents[k].type));
          }
          if (!rootKey) {
            rootKey = keys[0];
          }

          if (rootKey) {
            const oldRoot = normalizedComponents[rootKey];
            const rootComponent = {
              ...oldRoot,
              id: "root",
            };
            delete rootComponent.parentId; // Root component has no parentId

            // Rebuild the components record
            const rebuilt: Record<string, any> = {};
            keys.forEach((k) => {
              if (k === rootKey) {
                rebuilt["root"] = rootComponent;
              } else {
                const item = { ...normalizedComponents[k] };
                if (item.parentId === rootKey) {
                  item.parentId = "root";
                }
                rebuilt[k] = item;
              }
            });

            // Update parentId and children references in all components to "root"
            Object.keys(rebuilt).forEach((k) => {
              const item = rebuilt[k];
              if (item.children) {
                item.children = item.children.map((childId: string) => (childId === rootKey ? "root" : childId));
              }
            });

            normalizedComponents = rebuilt;
          }
        }

        // 4. Double check all children references exist. Remove child IDs that don't exist in the record.
        Object.keys(normalizedComponents).forEach((key) => {
          const comp = normalizedComponents[key];
          if (comp.children) {
            comp.children = comp.children.filter((childId: string) => {
              const childExists = !!normalizedComponents[childId];
              return childExists;
            });
          }
        });

        // 5. Hard fallback if "root" is still missing
        if (!normalizedComponents["root"]) {
          normalizedComponents["root"] = {
            id: "root",
            type: "SafeAreaView",
            name: "ScreenRoot",
            styles: { flex: 1, backgroundColor: "#F9FAFB", padding: 24, justifyContent: "center", alignItems: "center" },
            props: {},
            children: ["fallback_title", "fallback_text"]
          };
          normalizedComponents["fallback_title"] = {
            id: "fallback_title",
            type: "Heading",
            name: "FallbackTitle",
            parentId: "root",
            styles: { fontSize: 24, fontWeight: "bold", color: "#1E293B", marginBottom: 8, textAlign: "center" },
            props: { text: "AI Generation Fallback" },
            children: []
          };
          normalizedComponents["fallback_text"] = {
            id: "fallback_text",
            type: "Text",
            name: "FallbackText",
            parentId: "root",
            styles: { fontSize: 14, color: "#64748B", textAlign: "center" },
            props: { text: "The AI layout generated did not contain a root layout container, so a fallback screen was created." },
            children: []
          };
        }

        const newScreenId = generateShortTimestampId("AIScreen");
        setScreens((prev) => ({
          ...prev,
          [newScreenId]: {
            id: newScreenId,
            name: `AI generated: ${aiPrompt.slice(0, 15)}...`,
            states: states || [],
            rootComponentId: "root",
            components: normalizedComponents
          }
        }));
        setActiveScreenId(newScreenId);
        setSelectedComponentId(null);
        alert("Screen layout generated via AI Copilot!");
      }

      setAiPrompt("");
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "An error occurred with the AI model. Please verify your Gemini API key.");
    } finally {
      setIsAiGenerating(false);
    }
  };

  // Dynamic simulation interactions executor
  const executeSimulatorAction = (node: ComponentNode) => {
    if (viewMode !== "play") return;

    const action = node.actions?.onPress;
    if (!action) return;

    if (action.type === "alert") {
      let resolvedValue = action.value || "";
      // Replace dynamic bound values
      Object.keys(simulatorStateValues).forEach((key) => {
        resolvedValue = resolvedValue.replace(`{${key}}`, String(simulatorStateValues[key]));
      });
      alert(resolvedValue);
    } else if (action.type === "toggleState" && action.targetState) {
      setSimulatorStateValues((prev) => ({
        ...prev,
        [action.targetState!]: !prev[action.targetState!]
      }));
    } else if (action.type === "setState" && action.targetState) {
      setSimulatorStateValues((prev) => ({
        ...prev,
        [action.targetState!]: action.value
      }));
    } else if (action.type === "incrementState" && action.targetState) {
      setSimulatorStateValues((prev) => ({
        ...prev,
        [action.targetState!]: Number(prev[action.targetState!] || 0) + 1
      }));
    } else if (action.type === "navigate" && action.targetScreen) {
      if (screens[action.targetScreen]) {
        setActiveScreenId(action.targetScreen);
      } else {
        alert(`Navigation failed: Screen "${action.targetScreen}" does not exist!`);
      }
    }
  };

  // --- Recursive Component Simulator / Stage Renderer ---
  const renderCanvasComponent = (componentId: string): React.ReactNode => {
    const node = activeScreen.components[componentId];
    if (!node) return null;

    const isSelected = selectedComponentId === node.id;
    const canHaveChildren = ["SafeAreaView", "ScrollView", "View", "Card", "root"].includes(node.type);

    // Dynamic label resolution based on state bindings (e.g. Welcome {email || 'Guest'})
    const getResolvedText = (baseText: string) => {
      let text = baseText || "";
      activeScreen.states?.forEach((st) => {
        const val = simulatorStateValues[st.name] !== undefined ? simulatorStateValues[st.name] : st.defaultValue;
        const displayVal = val !== undefined ? String(val) : "";
        text = text.replace(`{${st.name}}`, displayVal);
      });
      return text;
    };

    // Styling generator translating design variables to native-looking web CSS
    const getComputedStyles = (): React.CSSProperties => {
      const s = node.styles || {};
      const nativeToWebMap: Record<string, any> = { ...s };

      // Map numerical parameters
      if (typeof s.width === "string") nativeToWebMap.width = s.width;
      else if (typeof s.width === "number") nativeToWebMap.width = `${s.width}px`;

      if (typeof s.height === "string") nativeToWebMap.height = s.height;
      else if (typeof s.height === "number") nativeToWebMap.height = `${s.height}px`;

      // Default containers to flexbox with column direction (matching React Native layout standards)
      if (["SafeAreaView", "ScrollView", "View", "Card", "root"].includes(node.type) || node.id === "root") {
        nativeToWebMap.display = "flex";
        if (!nativeToWebMap.flexDirection) {
          nativeToWebMap.flexDirection = "column";
        }
        
        // Ensure root layout fills the available viewport height
        if (node.id === "root" || node.id === activeScreen.rootComponentId) {
          if (!nativeToWebMap.height && !nativeToWebMap.minHeight) {
            nativeToWebMap.minHeight = "100%";
          }
          if (!nativeToWebMap.flex) {
            nativeToWebMap.flex = 1;
          }
        }

        // Ensure scroll view takes remaining space
        if (node.type === "ScrollView") {
          if (!nativeToWebMap.flex) {
            nativeToWebMap.flex = 1;
          }
        }
      }

      // Shadow translator
      if (s.elevation || s.shadowOpacity) {
        nativeToWebMap.boxShadow = "0 4px 12px rgba(15, 23, 42, 0.08)";
      }

      return nativeToWebMap;
    };

    const innerContent = (
      <>
        {node.children && Array.from(new Set(node.children)).map((childId) => renderCanvasComponent(childId))}
        {node.type === "Heading" && (
          <h2 className="text-xl font-bold leading-tight" style={{ fontSize: node.styles?.fontSize, color: node.styles?.color, textAlign: node.styles?.textAlign }}>
            {getResolvedText(node.props.text)}
          </h2>
        )}
        {node.type === "Text" && (
          <p className="text-sm leading-relaxed" style={{ fontSize: node.styles?.fontSize, color: node.styles?.color, textAlign: node.styles?.textAlign }}>
            {getResolvedText(node.props.text)}
          </p>
        )}
        {node.type === "Button" && (
          <button
            onClick={() => executeSimulatorAction(node)}
            className="w-full active:scale-98 transition-all font-semibold flex items-center justify-center cursor-pointer text-white"
            style={{
              backgroundColor: node.styles?.backgroundColor || "#3B82F6",
              borderRadius: node.styles?.borderRadius || 8,
              padding: `${node.styles?.paddingTop || 12}px ${node.styles?.paddingRight || 16}px ${node.styles?.paddingBottom || 12}px ${node.styles?.paddingLeft || 16}px`
            }}
          >
            {node.props.text}
          </button>
        )}
        {node.type === "TextInput" && (
          <input
            type={node.props.secureTextEntry ? "password" : "text"}
            placeholder={node.props.placeholder}
            value={node.props.valueBinding ? (simulatorStateValues[node.props.valueBinding] ?? activeScreen.states?.find(st => st.name === node.props.valueBinding)?.defaultValue ?? "") : ""}
            disabled={viewMode === "design"}
            onChange={(e) => {
              if (viewMode === "play" && node.props.onValueChangeStateBinding) {
                setSimulatorStateValues((prev) => ({
                  ...prev,
                  [node.props.onValueChangeStateBinding!]: e.target.value
                }));
              }
            }}
            className="w-full text-slate-800 outline-hidden focus:border-slate-400 placeholder:text-slate-400"
            style={{
              backgroundColor: node.styles?.backgroundColor || "#F8FAFC",
              borderWidth: node.styles?.borderWidth || 1,
              borderColor: node.styles?.borderColor || "#CBD5E1",
              borderRadius: node.styles?.borderRadius || 8,
              padding: `${node.styles?.paddingTop || 10}px ${node.styles?.paddingLeft || 14}px`
            }}
          />
        )}
        {node.type === "Switch" && (
          <div
            onClick={() => {
              if (viewMode === "play" && node.props.onValueChangeStateBinding) {
                setSimulatorStateValues((prev) => ({
                  ...prev,
                  [node.props.onValueChangeStateBinding!]: !prev[node.props.onValueChangeStateBinding!]
                }));
              }
            }}
            className={cn(
              "w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200",
              (node.props.valueBinding ? (simulatorStateValues[node.props.valueBinding] ?? activeScreen.states?.find(st => st.name === node.props.valueBinding)?.defaultValue ?? false) : false)
                ? "bg-emerald-500"
                : "bg-slate-300"
            )}
          >
            <div
              className={cn(
                "bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-200",
                (node.props.valueBinding ? (simulatorStateValues[node.props.valueBinding] ?? activeScreen.states?.find(st => st.name === node.props.valueBinding)?.defaultValue ?? false) : false) ? "translate-x-5" : ""
              )}
            />
          </div>
        )}
        {node.type === "Image" && (
          <img
            src={node.props.imageUrl || "https://picsum.photos/seed/placeholder/300/200"}
            alt="simulator asset"
            className="object-cover w-full h-full"
            style={{ borderRadius: node.styles?.borderRadius }}
          />
        )}
        {node.type === "Icon" && (
          <div className="flex items-center justify-center" style={{ ...getComputedStyles() }}>
            {React.createElement(
              require("lucide-react")[node.props.iconName || "Smartphone"] || Smartphone,
              {
                size: node.props.iconSize || 24,
                color: node.props.iconColor || "#3B82F6"
              }
            )}
          </div>
        )}
        {node.type === "Header" && (
          <div className="w-full flex items-center justify-between py-4 px-4 border-b border-slate-100 bg-white">
            <button className="text-slate-600 active:opacity-50">
              <ArrowLeft size={20} />
            </button>
            <span className="font-bold text-slate-800 text-base">{node.props.text || "Title"}</span>
            <button className="text-slate-600 active:opacity-50">
              <Settings size={20} />
            </button>
          </div>
        )}
        {node.type === "TabBar" && (
          <div className="absolute bottom-0 left-0 right-0 h-16 border-t border-slate-100 bg-white flex items-center justify-around px-2 shadow-xs">
            {Object.keys(screens).map((key) => (
              <button
                key={key}
                onClick={() => setActiveScreenId(key)}
                className="flex flex-col items-center justify-center text-slate-400 active:opacity-60"
              >
                <div className={cn("p-1 rounded-lg", activeScreenId === key ? "text-indigo-600" : "text-slate-400")}>
                  {key === "Login" ? <Lock size={20} /> : <Grid size={20} />}
                </div>
                <span className={cn("text-[10px] font-medium", activeScreenId === key ? "text-indigo-600" : "text-slate-400")}>
                  {screens[key].name.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>
        )}
        {node.type === "ListItem" && (
          <div className="w-full flex items-center justify-between p-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">
                {node.props.text?.charAt(0) || "I"}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-slate-800">{node.props.text}</span>
                {node.props.placeholder && <span className="text-xs text-slate-400">{node.props.placeholder}</span>}
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </div>
        )}
        {node.type === "Checkbox" && (
          <div
            onClick={() => {
              if (viewMode === "play" && node.props.onValueChangeStateBinding) {
                setSimulatorStateValues((prev) => ({
                  ...prev,
                  [node.props.onValueChangeStateBinding!]: !prev[node.props.onValueChangeStateBinding!]
                }));
              }
            }}
            className="flex items-center gap-2.5 py-1.5 cursor-pointer select-none"
          >
            <div
              className={cn(
                "w-5 h-5 rounded-md border flex items-center justify-center transition-colors duration-150",
                (node.props.valueBinding ? (simulatorStateValues[node.props.valueBinding] ?? activeScreen.states?.find(st => st.name === node.props.valueBinding)?.defaultValue ?? false) : false)
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "border-slate-300 bg-white"
              )}
            >
              {(node.props.valueBinding ? (simulatorStateValues[node.props.valueBinding] ?? activeScreen.states?.find(st => st.name === node.props.valueBinding)?.defaultValue ?? false) : false) && (
                <Check size={12} strokeWidth={3} className="text-white" />
              )}
            </div>
            <span className="text-sm font-medium text-slate-700">
              {getResolvedText(node.props.text || "Check Option")}
            </span>
          </div>
        )}
        {node.type === "FAB" && (
          <button
            onClick={() => executeSimulatorAction(node)}
            className="absolute bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 active:scale-95 shadow-lg flex items-center justify-center text-white cursor-pointer transition-all z-30 border border-blue-500/30"
          >
            {React.createElement(
              require("lucide-react")[node.props.iconName || "Plus"] || Plus,
              {
                size: node.props.iconSize || 24,
                color: node.props.iconColor || "#FFFFFF"
              }
            )}
          </button>
        )}
        {node.type === "Chart" && (
          <div className="w-full bg-[#18181B] border border-[#27272A] rounded-2xl p-4 flex flex-col font-sans select-none overflow-hidden my-2 shadow-xs">
            {/* Title / Header */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                  {node.props.chartSubtitle || "Activity Representation"}
                </span>
                <h3 className="text-sm font-bold text-gray-100">
                  {node.props.chartTitle || "Visual Performance Analytics"}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] bg-[#27272A] px-2 py-0.5 rounded-full text-blue-400 font-mono border border-[#3F3F46]">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                Live
              </div>
            </div>

            {/* Simulated Chart Graphics */}
            <div className="h-32 w-full flex items-end gap-2.5 pt-4 pb-1 relative">
              {/* Y-Axis lines */}
              <div className="absolute inset-x-0 top-4 border-t border-neutral-800/40 border-dashed" />
              <div className="absolute inset-x-0 top-16 border-t border-neutral-800/40 border-dashed" />
              <div className="absolute inset-x-0 top-28 border-t border-neutral-800/40 border-dashed" />

              {/* Data Bars */}
              {(node.props.chartData || [
                { label: "Mon", value: 45 },
                { label: "Tue", value: 85 },
                { label: "Wed", value: 55 },
                { label: "Thu", value: 95 },
                { label: "Fri", value: 70 },
                { label: "Sat", value: 35 },
                { label: "Sun", value: 60 }
              ]).map((item: any, idx: number) => {
                const heightPercent = `${Math.min(100, Math.max(10, item.value))}%`;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer relative z-10">
                    {/* Tooltip on hover */}
                    <div className="absolute -top-5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-blue-600 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-sm shadow-md pointer-events-none z-20">
                      {item.value}%
                    </div>
                    {/* Bar graphic */}
                    <div 
                      style={{ height: heightPercent }}
                      className="w-full bg-gradient-to-t from-blue-600 to-indigo-400 rounded-t-md hover:from-blue-500 hover:to-indigo-300 transition-colors duration-200 shadow-sm"
                    />
                    <span className="text-[9px] font-mono font-medium text-gray-500">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Stats Footer Summary */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-neutral-800/40 text-center">
              <div>
                <span className="text-[9px] text-gray-500 block">Peak Performance</span>
                <span className="text-xs font-mono font-bold text-gray-200">95%</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 block">Weekly Average</span>
                <span className="text-xs font-mono font-bold text-emerald-400">63.5%</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-500 block">Trend Angle</span>
                <span className="text-xs font-mono font-bold text-indigo-400">+12% ↑</span>
              </div>
            </div>
          </div>
        )}
      </>
    );

    // Render wrap container
    const classNames = cn(
      "relative transition-all duration-150",
      viewMode === "design" && "hover:outline-1 hover:outline-dashed hover:outline-blue-400 cursor-pointer",
      viewMode === "design" && isSelected && "outline-2 outline-blue-600 outline-offset-2 z-20",
      viewMode === "design" && dragOverId === node.id && "bg-blue-50/20 outline-2 outline-dashed outline-blue-500 z-30"
    );

    const inlineStyles = viewMode === "design" ? getComputedStyles() : getComputedStyles();

    if (node.type === "SafeAreaView" || node.type === "View") {
      return (
        <div
          id={node.id}
          key={node.id}
          className={classNames}
          style={{ ...inlineStyles }}
          onClick={(e) => {
            if (viewMode === "design") {
              handleSelectComponent(node.id, e);
            }
          }}
          draggable={viewMode === "design" && node.id !== "root"}
          onDragStart={(e) => handleDragStart(e, node.id)}
          onDragOver={(e) => handleDragOver(e, node.id)}
          onDragLeave={(e) => handleDragLeave(e, node.id)}
          onDrop={(e) => handleDrop(e, node.id)}
        >
          {innerContent}
        </div>
      );
    }

    if (node.type === "ScrollView") {
      return (
        <div
          id={node.id}
          key={node.id}
          className={cn(classNames, "overflow-y-auto flex-1 h-full scrollbar-none")}
          style={{ ...inlineStyles }}
          onClick={(e) => {
            if (viewMode === "design") {
              handleSelectComponent(node.id, e);
            }
          }}
          draggable={viewMode === "design" && node.id !== "root"}
          onDragStart={(e) => handleDragStart(e, node.id)}
          onDragOver={(e) => handleDragOver(e, node.id)}
          onDragLeave={(e) => handleDragLeave(e, node.id)}
          onDrop={(e) => handleDrop(e, node.id)}
        >
          {innerContent}
        </div>
      );
    }

    if (node.type === "Card") {
      return (
        <div
          id={node.id}
          key={node.id}
          className={classNames}
          style={{ ...inlineStyles }}
          onClick={(e) => {
            if (viewMode === "design") {
              handleSelectComponent(node.id, e);
            }
          }}
          draggable={viewMode === "design" && node.id !== "root"}
          onDragStart={(e) => handleDragStart(e, node.id)}
          onDragOver={(e) => handleDragOver(e, node.id)}
          onDragLeave={(e) => handleDragLeave(e, node.id)}
          onDrop={(e) => handleDrop(e, node.id)}
        >
          {innerContent}
        </div>
      );
    }

    // Leaf nodes
    return (
      <div
        id={node.id}
        key={node.id}
        className={classNames}
        style={{ ...inlineStyles }}
        onClick={(e) => {
          if (viewMode === "design") {
            handleSelectComponent(node.id, e);
          }
        }}
        draggable={viewMode === "design" && node.id !== "root"}
        onDragStart={(e) => handleDragStart(e, node.id)}
        onDragOver={(e) => handleDragOver(e, node.id)}
        onDragLeave={(e) => handleDragLeave(e, node.id)}
        onDrop={(e) => handleDrop(e, node.id)}
      >
        {innerContent}
      </div>
    );
  };

  // --- Navigator / Layer Tree Panel Helper ---
  const handleMoveSpecificComponent = (id: string, direction: "up" | "down") => {
    if (!id || id === "root") return;

    setScreens((prev) => {
      const updatedScreens = { ...prev };
      const currentScreen = updatedScreens[activeScreenId];
      if (!currentScreen) return prev;

      const comp = currentScreen.components[id];
      if (!comp || !comp.parentId) return prev;

      const parent = currentScreen.components[comp.parentId];
      if (!parent || !parent.children) return prev;

      const index = parent.children.indexOf(id);
      if (index === -1) return prev;

      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= parent.children.length) return prev;

      const updatedChildren = [...parent.children];
      // Swap elements
      updatedChildren[index] = updatedChildren[newIndex];
      updatedChildren[newIndex] = id;

      parent.children = updatedChildren;
      return updatedScreens;
    });
  };

  const renderNavigatorNode = (nodeId: string, depth: number = 0): React.ReactNode => {
    const node = activeScreen.components[nodeId];
    if (!node) return null;

    const isSelected = selectedComponentId === nodeId;
    const isDragOver = dragOverId === nodeId;

    // Get simple icon based on component type
    const getNavigatorIcon = (type: string) => {
      switch (type) {
        case "SafeAreaView":
        case "root":
          return <Smartphone size={12} className="text-blue-400" />;
        case "ScrollView":
          return <SlidersHorizontal size={12} className="text-violet-400" />;
        case "View":
          return <Layers size={12} className="text-gray-400" />;
        case "Card":
          return <Square size={12} className="text-pink-400" fill="#3A1C28" />;
        case "Heading":
        case "Text":
          return <TextIcon size={12} className="text-emerald-400" />;
        case "Button":
          return <Square size={12} className="text-amber-400" fill="#3B2E1E" />;
        case "TextInput":
          return <FileCode size={12} className="text-indigo-400" />;
        case "Switch":
        case "Checkbox":
          return <Check size={12} className="text-orange-400" />;
        case "Image":
          return <ImageIcon size={12} className="text-teal-400" />;
        case "Icon":
          return <Plus size={12} className="text-cyan-400" />;
        case "Chart":
          return <Grid size={12} className="text-red-400" />;
        default:
          return <Square size={12} className="text-gray-500" />;
      }
    };

    return (
      <div key={nodeId} className="flex flex-col w-full relative">
        {/* Item row */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            handleSelectComponent(nodeId, e);
          }}
          draggable={nodeId !== "root"}
          onDragStart={(e) => handleDragStart(e, nodeId)}
          onDragOver={(e) => handleDragOver(e, nodeId)}
          onDragLeave={(e) => handleDragLeave(e, nodeId)}
          onDrop={(e) => handleDrop(e, nodeId)}
          className={cn(
            "group flex items-center justify-between py-2 px-3 rounded-xl text-xs cursor-pointer mb-1 transition-all border select-none relative",
            isSelected
              ? "bg-[#2563EB]/15 text-blue-300 border-[#3B82F6]/40 shadow-xs"
              : "text-gray-300 hover:text-white bg-[#18181B]/40 border-transparent hover:bg-[#27272A]/40",
            isDragOver && "border-dashed border-blue-500 bg-blue-500/10"
          )}
          style={{ marginLeft: `${depth * 14}px` }}
        >
          {/* Depth guide lines */}
          {depth > 0 && (
            <div 
              className="absolute top-0 bottom-0 border-l border-[#27272A] w-[1px]" 
              style={{ left: `-${8}px` }}
            />
          )}

          <div className="flex items-center gap-2 truncate max-w-[70%]">
            {getNavigatorIcon(node.type)}
            <span className="font-semibold truncate">{node.name}</span>
            <span className="text-[8px] text-gray-500 font-mono scale-90 origin-left px-1 py-0.5 bg-[#27272A] rounded-sm font-normal uppercase tracking-wider">
              {nodeId === "root" ? "root" : node.type}
            </span>
          </div>

          {/* Action controls */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            {nodeId !== "root" && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMoveSpecificComponent(nodeId, "up");
                  }}
                  className="p-1 text-gray-400 hover:text-blue-400 hover:bg-[#27272A] rounded-md transition-colors cursor-pointer"
                  title="Move element Up"
                >
                  <ArrowUp size={11} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMoveSpecificComponent(nodeId, "down");
                  }}
                  className="p-1 text-gray-400 hover:text-blue-400 hover:bg-[#27272A] rounded-md transition-colors cursor-pointer"
                  title="Move element Down"
                >
                  <ArrowDown size={11} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteComponent(nodeId);
                  }}
                  className="p-1 text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors cursor-pointer"
                  title="Delete element"
                >
                  <Trash2 size={11} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Render children recursively */}
        {node.children && Array.from(new Set(node.children)).map((childId) => renderNavigatorNode(childId, depth + 1))}
      </div>
    );
  };

  // --- Recursive Expo / React Native Code Generator ---
  const generateComponentCode = (componentId: string, indent: string = "  "): string => {
    const node = activeScreen.components[componentId];
    if (!node) return "";

    const formatStyleValue = (key: string, val: any): string => {
      if (typeof val === "string" && !val.endsWith("%")) {
        return `'${val}'`;
      }
      return String(val);
    };

    // Styling definitions
    let styleProps = "";
    if (exportFramework === "stylesheet") {
      styleProps = `style={styles.${node.name}}`;
    } else {
      // Mapping tailwind equivalents
      const s = node.styles || {};
      const tw: string[] = [];

      if (s.flex === 1) tw.push("flex-1");
      if (s.flexDirection === "row") tw.push("flex-row");
      if (s.justifyContent === "center") tw.push("justify-center");
      if (s.justifyContent === "space-between") tw.push("justify-between");
      if (s.alignItems === "center") tw.push("items-center");

      if (s.backgroundColor === "#FFFFFF") tw.push("bg-white");
      else if (s.backgroundColor === "#F9FAFB") tw.push("bg-slate-50");
      else if (s.backgroundColor === "#6366F1") tw.push("bg-indigo-500");

      if (s.paddingTop) tw.push(`pt-[${s.paddingTop}px]`);
      if (s.paddingBottom) tw.push(`pb-[${s.paddingBottom}px]`);
      if (s.paddingLeft) tw.push(`pl-[${s.paddingLeft}px]`);
      if (s.paddingRight) tw.push(`pr-[${s.paddingRight}px]`);

      if (s.marginTop) tw.push(`mt-[${s.marginTop}px]`);
      if (s.marginBottom) tw.push(`mb-[${s.marginBottom}px]`);

      if (s.borderRadius) tw.push(`rounded-[${s.borderRadius}px]`);
      if (s.borderWidth) tw.push(`border-[${s.borderWidth}px]`);
      if (s.borderColor) tw.push(`border-[${s.borderColor}]`);

      if (s.fontSize) tw.push(`text-[${s.fontSize}px]`);
      if (s.fontWeight === "bold") tw.push("font-bold");
      if (s.color) tw.push(`text-[${s.color}]`);

      styleProps = `className="${tw.join(" ")}"`;
    }

    // Interactive Bindings
    let inputProps = "";
    if (node.type === "TextInput") {
      const binding = node.props.valueBinding;
      const onChange = node.props.onValueChangeStateBinding;
      if (binding && onChange) {
        inputProps = ` value={${binding}} onChangeText={set${onChange.charAt(0).toUpperCase() + onChange.slice(1)}}`;
      }
    } else if (node.type === "Switch") {
      const binding = node.props.valueBinding;
      const onChange = node.props.onValueChangeStateBinding;
      if (binding && onChange) {
        inputProps = ` value={${binding}} onValueChange={set${onChange.charAt(0).toUpperCase() + onChange.slice(1)}}`;
      }
    }

    // Actions press binding
    let actionProps = "";
    if (node.actions?.onPress) {
      const action = node.actions.onPress;
      if (action.type === "alert") {
        actionProps = ` onPress={() => Alert.alert('Action', '${action.value}')}`;
      } else if (action.type === "toggleState" && action.targetState) {
        actionProps = ` onPress={() => set${action.targetState.charAt(0).toUpperCase() + action.targetState.slice(1)}(prev => !prev)}`;
      } else if (action.type === "setState" && action.targetState) {
        actionProps = ` onPress={() => set${action.targetState.charAt(0).toUpperCase() + action.targetState.slice(1)}('${action.value}')}`;
      } else if (action.type === "incrementState" && action.targetState) {
        actionProps = ` onPress={() => set${action.targetState.charAt(0).toUpperCase() + action.targetState.slice(1)}(prev => prev + 1)}`;
      } else if (action.type === "navigate" && action.targetScreen) {
        actionProps = ` onPress={() => navigation.navigate('${action.targetScreen}')}`;
      }
    }

    const nextIndent = indent + "  ";
    const childrenCode = node.children
      ? Array.from(new Set(node.children)).map((childId) => generateComponentCode(childId, nextIndent)).join("")
      : "";

    switch (node.type) {
      case "SafeAreaView":
        return `\n${indent}<SafeAreaView ${styleProps}>\n${childrenCode}${indent}</SafeAreaView>`;
      case "ScrollView":
        return `\n${indent}<ScrollView ${styleProps} showsVerticalScrollIndicator={false}>\n${childrenCode}${indent}</ScrollView>`;
      case "View":
        return `\n${indent}<View ${styleProps}>\n${childrenCode}${indent}</View>`;
      case "Card":
        return `\n${indent}<View ${styleProps}>\n${childrenCode}${indent}</View>`;
      case "Text":
        return `\n${indent}<Text ${styleProps}${actionProps}>${node.props.text}</Text>`;
      case "Heading":
        return `\n${indent}<Text ${styleProps} style={{ fontWeight: 'bold' }}>${node.props.text}</Text>`;
      case "Button":
        return `\n${indent}<TouchableOpacity ${styleProps}${actionProps}>\n${nextIndent}<Text style={styles.${node.name}Text}>${node.props.text}</Text>\n${indent}</TouchableOpacity>`;
      case "TextInput":
        return `\n${indent}<TextInput\n${nextIndent}${styleProps}\n${nextIndent}placeholder="${node.props.placeholder}"\n${nextIndent}secureTextEntry={${!!node.props.secureTextEntry}}\n${nextIndent}keyboardType="${node.props.keyboardType || "default"}"${inputProps}\n${indent}/>`;
      case "Switch":
        return `\n${indent}<Switch\n${nextIndent}${styleProps}\n${nextIndent}trackColor={{ false: '#767577', true: '#81b0ff' }}\n${nextIndent}thumbColor={${node.props.valueBinding || "false"} ? '#f5dd4b' : '#f4f3f4'}${inputProps}\n${indent}/>`;
      case "Image":
        return `\n${indent}<Image source={{ uri: '${node.props.imageUrl || "https://picsum.photos/300"}' }} ${styleProps} />`;
      case "Icon":
        return `\n${indent}<Lucide.${node.props.iconName || "Smartphone"} size={${node.props.iconSize || 24}} color="${node.props.iconColor || "#3B82F6"}" />`;
      case "Header":
        return `\n${indent}<View style={styles.headerRow}>\n${nextIndent}<Text style={styles.headerTitle}>${node.props.text}</Text>\n${indent}</View>`;
      case "TabBar":
        return `\n${indent}<View style={styles.tabBar}>\n${nextIndent}<Text>Bottom Tab Bar</Text>\n${indent}</View>`;
      case "ListItem":
        return `\n${indent}<View style={styles.listItem}>\n${nextIndent}<Text style={styles.listItemTitle}>${node.props.text}</Text>\n${indent}</View>`;
      default:
        return "";
    }
  };

  // Build full file output code
  const getFullSourceCode = (): string => {
    const statesCode = activeScreen.states
      .map((st) => {
        const capital = st.name.charAt(0).toUpperCase() + st.name.slice(1);
        const defaultVal =
          st.type === "string" ? `'${st.defaultValue}'` : st.defaultValue;
        return `  const [${st.name}, set${capital}] = useState(${defaultVal});`;
      })
      .join("\n");

    const rootLayout = generateComponentCode("root", "  ");

    // StyleSheet mappings
    const stylesheets: string[] = [];
    Object.keys(activeScreen.components).forEach((key) => {
      const node = activeScreen.components[key];
      const s = node.styles || {};
      const pairs = Object.keys(s)
        .map((k) => `    ${k}: ${typeof s[k] === "string" && !s[k].endsWith("%") ? `'${s[k]}'` : s[k]},`)
        .join("\n");

      if (pairs) {
        stylesheets.push(`  ${node.name}: {\n${pairs}\n  }`);
      }
    });

    if (exportScope === "modular") {
      return `import React, { useState } from 'react';
import { 
  SafeAreaView, 
  ScrollView, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Switch, 
  Image, 
  StyleSheet, 
  Alert 
} from 'react-native';
import * as Lucide from 'lucide-react-native';

export default function ${activeScreenId}Screen({ navigation }) {
${statesCode}

  return (
    <View style={styles.container}>
      ${rootLayout.trim()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
${stylesheets.join(",\n")}
});
`;
    } else {
      // Full Expo App Structure
      return `// --- EXPO APP ENTRY (App.tsx) ---
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/stack';
import ${activeScreenId}Screen from './screens/${activeScreenId}Screen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="${activeScreenId}">
        <Stack.Screen 
          name="${activeScreenId}" 
          component={${activeScreenId}Screen} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
`;
    }
  };

  return (
    <div className="h-screen max-h-screen overflow-hidden bg-[#0A0A0A] text-[#E0E0E0] flex flex-col font-sans" id="builder_root">
      {/* Top Header / Control Hub */}
      <header className="h-16 border-b border-[#222] px-6 flex items-center justify-between bg-[#141414] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg text-white font-bold text-lg">
            RN
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-sm tracking-tight text-white flex items-center gap-2">
              React Native UI Designer
              <span className="text-[10px] bg-[#1F1F1F] text-gray-400 py-0.5 px-2 rounded-full border border-[#333] font-mono tracking-wider uppercase">Expo Router Ready</span>
            </h1>
            <span className="text-[11px] text-gray-500">Build high-performance modular React Native views</span>
          </div>
        </div>

        {/* Global actions: Mode toggle, Screens, Persistence */}
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-[#1F1F1F] border border-[#333] rounded-lg p-1">
            <button
              onClick={() => setViewMode("design")}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors",
                viewMode === "design" ? "bg-blue-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
              )}
            >
              <SlidersHorizontal size={14} />
              Design Workspace
            </button>
            <button
              onClick={() => setViewMode("play")}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors",
                viewMode === "play" ? "bg-blue-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
              )}
            >
              <Play size={14} />
              Live Play Mode
            </button>
          </div>

          <div className="h-6 w-[1px] bg-[#333]" />

          {/* Project Persistence */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveProject}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#333] hover:border-[#444] cursor-pointer bg-[#141414] text-gray-300"
            >
              Save Project
            </button>
            <button
              onClick={handleLoadProject}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#333] hover:border-[#444] cursor-pointer bg-[#141414] text-gray-300"
            >
              Load Saved
            </button>
          </div>
        </div>
      </header>

      {/* Main Designer Grid Area */}
      <div className="flex-1 grid grid-cols-12 overflow-hidden h-[calc(100vh-64px)]">
        {/* LEFT SIDEBAR: Screens, Elements, Outline tabbed and accordion panel */}
        <aside className="col-span-3 border-r border-[#222] bg-[#141414] flex flex-col h-full overflow-hidden">
          {/* Left Tabs bar */}
          <div className="grid grid-cols-3 border-b border-[#222] bg-[#141414] text-xs font-bold shrink-0">
            <button
              onClick={() => setLeftTab("screens")}
              className={cn(
                "py-3 text-center transition-all cursor-pointer border-b-2 font-semibold",
                leftTab === "screens" ? "border-blue-500 text-white" : "border-transparent text-gray-500 hover:text-gray-300"
              )}
              title="Screens panel"
            >
              Screens
            </button>
            <button
              onClick={() => setLeftTab("elements")}
              className={cn(
                "py-3 text-center transition-all cursor-pointer border-b-2 font-semibold",
                leftTab === "elements" ? "border-blue-500 text-white" : "border-transparent text-gray-500 hover:text-gray-300"
              )}
              title="Elements panel"
            >
              Elements
            </button>
            <button
              onClick={() => setLeftTab("outline")}
              className={cn(
                "py-3 text-center transition-all cursor-pointer border-b-2 font-semibold",
                leftTab === "outline" ? "border-blue-500 text-white" : "border-transparent text-gray-500 hover:text-gray-300"
              )}
              title="Outline panel"
            >
              Outline
            </button>
          </div>

          {/* Tab Content Container */}
          <div className="flex-1 overflow-y-auto flex flex-col">
            {leftTab === "screens" && (
              <>
                {/* Accordion Item: Mobile Screens */}
                <div className="flex flex-col border-b border-[#222]">
                  <div
                    onClick={() => toggleSection("screens")}
                    className="flex items-center justify-between p-4 hover:bg-[#1F1F1F]/30 transition-all cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-2">
                      <Smartphone size={14} className="text-blue-400" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Mobile Screens</span>
                      <span className="text-[9px] bg-[#1F1F1F] text-gray-400 px-1.5 py-0.5 rounded-full border border-[#333] font-mono">
                        {Object.keys(screens).length}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCreateScreen();
                        }}
                        className="p-1 rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer animate-pulse"
                        title="Create new screen"
                      >
                        <Plus size={10} />
                      </button>
                      <motion.div
                        animate={{ rotate: openSections.screens ? 180 : 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <ChevronDown size={14} className="text-gray-500" />
                      </motion.div>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {openSections.screens && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800">
                          <div className="grid grid-cols-1 gap-1.5">
                            {Object.keys(screens).map((key) => (
                              <div
                                key={key}
                                className={cn(
                                  "flex items-center justify-between p-2.5 rounded-lg border text-xs transition-all cursor-pointer select-none",
                                  activeScreenId === key
                                    ? "bg-[#1F1F1F] border-blue-500 text-white shadow-sm"
                                    : "bg-[#0A0A0A]/40 border-[#222] hover:border-blue-500/50 hover:bg-[#1F1F1F]/20 text-gray-400 hover:text-white"
                                )}
                                onClick={() => {
                                  setActiveScreenId(key);
                                  setSelectedComponentId(null);
                                }}
                                onDoubleClick={(e) => {
                                  e.stopPropagation();
                                  setEditingScreenId(key);
                                  setEditingScreenName(screens[key].name);
                                }}
                              >
                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                  <Smartphone size={14} className={activeScreenId === key ? "text-blue-400" : "text-gray-500"} />
                                  {editingScreenId === key ? (
                                    <input
                                      value={editingScreenName}
                                      onChange={(e) => setEditingScreenName(e.target.value)}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          handleRenameScreenName(key, editingScreenName);
                                        } else if (e.key === "Escape") {
                                          setEditingScreenId(null);
                                        }
                                      }}
                                      onBlur={() => handleRenameScreenName(key, editingScreenName)}
                                      autoFocus
                                      onClick={(e) => e.stopPropagation()}
                                      className="bg-[#141414] border border-blue-500 rounded px-1.5 py-0.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold w-full"
                                    />
                                  ) : (
                                    <span className="font-semibold truncate" title="Double click to rename">{screens[key].name}</span>
                                  )}
                                </div>
                                <div className="flex items-center gap-0.5 shrink-0 ml-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setEditingScreenId(key);
                                      setEditingScreenName(screens[key].name);
                                    }}
                                    className="p-1 text-gray-500 hover:text-blue-400 rounded-md hover:bg-[#1F1F1F]"
                                    title="Rename screen"
                                  >
                                    <Pencil size={11} />
                                  </button>
                                  {Object.keys(screens).length > 1 && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteScreen(key);
                                      }}
                                      className="p-1 text-gray-500 hover:text-rose-400 rounded-md hover:bg-[#1F1F1F]"
                                      title="Delete screen"
                                    >
                                      <Trash2 size={11} />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Accordion Item: Instant Screen Templates */}
                <div className="flex flex-col border-b border-[#222]">
                  <button
                    onClick={() => toggleSection("templates")}
                    className="flex items-center justify-between p-4 hover:bg-[#1F1F1F]/30 transition-all cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-2">
                      <Grid size={14} className="text-indigo-400" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Instant Screen Templates</span>
                    </div>
                    <motion.div
                      animate={{ rotate: openSections.templates ? 180 : 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <ChevronDown size={14} className="text-gray-500" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openSections.templates && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="p-4 pt-0 max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800">
                          <div className="grid grid-cols-1 gap-2">
                            <button
                              onClick={() => {
                                setScreens((prev) => ({
                                  ...prev,
                                  Login: {
                                    id: "Login",
                                    name: "Login Screen",
                                    components: JSON.parse(JSON.stringify(TEMPLATES.Login.components)),
                                    rootComponentId: "root",
                                    states: JSON.parse(JSON.stringify(TEMPLATES.Login.states))
                                  }
                                }));
                                setActiveScreenId("Login");
                              }}
                              className="flex items-center justify-between p-2.5 rounded-lg border border-[#333] hover:border-[#444] bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-colors"
                            >
                              <span>Login Form Structure</span>
                              <ChevronRight size={12} className="text-blue-400" />
                            </button>

                            <button
                              onClick={() => {
                                setScreens((prev) => ({
                                  ...prev,
                                  Dashboard: {
                                    id: "Dashboard",
                                    name: "Main Dashboard",
                                    components: JSON.parse(JSON.stringify(TEMPLATES.Dashboard.components)),
                                    rootComponentId: "root",
                                    states: JSON.parse(JSON.stringify(TEMPLATES.Dashboard.states))
                                  }
                                }));
                                setActiveScreenId("Dashboard");
                              }}
                              className="flex items-center justify-between p-2.5 rounded-lg border border-[#333] hover:border-[#444] bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-colors"
                            >
                              <span>Financial Dashboard Grid</span>
                              <ChevronRight size={12} className="text-blue-400" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}

            {leftTab === "elements" && (
              <>
              {/* Accordion Item: Visual Mobile Elements */}
              <div className="flex flex-col border-b border-[#222]">
                <button
                  onClick={() => toggleSection("elements")}
                  className="flex items-center justify-between p-4 hover:bg-[#1F1F1F]/30 transition-all cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2">
                    <Plus size={14} className="text-emerald-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Visual Mobile Elements</span>
                  </div>
                  <motion.div
                    animate={{ rotate: openSections.elements ? 180 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronDown size={14} className="text-gray-500" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openSections.elements && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800">
                        <p className="text-[10px] text-gray-500 mb-3 font-medium leading-relaxed">
                          Click any element below to insert it as a child into your selected layout component:
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => handleAddComponent("Heading")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <TextIcon size={14} className="text-violet-400" />
                            Heading
                          </button>
                          <button
                            onClick={() => handleAddComponent("Text")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <TextIcon size={14} className="text-indigo-400" />
                            Text/Paragraph
                          </button>
                          <button
                            onClick={() => handleAddComponent("Button")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <Square size={14} className="text-emerald-400" />
                            Button
                          </button>
                          <button
                            onClick={() => handleAddComponent("TextInput")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <SlidersHorizontal size={14} className="text-amber-400" />
                            TextInput
                          </button>
                          <button
                            onClick={() => handleAddComponent("Switch")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <Smartphone size={14} className="text-pink-400" />
                            Switch Toggle
                          </button>
                          <button
                            onClick={() => handleAddComponent("Image")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <ImageIcon size={14} className="text-teal-400" />
                            Image Asset
                          </button>
                          <button
                            onClick={() => handleAddComponent("Icon")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <Smartphone size={14} className="text-blue-400" />
                            Vector Icon
                          </button>
                          <button
                            onClick={() => handleAddComponent("Card")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <Square size={14} className="text-cyan-400" />
                            Card Block
                          </button>
                          <button
                            onClick={() => handleAddComponent("View")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <Layers size={14} className="text-slate-400" />
                            View Box
                          </button>
                          <button
                            onClick={() => handleAddComponent("View", { flexDirection: "row", alignItems: "center", gap: 8, paddingTop: 8, paddingBottom: 8 })}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                            title="A pre-configured container designed to place elements side-by-side horizontally"
                          >
                            <Layers size={14} className="text-amber-400 rotate-90" />
                            Horizontal Row
                          </button>
                          <button
                            onClick={() => handleAddComponent("ListItem")}
                            className="flex items-center gap-2 p-2.5 rounded-lg border border-[#333] hover:border-blue-500 hover:bg-[#1F1F1F] text-xs text-gray-300 font-semibold cursor-pointer transition-all"
                          >
                            <ChevronRight size={14} className="text-blue-400" />
                            List Item Row
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion Item: Saved Custom Components Library */}
              <div className="flex flex-col border-b border-[#222]">
                <button
                  onClick={() => toggleSection("custom_components")}
                  className="flex items-center justify-between p-4 hover:bg-[#1F1F1F]/30 transition-all cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-amber-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">My Custom Library</span>
                    <span className="text-[9px] bg-[#1F1F1F] text-gray-400 px-1.5 py-0.5 rounded-full border border-[#333] font-mono">
                      {savedCustomComponents.length}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openSections.custom_components ? 180 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronDown size={14} className="text-gray-500" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openSections.custom_components && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 max-h-[350px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800 flex flex-col gap-2">
                        {savedCustomComponents.length === 0 ? (
                          <div className="text-[10px] text-gray-500 text-center py-4 bg-[#0A0A0A]/20 border border-dashed border-[#222] rounded-lg">
                            No custom components saved yet. Select any component in the editor and click &quot;Save Component&quot; in the toolbar to save it here!
                          </div>
                        ) : (
                          savedCustomComponents.map((cc) => (
                            <div
                              key={cc.id}
                              className="group flex items-center justify-between p-2.5 rounded-lg bg-[#0E0E0E] border border-[#222] hover:border-amber-500/50 hover:bg-[#1A1A1A] transition-all cursor-pointer"
                              onClick={() => handleAddCustomComponent(cc)}
                              title={`Click to insert ${cc.name} under selected container`}
                            >
                              <div className="flex flex-col gap-0.5">
                                <span className="text-xs text-gray-200 font-semibold">{cc.name}</span>
                                <span className="text-[9px] text-gray-500 font-mono">Type: {cc.rootType} ({cc.components.length} nested)</span>
                              </div>
                              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteCustomComponent(cc.id, e);
                                  }}
                                  className="p-1 text-gray-500 hover:text-rose-400 rounded-md hover:bg-[#222] cursor-pointer"
                                  title="Delete saved component"
                                >
                                  <Trash2 size={11} />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              </>
            )}

            {leftTab === "outline" && (
              /* Accordion Item: Component Outline */
              <div className="flex flex-col border-b border-[#222]">
                <button
                  onClick={() => toggleSection("outline")}
                  className="flex items-center justify-between p-4 hover:bg-[#1F1F1F]/30 transition-all cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2">
                    <Layers size={14} className="text-cyan-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">Component Outline</span>
                    <span className="text-[9px] bg-[#1F1F1F] text-gray-400 px-1.5 py-0.5 rounded-full border border-[#333] font-mono">
                      {Object.keys(activeScreen.components).length}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openSections.outline ? 180 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronDown size={14} className="text-gray-500" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openSections.outline && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-800">
                        <div className="bg-[#1F1F1F]/30 rounded-xl p-2.5 border border-[#222] max-h-[400px] overflow-y-auto flex flex-col gap-1 scrollbar-thin scrollbar-thumb-neutral-800">
                          {renderNavigatorNode(activeScreen.rootComponentId || "root")}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </aside>

        {/* CENTER INTERACTIVE STAGE: Device Mockup Workspace */}
        <section className="col-span-6 bg-[#121212] flex flex-col items-center justify-start overflow-y-auto h-full relative p-6 border-r border-[#222] scrollbar-thin scrollbar-thumb-neutral-800" style={{ backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 0)", backgroundSize: "24px 24px" }}>
          {/* Active component status overlay (Floating Draggable Action Panel) */}
          {selectedComponentId && viewMode === "design" && (
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              style={{
                left: `${panelPos.x}px`,
                top: `${panelPos.y}px`,
              }}
              className="absolute bg-[#141414]/95 backdrop-blur-md border border-neutral-800 py-2.5 px-3.5 rounded-2xl text-xs flex items-center gap-3.5 shadow-2xl z-40 select-none cursor-default active:border-blue-500/30 touch-none"
            >
              {/* Grip Handle for dragging */}
              <div className="drag-handle cursor-grab active:cursor-grabbing p-1 -ml-1 text-gray-500 hover:text-gray-300 transition-colors shrink-0 flex items-center justify-center" title="Drag to reposition panel">
                <GripHorizontal size={14} />
              </div>

              <span className="font-semibold text-gray-300 whitespace-nowrap">
                Selected: <span className="text-blue-400 font-bold">{activeScreen.components[selectedComponentId]?.name}</span>
              </span>
              <div className="h-4 w-[1px] bg-neutral-800 shrink-0" />
              <div className="flex items-center gap-1.5 overflow-x-auto">
                <button
                  onClick={() => handleMoveComponent("up")}
                  className="p-1 px-2.5 rounded-lg hover:bg-neutral-800 text-gray-300 hover:text-white cursor-pointer transition-colors font-semibold"
                  title="Move layout layer Up"
                >
                  Move Up
                </button>
                <button
                  onClick={() => handleMoveComponent("down")}
                  className="p-1 px-2.5 rounded-lg hover:bg-neutral-800 text-gray-300 hover:text-white cursor-pointer transition-colors font-semibold"
                  title="Move layout layer Down"
                >
                  Move Down
                </button>
                <button
                  onClick={() => handleDuplicateComponent(selectedComponentId)}
                  className="p-1 px-2.5 rounded-lg hover:bg-neutral-800 text-gray-300 hover:text-white cursor-pointer transition-colors font-semibold"
                  title="Duplicate component"
                >
                  Duplicate
                </button>
                <button
                  onClick={handleSaveAsCustomComponent}
                  className="p-1 px-2.5 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 hover:text-amber-300 font-bold cursor-pointer transition-all border border-amber-500/20 whitespace-nowrap"
                  title="Save selected element subtree to custom library"
                >
                  Save Component
                </button>
                <button
                  onClick={() => handleDeleteComponent(selectedComponentId)}
                  className="p-1 px-2.5 rounded-lg hover:bg-neutral-800 text-rose-500 hover:text-rose-400 cursor-pointer transition-colors font-semibold"
                  title="Delete element"
                >
                  Delete
                </button>
              </div>
            </div>
          )}

          {/* Device Selector Toolbar Dropdown & Dimension Overrides */}
          {(() => {
            const activeDevice = DEVICES.find((d) => d.id === selectedDeviceId) || DEVICES[0];
            return (
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6 shrink-0 z-30">
                {/* Selector Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsDeviceDropdownOpen(!isDeviceDropdownOpen)}
                    className="flex items-center justify-between gap-3 px-4 py-2 bg-[#18181B] border border-[#27272A] rounded-xl text-xs font-semibold text-white transition-all hover:bg-[#27272A] hover:border-[#3f3f46] cursor-pointer shadow-lg min-w-[200px]"
                  >
                    <div className="flex items-center gap-2">
                      {activeDevice.type === "tablet" ? <Tablet size={13} className="text-blue-400" /> : <Smartphone size={13} className="text-blue-400" />}
                      <span>{activeDevice.name}</span>
                      <span className="text-[10px] text-gray-500 font-mono font-normal bg-[#27272A] px-1.5 py-0.5 rounded-md">
                        {customWidth}×{customHeight}
                      </span>
                    </div>
                    <ChevronDown size={14} className={cn("text-gray-400 transition-transform duration-200", isDeviceDropdownOpen && "rotate-180")} />
                  </button>

                  {isDeviceDropdownOpen && (
                    <>
                      {/* Backdrop to close dropdown on click outside */}
                      <div 
                        className="fixed inset-0 z-40 cursor-default" 
                        onClick={() => setIsDeviceDropdownOpen(false)}
                      />
                      
                      <div className="absolute top-full left-0 mt-1.5 w-64 bg-[#18181B] border border-[#27272A] rounded-xl shadow-2xl p-1.5 flex flex-col gap-0.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500 border-b border-[#27272A] mb-1">
                          Select Target Device
                        </div>
                        {DEVICES.map((device) => {
                          const isSelected = selectedDeviceId === device.id;
                          return (
                            <button
                              key={device.id}
                              onClick={() => {
                                setSelectedDeviceId(device.id);
                                setCustomWidth(device.width);
                                setCustomHeight(device.height);
                                setIsDeviceDropdownOpen(false);
                              }}
                              className={cn(
                                "w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer text-left",
                                isSelected
                                  ? "bg-blue-600/15 text-blue-400 font-semibold"
                                  : "text-gray-400 hover:text-white hover:bg-[#27272A]"
                              )}
                            >
                              <div className="flex items-center gap-2 truncate">
                                {device.type === "tablet" ? <Tablet size={12} /> : <Smartphone size={12} />}
                                <span className="truncate">{device.name}</span>
                              </div>
                              <span className="text-[10px] opacity-60 font-mono text-gray-400 shrink-0">
                                {device.width}×{device.height}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>

                {/* Dimension Inputs */}
                <div className="flex items-center gap-2 px-3 py-1 bg-[#18181B] border border-[#27272A] rounded-xl shadow-lg">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Width</span>
                    <input
                      type="number"
                      value={customWidth}
                      onChange={(e) => setCustomWidth(Math.max(240, Math.min(1600, Number(e.target.value) || 320)))}
                      className="w-14 bg-[#27272A] text-white font-mono text-center focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-md py-1 px-1 border border-[#3f3f46]/50 text-xs"
                      title="Adjust custom device width (px)"
                    />
                    <span className="text-[10px] text-gray-500 font-normal">px</span>
                  </div>
                  <div className="w-[1px] h-4 bg-[#27272A]" />
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Height</span>
                    <input
                      type="number"
                      value={customHeight}
                      onChange={(e) => setCustomHeight(Math.max(240, Math.min(1600, Number(e.target.value) || 480)))}
                      className="w-14 bg-[#27272A] text-white font-mono text-center focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-md py-1 px-1 border border-[#3f3f46]/50 text-xs"
                      title="Adjust custom device height (px)"
                    />
                    <span className="text-[10px] text-gray-500 font-normal">px</span>
                  </div>
                  <div className="w-[1px] h-4 bg-[#27272A]" />
                  {/* Preset Reset Button */}
                  <button
                    onClick={() => {
                      const dev = DEVICES.find(d => d.id === selectedDeviceId);
                      if (dev) {
                        setCustomWidth(dev.width);
                        setCustomHeight(dev.height);
                      }
                    }}
                    className="p-1 px-2 rounded-md hover:bg-[#27272A] text-gray-400 hover:text-white text-[10px] font-semibold cursor-pointer transition-colors"
                    title="Reset to selected device's default dimensions"
                  >
                    Reset
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Dynamic realistic device chassis */}
          {(() => {
            const activeDevice = DEVICES.find((d) => d.id === selectedDeviceId) || DEVICES[0];
            return (
              <div
                className={cn(
                  "relative bg-[#000000] shadow-2xl p-3 overflow-hidden flex flex-col transition-all duration-300 border-[#2c2c2c] shrink-0 mb-8",
                  activeDevice.borderRadius,
                  activeDevice.borderWidth
                )}
                style={{
                  width: `${customWidth}px`,
                  height: `${customHeight}px`
                }}
              >
                {/* Dynamic Notch/Camera cutout */}
                {activeDevice.hasNotch && (
                  activeDevice.notchType === "island" ? (
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-black rounded-full z-10 pointer-events-none flex items-center justify-between px-3 border border-neutral-900/50">
                      <div className="w-1.5 h-1.5 bg-neutral-800 rounded-full" />
                      <div className="w-3.5 h-1.5 bg-[#000] rounded-full" />
                    </div>
                  ) : (
                    <div className="absolute top-3.5 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-[#111] rounded-full z-10 pointer-events-none border border-neutral-900/30 flex items-center justify-center">
                      <div className="w-1 h-1 bg-neutral-800 rounded-full" />
                    </div>
                  )
                )}

                {/* Simulated Mobile Status bar */}
                <div className="h-8 flex items-center justify-between px-6 bg-transparent text-gray-500 z-30 text-xs font-semibold select-none">
                  <span className="text-gray-500 font-mono text-[11px]">09:41</span>
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <span className="text-[10px]">5G</span>
                    <div className="w-5 h-2.5 border border-neutral-800 rounded-xs p-0.5 flex items-center">
                      <div className="bg-neutral-800 w-full h-full rounded-2xs" />
                    </div>
                  </div>
                </div>

                {/* Main Interactive Mobile Viewport Screen */}
                <div className="flex-1 rounded-[38px] bg-white overflow-y-auto relative shadow-inner scrollbar-thin scrollbar-thumb-neutral-200 scrollbar-track-transparent pb-6">
                  {renderCanvasComponent(activeScreen.rootComponentId)}
                </div>

                {/* Simulated Apple Home Bar indicator */}
                {activeDevice.hasHomeBar && (
                  <div className="h-4 flex items-center justify-center bg-transparent relative z-30">
                    <div className="w-32 h-1 bg-neutral-800 rounded-full" />
                  </div>
                )}
              </div>
            );
          })()}
        </section>

        {/* RIGHT PANEL: Inspector, state variables, export, AI */}
        <aside className="col-span-3 bg-[#141414] border-l border-[#222] flex flex-col h-full overflow-hidden">
          {/* Tabs bar */}
          <div className="grid grid-cols-6 border-b border-[#222] bg-[#141414] text-xs font-bold shrink-0">
            <button
              onClick={() => setActiveTab("styles")}
              className={cn("py-3 text-center transition-all cursor-pointer", activeTab === "styles" ? "border-b-2 border-blue-500 text-white" : "text-gray-500 hover:text-gray-300")}
              title="Styles panel"
            >
              Styles
            </button>
            <button
              onClick={() => setActiveTab("props")}
              className={cn("py-3 text-center transition-all cursor-pointer", activeTab === "props" ? "border-b-2 border-blue-500 text-white" : "text-gray-500 hover:text-gray-300")}
              title="Props panel"
            >
              Props
            </button>
            <button
              onClick={() => setActiveTab("interactions")}
              className={cn("py-3 text-center transition-all cursor-pointer", activeTab === "interactions" ? "border-b-2 border-blue-500 text-white" : "text-gray-500 hover:text-gray-300")}
              title="Interactions mapping"
            >
              Events
            </button>
            <button
              onClick={() => setActiveTab("state")}
              className={cn("py-3 text-center transition-all cursor-pointer", activeTab === "state" ? "border-b-2 border-blue-500 text-white" : "text-gray-500 hover:text-gray-300")}
              title="State management"
            >
              State
            </button>
            <button
              onClick={() => setActiveTab("ai")}
              className={cn("py-3 text-center transition-all flex items-center justify-center text-blue-400 cursor-pointer", activeTab === "ai" ? "border-b-2 border-blue-500 text-blue-300 bg-blue-950/10" : "hover:text-gray-300")}
              title="Gemini AI Copilot"
            >
              <Sparkles size={13} className="mr-1 animate-pulse" />
              Copilot
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={cn("py-3 text-center transition-all cursor-pointer", activeTab === "code" ? "border-b-2 border-blue-500 text-white" : "text-gray-500 hover:text-gray-300")}
              title="Code Exporter"
            >
              Code
            </button>
          </div>

          {/* Tab Panel Content Body */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col">
            {activeTab === "styles" && (
              <div className="space-y-5">
                {!selectedComponentId ? (
                  <div className="text-center py-12 text-gray-500 text-xs">
                    <SlidersHorizontal size={24} className="mx-auto mb-3 opacity-40" />
                    Select a component on the layout preview to configure its StyleSheet styles.
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 border-b border-[#222] pb-2">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Styling React Native component</span>
                    </div>

                    {/* Background styling block */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Background Color</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {["#FFFFFF", "#F9FAFB", "#F3F4F6", "#EEF2F6", "#3B82F6", "#10B981", "#EF4444", "#6366F1"].map((col) => (
                          <button
                            key={col}
                            onClick={() => handleUpdateComponentStyle("backgroundColor", col)}
                            className="h-8 rounded-lg border border-[#222] flex items-center justify-center cursor-pointer relative"
                            style={{ backgroundColor: col }}
                            title={col}
                          >
                            {(activeScreen.components[selectedComponentId]?.styles?.backgroundColor === col) && (
                              <Check size={12} className={cn(col === "#FFFFFF" || col === "#F9FAFB" ? "text-slate-900" : "text-white")} />
                            )}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        placeholder="Hex Color (e.g. #F43F5E)"
                        value={activeScreen.components[selectedComponentId]?.styles?.backgroundColor || ""}
                        onChange={(e) => handleUpdateComponentStyle("backgroundColor", e.target.value)}
                        className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                      />
                    </div>

                    {/* Width & Height Box Layout */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Sizing & Box dimensions</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Width (px or %)</span>
                          <input
                            type="text"
                            placeholder="e.g. 100% or 120"
                            value={activeScreen.components[selectedComponentId]?.styles?.width || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              handleUpdateComponentStyle("width", isNaN(Number(val)) || val === "" ? val : Number(val));
                            }}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Height (px)</span>
                          <input
                            type="text"
                            placeholder="e.g. 50"
                            value={activeScreen.components[selectedComponentId]?.styles?.height || ""}
                            onChange={(e) => handleUpdateComponentStyle("height", e.target.value ? Number(e.target.value) : undefined)}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Size and Grow */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Layout Sizing (Flex)</label>
                      <div className="grid grid-cols-1 gap-2">
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Distribution Style</span>
                          <div className="grid grid-cols-2 gap-1.5">
                            {[
                              { label: "Fill Space (1)", value: 1 },
                              { label: "Auto Content", value: undefined }
                            ].map((opt) => (
                              <button
                                key={opt.label}
                                onClick={() => handleUpdateComponentStyle("flex", opt.value)}
                                className={cn(
                                  "py-1.5 text-[10px] rounded-md font-semibold border cursor-pointer text-center",
                                  activeScreen.components[selectedComponentId]?.styles?.flex === opt.value
                                    ? "bg-blue-600 border-blue-600 text-white"
                                    : "border-[#333] text-gray-400 hover:text-white"
                                )}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Margins and Paddings */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Inner Padding (Spacing)</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Vertical padding</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={activeScreen.components[selectedComponentId]?.styles?.paddingTop || ""}
                            onChange={(e) => {
                              handleUpdateComponentStyle("paddingTop", Number(e.target.value));
                              handleUpdateComponentStyle("paddingBottom", Number(e.target.value));
                            }}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Horizontal padding</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={activeScreen.components[selectedComponentId]?.styles?.paddingLeft || ""}
                            onChange={(e) => {
                              handleUpdateComponentStyle("paddingLeft", Number(e.target.value));
                              handleUpdateComponentStyle("paddingRight", Number(e.target.value));
                            }}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Outer Margins */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Outer Margins (Offset)</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Top margin</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={activeScreen.components[selectedComponentId]?.styles?.marginTop || ""}
                            onChange={(e) => handleUpdateComponentStyle("marginTop", Number(e.target.value))}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Bottom margin</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={activeScreen.components[selectedComponentId]?.styles?.marginBottom || ""}
                            onChange={(e) => handleUpdateComponentStyle("marginBottom", Number(e.target.value))}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Borders styling */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-300">Borders & Rounded corners</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Corner Radius</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={activeScreen.components[selectedComponentId]?.styles?.borderRadius || ""}
                            onChange={(e) => handleUpdateComponentStyle("borderRadius", Number(e.target.value))}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Border Width</span>
                          <input
                            type="number"
                            placeholder="0"
                            value={activeScreen.components[selectedComponentId]?.styles?.borderWidth || ""}
                            onChange={(e) => handleUpdateComponentStyle("borderWidth", Number(e.target.value))}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Layout Flex alignments */}
                    {["SafeAreaView", "View", "ScrollView", "Card"].includes(activeScreen.components[selectedComponentId]?.type) && (
                      <div className="space-y-2 border-t border-[#222] pt-3">
                        <label className="text-xs font-semibold text-gray-300 block mb-1">Flexbox Layout Controls</label>
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Flex Direction</span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {["column", "row"].map((dir) => (
                                <button
                                  key={dir}
                                  onClick={() => handleUpdateComponentStyle("flexDirection", dir)}
                                  className={cn(
                                    "py-1.5 text-xs rounded-md font-semibold border cursor-pointer",
                                    activeScreen.components[selectedComponentId]?.styles?.flexDirection === dir
                                      ? "bg-blue-600 border-blue-600 text-white"
                                      : "border-[#333] text-gray-400 hover:text-white"
                                  )}
                                >
                                  {dir}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Item Spacing (Gap)</span>
                            <input
                              type="number"
                              placeholder="e.g. 8"
                              value={activeScreen.components[selectedComponentId]?.styles?.gap ?? ""}
                              onChange={(e) => handleUpdateComponentStyle("gap", e.target.value ? Number(e.target.value) : undefined)}
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                            />
                          </div>

                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Justify Content</span>
                            <select
                              value={activeScreen.components[selectedComponentId]?.styles?.justifyContent || "flex-start"}
                              onChange={(e) => handleUpdateComponentStyle("justifyContent", e.target.value)}
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                            >
                              <option value="flex-start">Start (Top/Left)</option>
                              <option value="center">Center</option>
                              <option value="flex-end">End (Bottom/Right)</option>
                              <option value="space-between">Space Between</option>
                              <option value="space-around">Space Around</option>
                            </select>
                          </div>

                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Align Items</span>
                            <div className="grid grid-cols-4 gap-1">
                              {["flex-start", "center", "flex-end", "stretch"].map((align) => (
                                <button
                                  key={align}
                                  onClick={() => handleUpdateComponentStyle("alignItems", align)}
                                  className={cn(
                                    "py-1 text-[10px] rounded-md border cursor-pointer",
                                    activeScreen.components[selectedComponentId]?.styles?.alignItems === align
                                      ? "bg-blue-600 border-blue-600 text-white"
                                      : "border-[#333] text-gray-400 hover:text-white"
                                  )}
                                >
                                  {align.split("-")[1] || align}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Typography controls */}
                    {["Text", "Heading", "Button"].includes(activeScreen.components[selectedComponentId]?.type) && (
                      <div className="space-y-3 border-t border-[#222] pt-3">
                        <label className="text-xs font-semibold text-gray-300 block">Typography Specs</label>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Font Size (pt)</span>
                            <input
                              type="number"
                              value={activeScreen.components[selectedComponentId]?.styles?.fontSize || ""}
                              onChange={(e) => handleUpdateComponentStyle("fontSize", Number(e.target.value))}
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Text Align</span>
                            <select
                              value={activeScreen.components[selectedComponentId]?.styles?.textAlign || "left"}
                              onChange={(e) => handleUpdateComponentStyle("textAlign", e.target.value)}
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                            >
                              <option value="left">Left</option>
                              <option value="center">Center</option>
                              <option value="right">Right</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {activeTab === "props" && (
              <div className="space-y-5">
                {!selectedComponentId ? (
                  <div className="text-center py-12 text-gray-500 text-xs">
                    <Smartphone size={24} className="mx-auto mb-3 opacity-40" />
                    Select an element on layout to edit its customizable attributes, images, icons, or state variable bindings.
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 border-b border-[#222] pb-2">
                       <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Configure component attributes</span>
                    </div>

                    {/* Text Label attribute */}
                    {["Text", "Heading", "Button", "Header", "ListItem"].includes(activeScreen.components[selectedComponentId]?.type) && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Displayed Text Label</label>
                        <textarea
                          rows={3}
                          value={activeScreen.components[selectedComponentId]?.props?.text || ""}
                          onChange={(e) => handleUpdateComponentProp("text", e.target.value)}
                          placeholder="e.g. Hello {username}"
                          className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white font-sans"
                        />
                        <p className="text-[10px] text-gray-500 leading-normal">
                          Tip: Include curly braces <code className="text-blue-400 font-bold font-mono">{"{username}"}</code> to bind this text to a state value.
                        </p>
                      </div>
                    )}

                    {/* Placeholder Attribute */}
                    {["TextInput", "ListItem"].includes(activeScreen.components[selectedComponentId]?.type) && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Placeholder Hint / Subtitle</label>
                        <input
                          type="text"
                          value={activeScreen.components[selectedComponentId]?.props?.placeholder || ""}
                          onChange={(e) => handleUpdateComponentProp("placeholder", e.target.value)}
                          className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                        />
                      </div>
                    )}

                    {/* Image URL attribute */}
                    {activeScreen.components[selectedComponentId]?.type === "Image" && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-300">Image Source URL</label>
                        <input
                          type="text"
                          value={activeScreen.components[selectedComponentId]?.props?.imageUrl || ""}
                          onChange={(e) => handleUpdateComponentProp("imageUrl", e.target.value)}
                          className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                        />
                        <p className="text-[10px] text-gray-500 leading-normal">
                          Supports local project bundles, network assets, or remote REST imagery endpoints.
                        </p>
                      </div>
                    )}

                    {/* Searchable Icon library mapping */}
                    {activeScreen.components[selectedComponentId]?.type === "Icon" && (
                      <div className="space-y-3">
                        <label className="text-xs font-semibold text-gray-300">Search Vector Icons Pack</label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Filter icons..."
                            value={iconSearchQuery}
                            onChange={(e) => setIconSearchQuery(e.target.value)}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 pl-8 rounded-lg text-white"
                          />
                          <Search size={12} className="absolute left-2.5 top-3 text-gray-500" />
                        </div>

                        <div className="grid grid-cols-5 gap-1 bg-[#1F1F1F] p-2 rounded-lg border border-[#333] max-h-[160px] overflow-y-auto">
                          {ICON_LIST.filter((ic) => ic.toLowerCase().includes(iconSearchQuery.toLowerCase())).map((ic) => (
                            <button
                              key={ic}
                              onClick={() => handleUpdateComponentProp("iconName", ic)}
                              className={cn(
                                "h-8 rounded-md flex items-center justify-center cursor-pointer border",
                                activeScreen.components[selectedComponentId]?.props?.iconName === ic
                                  ? "bg-blue-600 border-blue-500 text-white"
                                  : "bg-[#141414] border-[#333] text-gray-400 hover:text-white"
                              )}
                              title={ic}
                            >
                              {React.createElement(
                                require("lucide-react")[ic] || Smartphone,
                                { size: 16 }
                              )}
                            </button>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Icon Size (px)</span>
                            <input
                              type="number"
                              value={activeScreen.components[selectedComponentId]?.props?.iconSize || 24}
                              onChange={(e) => handleUpdateComponentProp("iconSize", Number(e.target.value))}
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block mb-1 font-medium">Icon Color</span>
                            <input
                              type="text"
                              value={activeScreen.components[selectedComponentId]?.props?.iconColor || "#3B82F6"}
                              onChange={(e) => handleUpdateComponentProp("iconColor", e.target.value)}
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Secure Text input option */}
                    {activeScreen.components[selectedComponentId]?.type === "TextInput" && (
                      <div className="flex items-center justify-between border-t border-[#222] pt-3">
                        <span className="text-xs text-gray-300 font-medium">Secure entry (Passwords)</span>
                        <input
                          type="checkbox"
                          checked={!!activeScreen.components[selectedComponentId]?.props?.secureTextEntry}
                          onChange={(e) => handleUpdateComponentProp("secureTextEntry", e.target.checked)}
                          className="rounded border-[#333] bg-[#1F1F1F] text-blue-600 focus:ring-blue-500 h-4 w-4"
                        />
                      </div>
                    )}

                    {/* Bindings to React States */}
                    {["TextInput", "Switch"].includes(activeScreen.components[selectedComponentId]?.type) && (
                      <div className="space-y-3 border-t border-[#222] pt-3">
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">State Variable Bindings</span>

                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Bind to reading state</span>
                          <select
                            value={activeScreen.components[selectedComponentId]?.props?.valueBinding || ""}
                            onChange={(e) => handleUpdateComponentProp("valueBinding", e.target.value)}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                          >
                            <option value="">-- No state bind --</option>
                            {activeScreen.states.map((st) => (
                              <option key={st.name} value={st.name}>
                                {st.name} ({st.type})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <span className="text-[10px] text-gray-500 block mb-1 font-medium">Bind to update action state</span>
                          <select
                            value={activeScreen.components[selectedComponentId]?.props?.onValueChangeStateBinding || ""}
                            onChange={(e) => handleUpdateComponentProp("onValueChangeStateBinding", e.target.value)}
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                          >
                            <option value="">-- No state bind --</option>
                            {activeScreen.states.map((st) => (
                              <option key={st.name} value={st.name}>
                                {st.name} ({st.type})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {activeTab === "interactions" && (
              <div className="space-y-5">
                {!selectedComponentId ? (
                  <div className="text-center py-12 text-gray-500 text-xs">
                    <Sliders size={24} className="mx-auto mb-3 opacity-40" />
                    Select a button, list row, or touch wrapper to define press events, screen changes, or database alerts.
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 border-b border-[#222] pb-2">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Map Component Actions</span>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-xs text-gray-300 block mb-1.5 font-semibold">Press Action Event Type</span>
                        <select
                          value={activeScreen.components[selectedComponentId]?.actions?.onPress?.type || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val) {
                              handleUpdateComponentAction("onPress", { type: val, value: "", targetState: "", targetScreen: "" });
                            } else {
                              handleUpdateComponentAction("onPress", undefined);
                            }
                          }}
                          className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                        >
                          <option value="">None (Static component)</option>
                          <option value="alert">System Alert Dialog</option>
                          <option value="toggleState">Toggle Boolean State</option>
                          <option value="setState">Set Value State</option>
                          <option value="incrementState">Increment Counter State</option>
                          <option value="navigate">Navigate between Screens</option>
                        </select>
                      </div>

                      {/* System alert options */}
                      {activeScreen.components[selectedComponentId]?.actions?.onPress?.type === "alert" && (
                        <div>
                          <span className="text-xs text-gray-300 block mb-1 font-semibold">Alert Message Content</span>
                          <input
                            type="text"
                            placeholder="e.g. Login successful for {email}"
                            value={activeScreen.components[selectedComponentId]?.actions?.onPress?.value || ""}
                            onChange={(e) =>
                              handleUpdateComponentAction("onPress", {
                                ...activeScreen.components[selectedComponentId]?.actions?.onPress,
                                value: e.target.value
                              })
                            }
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                          />
                        </div>
                      )}

                      {/* State manipulation options */}
                      {["toggleState", "setState", "incrementState"].includes(
                        activeScreen.components[selectedComponentId]?.actions?.onPress?.type || ""
                      ) && (
                        <div className="space-y-3">
                          <div>
                            <span className="text-xs text-gray-300 block mb-1 font-semibold">Target State Variable</span>
                            <select
                              value={activeScreen.components[selectedComponentId]?.actions?.onPress?.targetState || ""}
                              onChange={(e) =>
                                handleUpdateComponentAction("onPress", {
                                  ...activeScreen.components[selectedComponentId]?.actions?.onPress,
                                  targetState: e.target.value
                                })
                              }
                              className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                            >
                              <option value="">-- Choose active variable --</option>
                              {activeScreen.states.map((st) => (
                                <option key={st.name} value={st.name}>
                                  {st.name} ({st.type})
                                </option>
                              ))}
                            </select>
                          </div>

                          {activeScreen.components[selectedComponentId]?.actions?.onPress?.type === "setState" && (
                            <div>
                              <span className="text-xs text-gray-300 block mb-1 font-semibold">Value to Assign</span>
                              <input
                                type="text"
                                placeholder="State value"
                                value={activeScreen.components[selectedComponentId]?.actions?.onPress?.value || ""}
                                onChange={(e) =>
                                  handleUpdateComponentAction("onPress", {
                                    ...activeScreen.components[selectedComponentId]?.actions?.onPress,
                                    value: e.target.value
                                  })
                                }
                                className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-white"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Navigation option */}
                      {activeScreen.components[selectedComponentId]?.actions?.onPress?.type === "navigate" && (
                        <div>
                          <span className="text-xs text-gray-300 block mb-1 font-semibold">Navigate to Destination</span>
                          <select
                            value={activeScreen.components[selectedComponentId]?.actions?.onPress?.targetScreen || ""}
                            onChange={(e) =>
                              handleUpdateComponentAction("onPress", {
                                ...activeScreen.components[selectedComponentId]?.actions?.onPress,
                                targetScreen: e.target.value
                              })
                            }
                            className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-3 py-2 rounded-lg text-gray-300"
                          >
                            <option value="">-- Select mobile screen --</option>
                            {Object.keys(screens).map((key) => (
                              <option key={key} value={key}>
                                {screens[key].name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === "state" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#222] pb-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Screen State Engine</span>
                  <button
                    onClick={handleAddStateVariable}
                    className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white text-[11px] px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors"
                  >
                    <Plus size={12} />
                    Add State
                  </button>
                </div>

                <div className="space-y-3">
                  {activeScreen.states.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 text-xs">
                      No custom React state variables defined yet. Click &quot;Add State&quot; to bind forms or interactions!
                    </div>
                  ) : (
                    activeScreen.states.map((st) => (
                      <div key={st.name} className="flex items-center justify-between p-3 rounded-lg border border-[#333] bg-[#1F1F1F]">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-white">{st.name}</span>
                          <span className="text-[10px] text-blue-400 font-semibold">{st.type}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-400 font-medium">Default: {String(st.defaultValue)}</span>
                          <button
                            onClick={() => handleDeleteStateVariable(st.name)}
                            className="text-gray-500 hover:text-red-400 p-1 cursor-pointer"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Simulator States Monitor */}
                {viewMode === "play" && (
                  <div className="border-t border-[#333] pt-4 space-y-2 mt-4 bg-[#141414] p-3 rounded-xl border border-dashed">
                    <span className="text-[10px] font-bold text-blue-400 block mb-1 uppercase tracking-wider">Live State Observer (Interactive)</span>
                    <div className="grid grid-cols-1 gap-1.5 text-xs font-mono">
                      {Object.keys(simulatorStateValues).map((key) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-gray-400">{key}:</span>
                          <span className="text-emerald-400 font-bold">
                            {typeof simulatorStateValues[key] === "boolean"
                              ? simulatorStateValues[key]
                                ? "TRUE"
                                : "FALSE"
                              : String(simulatorStateValues[key] || "''")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "ai" && (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="border-b border-[#222] pb-2">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">AI Visual Layout Assistant</span>
                    <span className="text-[10px] text-gray-500 leading-normal block mt-1">
                      Describe screens or components to generate modern mobile designs in real-time.
                    </span>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-gray-400 block mb-1.5 uppercase tracking-wider">AI Model Selection</label>
                    <select
                      value={selectedAiModel}
                      onChange={(e) => setSelectedAiModel(e.target.value)}
                      className="w-full bg-[#1F1F1F] border border-[#333] text-xs px-2.5 py-2 rounded-lg text-gray-300 focus:outline-hidden focus:border-blue-600 font-sans cursor-pointer"
                    >
                      <option value="gemini-3.5-flash">Gemini 3.5 Flash (Flagship Speed & Styling - Free)</option>
                      <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Complex Reasoning - Free/Trial)</option>
                    </select>
                  </div>

                  {selectedComponentId ? (
                    <div className="bg-blue-950/20 border border-blue-900/40 p-2.5 rounded-lg text-[10px] text-blue-300">
                      AI is in <strong className="font-bold font-semibold">Component Styling Mode</strong>. Prompts will update selected element <span className="font-bold font-semibold">({activeScreen.components[selectedComponentId]?.name})</span>. Deselect to generate whole new screen.
                    </div>
                  ) : (
                    <div className="bg-[#1F1F1F] border border-[#333] p-2.5 rounded-lg text-[10px] text-gray-400">
                      AI is in <strong className="font-bold font-semibold">Screen Generation Mode</strong>. Prompts will generate a complete new layout screen.
                    </div>
                  )}

                  <div className="space-y-2">
                    <textarea
                      rows={5}
                      placeholder={
                        selectedComponentId
                          ? "e.g., Make this background dark with emerald border, larger font size"
                          : "e.g., A premium dark mode bank dashboard card with transaction rows and active credit limits"
                      }
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      className="w-full bg-[#1F1F1F] border border-[#333] text-xs p-3 rounded-lg text-white placeholder:text-gray-600 outline-hidden focus:border-blue-600 font-sans"
                    />
                  </div>

                  {aiError && (
                    <div className="text-[11px] text-red-400 bg-red-950/10 border border-red-900/40 p-2.5 rounded-lg leading-normal">
                      {aiError}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#222] shrink-0">
                  <button
                    onClick={handleAiTrigger}
                    disabled={isAiGenerating || !aiPrompt.trim()}
                    className={cn(
                      "w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all",
                      isAiGenerating || !aiPrompt.trim()
                        ? "bg-[#1F1F1F] text-gray-600 border border-[#333]"
                        : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/10"
                    )}
                  >
                    {isAiGenerating ? (
                      <>
                        <RefreshCw size={14} className="animate-spin" />
                        AI visualising designs...
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} />
                        {selectedComponentId ? "Re-style with AI" : "Generate layout screen"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeTab === "code" && (
              <div className="space-y-4 flex-1 flex flex-col overflow-hidden h-full">
                <div className="shrink-0 space-y-3">
                  <div className="border-b border-[#222] pb-2">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Production Code Exporter</span>
                  </div>

                  {/* Settings */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-gray-500 block mb-1 font-medium">Styling Framework</span>
                      <select
                        value={exportFramework}
                        onChange={(e) => setExportFramework(e.target.value as "stylesheet" | "tailwind")}
                        className="w-full bg-[#1F1F1F] border border-[#333] px-2 py-1.5 rounded-md text-gray-300 font-semibold"
                      >
                        <option value="stylesheet">React Native StyleSheet</option>
                        <option value="tailwind">NativeWind / Tailwind</option>
                      </select>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block mb-1 font-medium">Export Scope</span>
                      <select
                        value={exportScope}
                        onChange={(e) => setExportScope(e.target.value as "modular" | "full")}
                        className="w-full bg-[#1F1F1F] border border-[#333] px-2 py-1.5 rounded-md text-gray-300 font-semibold"
                      >
                        <option value="modular">Screen Component</option>
                        <option value="full">Full Expo App Code</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Code Window */}
                <div className="flex-1 flex flex-col bg-[#141414] rounded-xl border border-[#222] overflow-hidden relative mt-2 min-h-[300px]">
                  <div className="bg-[#0A0A0A] px-4 py-2 border-b border-[#222] flex items-center justify-between text-[10px] text-gray-400 shrink-0">
                    <span className="font-mono">
                      {exportScope === "modular" ? `${activeScreenId}Screen.tsx` : "App.tsx"}
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(getFullSourceCode());
                        alert("Code copied successfully to clipboard!");
                      }}
                      className="flex items-center gap-1 hover:text-white cursor-pointer"
                    >
                      <Copy size={11} />
                      Copy Code
                    </button>
                  </div>
                  <pre className="flex-1 overflow-auto p-4 text-[11px] font-mono leading-normal text-gray-300 select-all">
                    <code>{getFullSourceCode()}</code>
                  </pre>
                </div>

                {/* Terminal instructions */}
                <div className="bg-[#141414] border border-[#222] p-3 rounded-lg shrink-0">
                  <span className="text-[10px] font-bold text-blue-400 block mb-1 uppercase tracking-wider">Deployment CLI commands:</span>
                  <p className="text-[10px] text-gray-400 leading-normal font-sans">
                    To implement this directly inside your existing Expo workspace, run:<br />
                    <code className="text-white font-mono bg-[#0A0A0A] border border-[#222] py-1 px-2 rounded block mt-1.5 text-[9px]">
                      npx expo install react-native-safe-area-context lucide-react-native
                    </code>
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Custom Dialog: Create Screen Modal */}
      {isCreateScreenOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs">
          <div className="bg-[#141414] border border-[#333] rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-white mb-1">Create Mobile Screen Layout</h3>
            <p className="text-xs text-gray-500 mb-4">Enter a title for the new screen (e.g., Profile, Search, Checkout).</p>
            <input
              type="text"
              placeholder="e.g. Profile Screen"
              value={newScreenName}
              onChange={(e) => setNewScreenName(e.target.value)}
              className="w-full bg-[#1F1F1F] border border-[#333] text-xs p-3 rounded-lg text-white mb-4 placeholder:text-gray-600 outline-hidden focus:border-blue-500 font-sans"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreateScreenSubmit(newScreenName);
              }}
            />
            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setIsCreateScreenOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-transparent rounded-lg hover:bg-[#1F1F1F] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleCreateScreenSubmit(newScreenName)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-md transition-colors cursor-pointer font-bold"
              >
                Create Screen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Dialog: Add State Variable Modal */}
      {isAddStateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs">
          <div className="bg-[#141414] border border-[#333] rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-white mb-1">Add Screen State Variable</h3>
            <p className="text-xs text-gray-500 mb-4">Introduce custom local variables to track interactivity, user inputs, or component state.</p>
            
            <div className="space-y-4 mb-5">
              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Variable Name</label>
                <input
                  type="text"
                  placeholder="e.g. isLoaded, cartCount, userPhone"
                  value={newStateName}
                  onChange={(e) => setNewStateName(e.target.value)}
                  className="w-full bg-[#1F1F1F] border border-[#333] text-xs p-3 rounded-lg text-white placeholder:text-gray-600 outline-hidden focus:border-blue-500 font-sans"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newStateName.trim()) {
                      handleAddStateSubmit(newStateName, newStateType);
                    }
                  }}
                />
              </div>

              <div>
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Variable Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["string", "boolean", "number"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewStateType(t)}
                      className={cn(
                        "py-2 text-xs font-semibold rounded-lg border cursor-pointer capitalize transition-all",
                        newStateType === t
                          ? "bg-blue-600 border-blue-500 text-white"
                          : "bg-[#1F1F1F] border-[#333] text-gray-400 hover:text-white"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setIsAddStateOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-transparent rounded-lg hover:bg-[#1F1F1F] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAddStateSubmit(newStateName, newStateType)}
                disabled={!newStateName.trim()}
                className={cn(
                  "px-4 py-2 text-xs font-semibold rounded-lg shadow-md transition-all",
                  newStateName.trim()
                    ? "bg-blue-600 hover:bg-blue-500 text-white cursor-pointer"
                    : "bg-[#1F1F1F] text-gray-600 border border-[#333] cursor-not-allowed"
                )}
              >
                Add Variable
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Dialog: Confirm Delete Screen Modal */}
      {deleteScreenTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs">
          <div className="bg-[#141414] border border-[#333] rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-white mb-1">Delete Screen</h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Are you sure you want to permanently delete the screen <strong className="text-white font-bold">&quot;{screens[deleteScreenTarget]?.name}&quot;</strong>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setDeleteScreenTarget(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-transparent rounded-lg hover:bg-[#1F1F1F] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => confirmDeleteScreen(deleteScreenTarget)}
                className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-lg shadow-md transition-colors cursor-pointer font-bold"
              >
                Delete Screen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
