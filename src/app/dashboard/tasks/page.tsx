'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import TopBar from '@/components/dashboard/TopBar';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedButton from '@/components/ui/AnimatedButton';
import {
    Plus,
    MoreHorizontal,
    Calendar,
    User,
    Flag,
    Sparkles,
    X,
    Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Task {
    id: string;
    title: string;
    description: string;
    status: string;
    priority: 'urgent' | 'high' | 'medium' | 'low';
    assignee?: string;
    dueDate?: string;
    category: string;
    isAISuggested: boolean;
}

const initialTasks: Task[] = [
    { id: '1', title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for automated deployments', status: 'done', priority: 'high', assignee: 'You', dueDate: '2026-02-10', category: 'product', isAISuggested: false },
    { id: '2', title: 'Design landing page', description: 'Create high-converting landing page design', status: 'in_progress', priority: 'high', assignee: 'You', dueDate: '2026-02-15', category: 'marketing', isAISuggested: false },
    { id: '3', title: 'User authentication flow', description: 'Implement Google OAuth and session management', status: 'in_progress', priority: 'urgent', assignee: 'You', dueDate: '2026-02-12', category: 'product', isAISuggested: false },
    { id: '4', title: 'Competitor analysis', description: 'Research top 5 competitors in the market', status: 'todo', priority: 'medium', assignee: 'You', dueDate: '2026-02-20', category: 'sales', isAISuggested: true },
    { id: '5', title: 'Create pitch deck', description: 'Prepare investor pitch presentation', status: 'todo', priority: 'high', dueDate: '2026-02-18', category: 'operations', isAISuggested: false },
    { id: '6', title: 'Set up analytics', description: 'Integrate Google Analytics and Mixpanel', status: 'backlog', priority: 'low', category: 'product', isAISuggested: true },
    { id: '7', title: 'Write blog posts', description: 'Create content for launch announcement', status: 'backlog', priority: 'medium', category: 'marketing', isAISuggested: false },
];

const columns = [
    { id: 'backlog', title: 'Backlog', color: 'bg-gray-400' },
    { id: 'todo', title: 'To Do', color: 'bg-gold-500' },
    { id: 'in_progress', title: 'In Progress', color: 'bg-saffron-500' },
    { id: 'in_review', title: 'In Review', color: 'bg-indian-blue-500' },
    { id: 'done', title: 'Done', color: 'bg-indian-green-500' },
];

const priorityColors = {
    urgent: 'bg-red-500',
    high: 'bg-saffron-500',
    medium: 'bg-gold-500',
    low: 'bg-indian-green-500',
};

// Sortable Task Card Component
function SortableTaskCard({ task, onClick }: { task: Task; onClick: () => void }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={cn(
                'bg-cream-50 rounded-xl p-4 border border-gold-200 cursor-grab active:cursor-grabbing transition-shadow hover:shadow-lg hover:border-gold-400',
                isDragging && 'opacity-50 shadow-xl'
            )}
            onClick={onClick}
        >
            <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-gray-800 text-sm">{task.title}</h3>
                {task.isAISuggested && (
                    <span className="flex items-center gap-1 px-2 py-0.5 bg-saffron-100 text-saffron-700 text-xs rounded-full">
                        <Sparkles className="w-3 h-3" />
                        AI
                    </span>
                )}
            </div>

            <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className={cn('w-2 h-2 rounded-full', priorityColors[task.priority])} />
                    <span className="text-xs text-gray-500 capitalize">{task.priority}</span>
                </div>

                <div className="flex items-center gap-2">
                    {task.dueDate && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                    )}
                    {task.assignee && (
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 flex items-center justify-center text-white text-xs">
                            {task.assignee.charAt(0)}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// Column Component
function Column({
    column,
    tasks,
    onAddTask
}: {
    column: typeof columns[0];
    tasks: Task[];
    onAddTask: () => void;
}) {
    return (
        <div className="flex-shrink-0 w-72 bg-cream-100/50 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <span className={cn('w-3 h-3 rounded-full', column.color)} />
                    <h2 className="font-semibold text-gray-800">{column.title}</h2>
                    <span className="px-2 py-0.5 bg-cream-200 rounded-full text-xs text-gray-600">
                        {tasks.length}
                    </span>
                </div>
                <button className="p-1 hover:bg-cream-200 rounded-lg transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </button>
            </div>

            <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-3">
                    {tasks.map((task) => (
                        <SortableTaskCard key={task.id} task={task} onClick={() => { }} />
                    ))}
                </div>
            </SortableContext>

            <button
                onClick={onAddTask}
                className="w-full mt-3 p-3 border-2 border-dashed border-gold-200 rounded-xl text-gold-600 hover:bg-cream-100 hover:border-gold-400 transition-all flex items-center justify-center gap-2"
            >
                <Plus className="w-4 h-4" />
                Add task
            </button>
        </div>
    );
}

// Add Task Modal
function AddTaskModal({
    isOpen,
    onClose,
    onAdd
}: {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (task: Partial<Task>) => void;
}) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<Task['priority']>('medium');
    const [category, setCategory] = useState('product');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({
            title,
            description,
            priority,
            category,
            status: 'backlog',
        });
        setTitle('');
        setDescription('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-cream-50 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-gold-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-gray-800">Create New Task</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-cream-200 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Title
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                                    placeholder="Enter task title"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 resize-none"
                                    rows={3}
                                    placeholder="Describe the task"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Priority
                                    </label>
                                    <select
                                        value={priority}
                                        onChange={(e) => setPriority(e.target.value as Task['priority'])}
                                        className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500"
                                    >
                                        <option value="urgent">Urgent</option>
                                        <option value="high">High</option>
                                        <option value="medium">Medium</option>
                                        <option value="low">Low</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Category
                                    </label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full px-4 py-3 bg-cream-100 border border-gold-200 rounded-xl focus:outline-none focus:border-gold-500"
                                    >
                                        <option value="product">Product</option>
                                        <option value="marketing">Marketing</option>
                                        <option value="sales">Sales</option>
                                        <option value="operations">Operations</option>
                                        <option value="hiring">Hiring</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 py-3 bg-cream-200 text-gray-700 rounded-xl font-medium hover:bg-cream-300 transition-colors"
                                >
                                    Cancel
                                </button>
                                <AnimatedButton type="submit" className="flex-1">
                                    Create Task
                                </AnimatedButton>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [activeTask, setActiveTask] = useState<Task | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        const task = tasks.find((t) => t.id === event.active.id);
        if (task) setActiveTask(task);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveTask(null);

        if (!over) return;

        const activeTask = tasks.find((t) => t.id === active.id);
        const overTask = tasks.find((t) => t.id === over.id);

        if (!activeTask) return;

        if (overTask) {
            // Reorder within or across columns
            const activeIndex = tasks.findIndex((t) => t.id === active.id);
            const overIndex = tasks.findIndex((t) => t.id === over.id);

            if (activeTask.status !== overTask.status) {
                // Moving to different column
                setTasks((prev) =>
                    prev.map((t) =>
                        t.id === active.id ? { ...t, status: overTask.status } : t
                    )
                );
            } else {
                // Reorder within same column
                setTasks(arrayMove(tasks, activeIndex, overIndex));
            }
        }
    };

    const handleAddTask = (taskData: Partial<Task>) => {
        const newTask: Task = {
            id: Date.now().toString(),
            title: taskData.title || '',
            description: taskData.description || '',
            status: taskData.status || 'backlog',
            priority: taskData.priority || 'medium',
            category: taskData.category || 'other',
            isAISuggested: false,
        };
        setTasks((prev) => [...prev, newTask]);
    };

    return (
        <div className="min-h-screen">
            <TopBar
                title="Task Board"
                subtitle="Manage and track your startup tasks"
                actionButton={{
                    label: 'Add Task',
                    onClick: () => setIsModalOpen(true),
                }}
            />

            <div className="p-6">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex gap-6 overflow-x-auto pb-4">
                        {columns.map((column) => (
                            <Column
                                key={column.id}
                                column={column}
                                tasks={tasks.filter((t) => t.status === column.id)}
                                onAddTask={() => setIsModalOpen(true)}
                            />
                        ))}
                    </div>

                    <DragOverlay>
                        {activeTask && (
                            <div className="bg-cream-50 rounded-xl p-4 border border-gold-400 shadow-xl rotate-3">
                                <h3 className="font-medium text-gray-800 text-sm">{activeTask.title}</h3>
                            </div>
                        )}
                    </DragOverlay>
                </DndContext>
            </div>

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddTask}
            />
        </div>
    );
}
