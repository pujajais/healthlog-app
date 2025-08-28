
import React, { useState, useEffect } from 'react';
import { Sidebar } from './layout/Sidebar';
import { ChatInterface } from './chat/ChatInterface';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MainApp() {
  const [currentPage, setCurrentPage] = useState('chat');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarCollapsed(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const renderPageContent = () => {
    switch (currentPage) {
      case 'chat':
        return <ChatInterface />;
      case 'insights':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Health Insights</h1>
            <Card className="p-4">
              <p className="text-muted-foreground">
                Your patterns and predictions will appear here.
              </p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border p-4">
                  <div className="text-sm font-medium">Weekly trend</div>
                  <div className="text-xs text-muted-foreground">No data yet</div>
                </div>
                <div className="rounded-lg border p-4">
                  <div className="text-sm font-medium">Top symptoms</div>
                  <div className="text-xs text-muted-foreground">Start logging to see insights</div>
                </div>
              </div>
            </Card>
          </div>
        );
      case 'timeline':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Symptom Timeline</h1>
            <Card className="p-4 space-y-4">
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium">Today</div>
                <div className="text-xs text-muted-foreground">No entries yet</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium">Yesterday</div>
                <div className="text-xs text-muted-foreground">Try logging via Chat</div>
              </div>
            </Card>
          </div>
        );
      case 'care-plan':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Care Plan</h1>
            <Card className="p-4 space-y-3">
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium">Goals</div>
                <div className="text-xs text-muted-foreground">Add your treatment goals</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium">Medications</div>
                <div className="text-xs text-muted-foreground">No medications added</div>
              </div>
            </Card>
          </div>
        );
      case 'reports':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Medical Reports</h1>
            <Card className="p-4">
              <p className="text-muted-foreground">Export your health data for doctors here.</p>
              <div className="mt-4 rounded-lg border p-4 text-sm">
                Coming soon — export PDF/CSV.
              </div>
            </Card>
          </div>
        );
      case 'records':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Medical Records</h1>
            <Card className="p-4">
              <p className="text-muted-foreground">Upload and manage your medical files here.</p>
              <div className="mt-4 rounded-lg border p-4 text-sm">
                Demo only — use the chat “Photo” or “Paperclip” to attach locally.
              </div>
            </Card>
          </div>
        );
      case 'settings':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Settings</h1>
            <Card className="p-4">
              <p className="text-muted-foreground">Manage your account and preferences here.</p>
            </Card>
          </div>
        );
      case 'help':
        return (
          <div className="p-6 md:p-8 space-y-6">
            <h1 className="text-2xl font-bold">Help & Support</h1>
            <Card className="p-4">
              <p className="text-muted-foreground">Find answers and get support here.</p>
            </Card>
          </div>
        );
      default:
        return <ChatInterface />;
    }
  };

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Mobile Menu Button */}
      {isMobile && (
        <Button
          variant="ghost"
          className="fixed top-4 left-4 z-50 md:hidden"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          {sidebarCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
        </Button>
      )}

      {/* Sidebar */}
      <div className={cn(
        "relative transition-all duration-300",
        isMobile ? (sidebarCollapsed ? "w-0" : "w-64") : (sidebarCollapsed ? "w-16" : "w-64")
      )}>
        <div className={cn(
          "fixed h-full transition-transform duration-300",
          isMobile ? (sidebarCollapsed ? "-translate-x-full w-64" : "translate-x-0 w-64") : "w-full"
        )}>
          <Sidebar
            currentPage={currentPage}
            onPageChange={(page) => {
              setCurrentPage(page);
              if (isMobile) setSidebarCollapsed(true);
            }}
            isCollapsed={!isMobile && sidebarCollapsed}
          />
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobile && !sidebarCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 bg-white shadow-sm">
          {renderPageContent()}
        </div>
      </div>
    </div>
  );
}
