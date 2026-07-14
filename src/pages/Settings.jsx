import React, { useState } from 'react'
import { Settings as SettingsIcon, User, Bell, CreditCard, Shield, Save } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'
import { useToast } from '../hooks/useToast.jsx'

const tabs = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'billing', label: 'Billing', icon: CreditCard },
  { key: 'security', label: 'Security', icon: Shield },
]

export default function Settings() {
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState('profile')

  const handleSave = (e) => {
    e.preventDefault()
    showToast('Settings saved successfully.', 'success')
  }

  return (
    <div className="animate-fadeUp">
      <PageHeader
        eyebrow={
          <>
            <SettingsIcon className="h-3 w-3" /> Account
          </>
        }
        title="Settings"
        description="Manage your profile, notification preferences, billing, and security settings."
        icon={SettingsIcon}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <Card className="h-fit lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                  activeTab === t.key
                    ? 'bg-gradient-to-r from-primary/20 to-primary/5 text-white shadow-[inset_0_0_0_1px_rgba(37,99,235,0.35)]'
                    : 'text-gray-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </nav>
        </Card>

        <Card className="lg:col-span-3">
          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-5">
              <h3 className="font-display text-base font-semibold text-white">Profile Information</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input label="Full Name" defaultValue="Jordan Silva" />
                <Input label="Email Address" type="email" defaultValue="jordan@marketplaceai.io" />
                <Input label="Company" defaultValue="Marketplace AI Suite" />
                <Input label="Time Zone" defaultValue="UTC+05:00" />
              </div>
              <div className="pt-2">
                <Button type="submit" icon={Save}>
                  Save Changes
                </Button>
              </div>
            </form>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-5">
              <h3 className="font-display text-base font-semibold text-white">Notification Preferences</h3>
              {['Weekly performance summary', 'AI credit usage alerts', 'New feature announcements', 'Pricing drop alerts'].map((label) => (
                <label key={label} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <span className="text-sm text-gray-300">{label}</span>
                  <input type="checkbox" defaultChecked className="h-4 w-4 accent-primary" />
                </label>
              ))}
              <Button icon={Save} onClick={() => showToast('Notification preferences saved.', 'success')}>
                Save Changes
              </Button>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-5">
              <h3 className="font-display text-base font-semibold text-white">Billing & Plan</h3>
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-5">
                <p className="text-sm font-semibold text-primary-light">Pro Plan — $49/month</p>
                <p className="mt-1 text-xs text-gray-400">2,000 AI credits · Renews on Aug 14, 2026</p>
              </div>
              <Button variant="ghost">Manage Subscription</Button>
            </div>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handleSave} className="space-y-5">
              <h3 className="font-display text-base font-semibold text-white">Security</h3>
              <Input label="Current Password" type="password" placeholder="••••••••" />
              <Input label="New Password" type="password" placeholder="••••••••" />
              <Button type="submit" icon={Save}>
                Update Password
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  )
}
