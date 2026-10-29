import { CircleHelp, Cloud, Contact, FilePen, Globe, PenLine, Phone, Scale, Bell, BookOpen, BriefcaseBusiness, Building2, ChartNoAxesCombined, ClipboardCheck, FileCheck2, FileSearch, FolderKanban, GraduationCap, HardHat, Headphones, HeartPulse, MapPin, Monitor, Network, Search, Settings2, ShieldCheck, Target, Users, Workflow, type LucideIcon } from 'lucide-react';

export type MenuItem = { title: string; description: string; icon: LucideIcon; href: string; warm?: boolean };
type MenuGroup = { label: string; icon: LucideIcon; items: MenuItem[] };
type Menu = { label: string; groups: MenuGroup[]; overview: string; href: string };
