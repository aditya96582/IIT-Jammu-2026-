import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Tailwind class merger utility
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Format date to readable string
export function formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Format relative time (e.g., "2 hours ago")
export function formatRelativeTime(date: Date | string): string {
    const d = new Date(date);
    const now = new Date();
    const diff = now.getTime() - d.getTime();

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
}

// Generate initials from name
export function getInitials(name: string): string {
    return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

// Format currency
export function formatCurrency(amount: number, currency: string = 'INR'): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0
    }).format(amount);
}

// Format number with K/M/B suffix
export function formatCompactNumber(num: number): string {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toString();
}

// Calculate percentage
export function calculatePercentage(part: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
}

// Generate random ID
export function generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout | null = null;
    return (...args: Parameters<T>) => {
        if (timeout) clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// Throttle function
export function throttle<T extends (...args: unknown[]) => unknown>(
    func: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle = false;
    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// Sleep utility for async operations
export function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Capitalize first letter
export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// Slugify string
export function slugify(str: string): string {
    return str
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

// Validate email
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Get status color class
export function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        'backlog': 'bg-gray-100 text-gray-700',
        'todo': 'bg-gold-100 text-gold-700',
        'in_progress': 'bg-saffron-100 text-saffron-700',
        'in_review': 'bg-indian-blue-100 text-indian-blue-700',
        'done': 'bg-indian-green-100 text-indian-green-700',
        'cancelled': 'bg-red-100 text-red-700'
    };
    return colors[status] || colors['backlog'];
}

// Get priority color class
export function getPriorityColor(priority: string): string {
    const colors: Record<string, string> = {
        'urgent': 'bg-red-500',
        'high': 'bg-saffron-500',
        'medium': 'bg-gold-500',
        'low': 'bg-indian-green-500'
    };
    return colors[priority] || colors['medium'];
}

// Get lead stage color
export function getLeadStageColor(stage: string): string {
    const colors: Record<string, string> = {
        'prospecting': 'bg-gray-500',
        'engagement': 'bg-gold-500',
        'diligence': 'bg-saffron-500',
        'negotiation': 'bg-indian-blue-500',
        'closed_won': 'bg-indian-green-500',
        'closed_lost': 'bg-red-500'
    };
    return colors[stage] || colors['prospecting'];
}
