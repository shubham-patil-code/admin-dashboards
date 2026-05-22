import React from 'react';
import './Sidebar.css';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  UserCog,
  CreditCard,
  Package,
  BarChart3,
  Bell,
  LogOut,
  Activity,
  HeadphonesIcon,
  X,
  PanelLeftClose,
  PanelLeftOpen,

} from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBadges } from '../../context/BadgeContext';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Patients', icon: Users, path: '/patients' },
  { name: 'Appointments', icon: CalendarDays, path: '/appointments', badgeKey: 'appointments' },
  { name: 'Doctors & Staff', icon: UserCog, path: '/staff' },
  { name: 'Billing', icon: CreditCard, path: '/billing', roles: ['superadmin', 'admin'] },
  { name: 'Inventory', icon: Package, path: '/inventory', badgeKey: 'inventory', roles: ['superadmin', 'admin'] },
  { name: 'Reports', icon: BarChart3, path: '/reports', badgeKey: 'reports' },
  { name: 'Notifications', icon: Bell, path: '/notifications', badgeKey: 'notifications' },
];

const BadgePill = ({ count, collapsed }) => {
  if (!count || count <= 0) return null;
  const display = count > 99 ? '99+' : count;

  return (
    <span
      className={[
        'sidebar-badge',
        collapsed ? 'sidebar-badge--collapsed' : '',
      ].join(' ')}
      aria-label={`${count} actionable items`}
    >
      {!collapsed && display}
      <span className="sidebar-badge__pulse" />
    </span>
  );
};

const Sidebar = ({ open, collapsed, onClose, onToggleCollapse }) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { badges } = useBadges();

  const visibleItems = navItems.filter((item) => !item.roles || item.roles.includes(user?.role));

  const isActivePath = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard' || location.pathname === '/';
    return location.pathname === path;
  };

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close sidebar"
        className={`fixed inset-0 bg-slate-900/50 z-30 md:hidden ${open ? 'block' : 'hidden'}`}
      />

      <aside
        className={[
          'sidebar-root',
          collapsed ? 'sidebar-root--collapsed' : 'sidebar-root--expanded',
          open ? 'sidebar-root--open' : 'sidebar-root--closed',
        ].join(' ')}
      >
        {/* Logo Area */}
        <div className="sidebar-header">
          <div className="sidebar-header__brand">
            <div className="sidebar-header__logo">
              <Activity size={24} />
            </div>
            <div className={collapsed ? 'hidden' : 'sidebar-header__text'}>
              <h1 className="sidebar-header__title">NexaCare</h1>
              <p className="sidebar-header__subtitle">Hospital Admin</p>
            </div>
          </div>

          <div className="sidebar-header__actions">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="sidebar-header__toggle hidden md:inline-flex"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="sidebar-header__close md:hidden"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Section Label */}
        {/* {!collapsed && (
          <div className="sidebar-section-label">
            MAIN MENU
          </div>
        )} */}

        {/* Navigation */}
        <nav className="sidebar-nav">
          {visibleItems.map((item) => {
            const isActive = isActivePath(item.path);
            const badgeCount = item.badgeKey ? (badges[item.badgeKey] || 0) : 0;

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={[
                  'sidebar-nav__item',
                  isActive ? 'sidebar-nav__item--active' : '',
                ].join(' ')}
                title={collapsed ? `${item.name}${badgeCount ? ` (${badgeCount})` : ''}` : undefined}
              >
                <div className="sidebar-nav__item-left">
                  <div className={`sidebar-nav__icon ${isActive ? 'sidebar-nav__icon--active' : ''}`}>
                    <item.icon size={18} />
                  </div>
                  {!collapsed && (
                    <span className="sidebar-nav__label">{item.name}</span>
                  )}
                </div>
                <BadgePill count={badgeCount} collapsed={collapsed} />
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="sidebar-divider" />

        {/* Logout */}
        <div className="sidebar-footer-actions">
          <button
            type="button"
            onClick={() => {
              logout();
              onClose();
            }}
            className="sidebar-nav__item sidebar-nav__item--logout"
            title={collapsed ? 'Logout' : undefined}
          >
            <div className="sidebar-nav__item-left">
              <div className="sidebar-nav__icon sidebar-nav__icon--logout">
                <LogOut size={18} />
              </div>
              {!collapsed && <span className="sidebar-nav__label">Logout</span>}
            </div>
          </button>
        </div>

        {/* Need Help Card */}
        {!collapsed && (
          <div className="sidebar-help">
            <div className="sidebar-help__card">
              <div className="sidebar-help__icon">
                <HeadphonesIcon size={20} />
              </div>
              <div className="sidebar-help__text">
                <p className="sidebar-help__title">Need Help?</p>
                <p className="sidebar-help__subtitle">Contact Support</p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
