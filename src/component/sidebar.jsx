import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Settings, ChevronDown, ChevronRight,
    Layers, Box, User, PanelLeftClose, PanelLeftOpen
} from 'lucide-react';

const Sidebar = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [openMenus, setOpenMenus] = useState({});
    const location = useLocation();

    const toggleSubMenu = (label) => {
        setOpenMenus(prev => ({ ...prev, [label]: !prev[label] }));
    };

    // Added 'color' and 'bg' properties to each item for a colorful UI
    const menuConfig = [
        {
            label: 'Dashboard',
            icon: <LayoutDashboard size={20} />,
            path: '/underdevelopment',
            color: 'text-indigo-600',
            activeBg: 'bg-indigo-600'
        },
        {
            label: 'Core',
            icon: <Layers size={20} />,
            color: 'text-emerald-600',
            activeBg: 'bg-emerald-600',
            subItems: [
                { label: 'Preform Entry', path: '/core/preformentry' },
                { label: 'Sinter Entry', path: '/core/sinterentry' },
                { label: 'Core Soaking Entry', path: '/core/soakingentry' },
                { label: 'Production & Draw', path: '/core/drawproduction' },
                { label: 'Deviation Entry', path: '/core/deviationentry' },
                { label: 'Cunsomption', path: '/core/nitrogencunsumption' },
                { label: 'ChangeOver', path: '/core/changeoverentry' },
            ]
        },
        {
            label: 'SOC',
            icon: <Box size={20} />,
            color: 'text-orange-600',
            activeBg: 'bg-orange-600',
            subItems: [
                { label: 'Allocation', path: '/soc/allocation' },
                { label: 'Deposition', path: '/soc/deposition' },
                { label: 'Hold List', path: '/soc/holdlist' },
                { label: 'Sinter Allocation', path: '/soc/preformallocation' },
                { label: 'Frame Perform Join', path: '/soc/preformjoin' },
                { label: 'Assembly Preparation', path: '/soc/assemblypreparation' },
                { label: 'SOC Deposition', path: '/soc/socdeposition' },
                { label: 'SOC Soaking', path: '/soc/socsoaking' },
                { label: 'Streching Diameter ', path: '/soc/streching' },
                { label: 'Precone Entry ', path: '/soc/socpreconeentry' },
                { label: 'Cone Preparation ', path: '/soc/coneoreparation' },
                { label: 'Felcon Entry ', path: '/soc/felconentry' },
                { label: 'Rework', path: '/soc/rework' },
                { label: 'Tube Installation', path: '/soc/tubeinstallation' },
                { label: 'Top Handle Preparation', path: '/soc/tophandlepre' },
                { label: 'Chlorine Toner Entry', path: '/soc/chlorinetonerentry'},
                { label: 'Sinter Temp Entry', path: '/soc/sintertempentry'},
                { label: 'Acid Charging Entry', path: '/soc/chargingrecordentry'},
                { label: 'Deposition Root Cause', path: '/soc/depositonrootcause'},
                { label: 'Top Plate Change', path: '/soc/topplatechangeentry'}
            ]
        },
        {
            label: 'Users',
            icon: <User size={20} />,
            path: '/underdevelopment',
            color: 'text-pink-600',
            activeBg: 'bg-pink-600'
        },
        {
            label: 'Settings',
            icon: <Settings size={20} />,
            path: '/underdevelopment',
            color: 'text-slate-600',
            activeBg: 'bg-slate-600'
        },
    ];

    return (
        <div className={`bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-72'}`}>

            {/* Sidebar Header with a colorful Gradient Text */}
            <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-900">
                {!isCollapsed && (
                    <span className="font-black text-xl bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent tracking-tighter">
                        MES_PORTAL
                    </span>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 transition-all shadow-lg"
                >
                    {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2 custom-scrollbar">
                {menuConfig.map((item) => {
                    const isMenuOpen = openMenus[item.label];
                    const isItemActive = location.pathname.startsWith(item.path) ||
                        (item.subItems?.some(sub => location.pathname === sub.path));

                    return (
                        <div key={item.label} className="mb-1">
                            {item.subItems ? (
                                /* Group Item */
                                <div>
                                    <button
                                        onClick={() => isCollapsed ? setIsCollapsed(false) : toggleSubMenu(item.label)}
                                        className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${isMenuOpen ? 'bg-slate-800/50' : 'hover:bg-slate-800/30'
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-lg ${isItemActive ? `${item.activeBg} text-white` : `bg-slate-800 ${item.color}`}`}>
                                                {item.icon}
                                            </div>
                                            {!isCollapsed && <span className={`font-semibold ${isItemActive ? 'text-white' : 'text-slate-400'}`}>{item.label}</span>}
                                        </div>
                                        {!isCollapsed && (
                                            <span className="text-slate-500">{isMenuOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</span>
                                        )}
                                    </button>

                                    {/* Sub-menu with vibrant left border */}
                                    {!isCollapsed && isMenuOpen && (
                                        <div className={`ml-8 mt-2 space-y-1 border-l-2 border-dashed border-slate-700 pl-4`}>
                                            {item.subItems.map((sub) => (
                                                <Link
                                                    key={sub.label}
                                                    to={sub.path}
                                                    className={`block p-2 text-sm rounded-lg transition-all ${location.pathname === sub.path
                                                            ? `${item.color} font-bold bg-slate-800/40`
                                                            : 'text-slate-500 hover:text-slate-300'
                                                        }`}
                                                >
                                                    • {sub.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                /* Single Item */
                                <Link
                                    to={item.path}
                                    className={`flex items-center gap-4 p-3 rounded-xl transition-all ${location.pathname === item.path
                                            ? `${item.activeBg} text-white shadow-lg shadow-indigo-500/20`
                                            : 'hover:bg-slate-800/50 text-slate-400'
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${location.pathname === item.path ? 'bg-white/20' : `bg-slate-800 ${item.color}`}`}>
                                        {item.icon}
                                    </div>
                                    {!isCollapsed && <span className="font-semibold">{item.label}</span>}
                                </Link>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Sidebar;