'use client';

import { useState } from 'react';
import styles from './SidebarMenu.module.css';

const menuItems = [
  {
    label: 'Dashboard',
    children: ['Overview', 'Analytics'],
  },
  {
    label: 'Settings',
    children: ['Profile', 'Security'],
  },
  {
    label: 'Help',
    children: ['Documentation', 'Support'],
  },
];


export default function SidebarMenuPage() {

  const [activeTab, setActiveTab] = useState<string[]>(['']);

  const handleClick = (label: string) => {
    if (activeTab.includes(label)) {
      setActiveTab(prev => prev.filter(item => item !== label))
    } else {
      setActiveTab(prev => [...prev, label])
    }
  }

  return (
    <main className={styles.sidebar}>
      <h1>Menu</h1>

      <nav aria-label="Sidebar menu">
        {menuItems.map((item) => (
          <section className={styles.section} key={item.label}>
            <button
              className={styles.parent}
              type="button"
              onClick={() => handleClick(item.label)}
            >
              {item.label}
              <span>{activeTab.includes(item.label) ? '-' : '+'}</span>
            </button>
            {activeTab.includes(item.label) && (
              <ul className={styles.children}>
                {item.children.map((child) => (
                  <li key={child}>{child}</li>
                ))}
              </ul> 
            )}
          </section>
        ))}
      </nav>
    </main>
  );
}