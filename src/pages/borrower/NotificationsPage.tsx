import React from 'react';
import { Bell, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { PageHeader } from '../../components/ui';
import { useNotifications } from '../../hooks/useQueries';
import { useAuthStore } from '../../stores/authStore';
import { format } from 'date-fns';

const ICONS = {
  due_reminder: AlertTriangle,
  payment_confirmed: CheckCircle,
  approval: CheckCircle,
  rejection: AlertTriangle,
  collection_notice: AlertTriangle,
  system: Info,
};
const COLORS = {
  due_reminder: 'text-warning-500',
  payment_confirmed: 'text-success-500',
  approval: 'text-success-500',
  rejection: 'text-danger-500',
  collection_notice: 'text-danger-500',
  system: 'text-secondary-500',
};

export default function NotificationsPage() {
  const { user } = useAuthStore();
  const { data: notifs = [] } = useNotifications(user?.id);

  return (
    <div className="p-6 max-w-3xl">
      <PageHeader title="Notifications" subtitle={`${notifs.filter(n => !n.isRead).length} unread`}
        action={<button className="btn btn-outline btn-sm">Mark All Read</button>}
      />
      <div className="space-y-3">
        {notifs.length === 0 && (
          <div className="text-center py-12 text-primary-400">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No notifications yet.</p>
          </div>
        )}
        {notifs.map(n => {
          const Icon = ICONS[n.type] || Info;
          const color = COLORS[n.type] || 'text-primary-400';
          return (
            <div key={n.id} className={`flex gap-3 p-4 rounded-xl border transition-colors ${!n.isRead ? 'bg-secondary-50 dark:bg-secondary-900/20 border-secondary-200 dark:border-secondary-800' : 'bg-white dark:bg-primary-800 border-primary-200 dark:border-primary-700'}`}>
              <Icon className={`w-5 h-5 ${color} shrink-0 mt-0.5`} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold mb-0.5">{n.title}</div>
                <div className="text-sm text-primary-500 leading-relaxed">{n.message}</div>
                <div className="text-xs text-primary-400 mt-1">{format(new Date(n.createdAt), 'MMM d, yyyy h:mm aa')}</div>
              </div>
              {!n.isRead && <div className="w-2 h-2 rounded-full bg-secondary-600 mt-1.5 shrink-0" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
