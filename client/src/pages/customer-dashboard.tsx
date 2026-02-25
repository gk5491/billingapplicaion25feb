import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuthStore } from "@/store/authStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, FileText, ShoppingCart, User, IndianRupee, Clock, ArrowRight } from "lucide-react";

interface DashboardStats {
    outstandingReceivables: number;
    unusedCredits: number;
    totalInvoices: number;
    pendingQuotes: number;
    recentActivities: any[];
}

export default function CustomerDashboard() {
    const [, setLocation] = useLocation();
    const { user, token } = useAuthStore();
    const [stats, setStats] = useState<DashboardStats>({
        outstandingReceivables: 0,
        unusedCredits: 0,
        totalInvoices: 0,
        pendingQuotes: 0,
        recentActivities: []
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const url = user?.role === 'super_admin' && user?.selectedCustomerId
                    ? `/api/flow/customer-dashboard?customerId=${user.selectedCustomerId}`
                    : "/api/flow/customer-dashboard";
                
                const res = await fetch(url, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data.success) setStats(data.data);
                }
            } catch (err) {
                console.error("Failed to load dashboard:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDashboard();
    }, [token, user?.selectedCustomerId]);

    const statCards = [
        {
            title: "Outstanding Receivables",
            value: `₹${stats.outstandingReceivables.toLocaleString("en-IN")}`,
            icon: IndianRupee,
            color: "text-red-600",
            bg: "bg-red-50",
            href: "/customer/invoices",
        },
        {
            title: "Unused Credits",
            value: `₹${stats.unusedCredits.toLocaleString("en-IN")}`,
            icon: Package,
            color: "text-green-600",
            bg: "bg-green-50",
            href: "/customer/receipts",
        },
        {
            title: "Total Invoices",
            value: stats.totalInvoices,
            icon: FileText,
            color: "text-blue-600",
            bg: "bg-blue-50",
            href: "/customer/invoices",
        },
        {
            title: "Pending Quotes",
            value: stats.pendingQuotes,
            icon: ShoppingCart,
            color: "text-purple-600",
            bg: "bg-purple-50",
            href: "/customer/quotes",
        },
    ];

    const menuItems = [
        {
            title: "My Profile",
            description: "Manage your contact details and address",
            icon: User,
            href: "/customer/profile",
            color: "text-blue-500",
            bg: "bg-blue-50"
        },
        {
            title: "Request Items",
            description: "Request a new quote for products or services",
            icon: ShoppingCart,
            href: "/customer/request",
            color: "text-green-500",
            bg: "bg-green-50"
        },
        {
            title: "My Quotes",
            description: "View and approve estimates sent to you",
            icon: FileText,
            href: "/customer/quotes",
            color: "text-purple-500",
            bg: "bg-purple-50"
        },
        {
            title: "My Invoices",
            description: "View and pay your invoices",
            icon: Package,
            href: "/customer/invoices",
            color: "text-orange-500",
            bg: "bg-orange-50"
        }
    ];

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900" data-testid="text-customer-dashboard-title">
                    Customer Dashboard
                </h1>
                <p className="text-slate-500 mt-1">
                    {user?.role === 'super_admin' && user?.selectedCustomerId ? "Viewing as Customer" : `Welcome back, ${user?.name}`}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((card) => (
                    <Card
                        key={card.title}
                        className="hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => setLocation(card.href)}
                    >
                        <CardContent className="p-5">
                            <div className="flex items-center justify-between">
                                <div className={`p-2.5 rounded-lg ${card.bg}`}>
                                    <card.icon className={`h-5 w-5 ${card.color}`} />
                                </div>
                                <ArrowRight className="h-4 w-4 text-slate-300" />
                            </div>
                            <div className="mt-3">
                                <p className="text-sm text-slate-500">{card.title}</p>
                                <p className="text-2xl font-bold text-slate-900 mt-1">{isLoading ? "..." : card.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {menuItems.map((item) => (
                    <Card key={item.title} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation(item.href)}>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <div className={`p-3 rounded-lg ${item.bg}`}>
                                <item.icon className={`w-6 h-6 ${item.color}`} />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{item.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-slate-500">{item.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Clock className="h-5 w-5 text-slate-400" />
                        Recent Activity
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p className="text-slate-400 text-sm">Loading...</p>
                    ) : stats.recentActivities.length === 0 ? (
                        <p className="text-slate-400 text-sm text-center py-8">No recent activity</p>
                    ) : (
                        <div className="space-y-3">
                            {stats.recentActivities.map((activity: any) => (
                                <div key={activity.id} className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-0">
                                    <div className="h-2 w-2 rounded-full bg-blue-400 mt-2 shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-slate-700">{activity.description}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">{new Date(activity.date).toLocaleDateString("en-IN")}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
