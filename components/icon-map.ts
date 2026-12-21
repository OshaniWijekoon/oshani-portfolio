import {
  BookOpen,
  CalendarDays,
  CodeXml,
  Cpu,
  Database,
  Layers,
  Monitor,
  PenTool,
  Server,
  Smartphone,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

// Content files name icons by key; this maps each key to its glyph.
export const icons: Record<string, LucideIcon> = {
  book: BookOpen,
  calendar: CalendarDays,
  layers: Layers,
  pen: PenTool,
  user: UserRound,
  users: Users,
  web: CodeXml,
  software: Cpu,
  design: PenTool,
  frontend: Monitor,
  backend: Server,
  tools: Wrench,
  mobile: Smartphone,
  database: Database,
};

export const iconFor = (key: string) => icons[key] ?? Layers;
