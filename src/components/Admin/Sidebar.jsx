import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
import ChartFillIcon from '../../Assets/icons/Chart_fill.png';
import StructureIcon from '../../Assets/icons/Structure.png';
import UserIcon from '../../Assets/icons/User.png';
import MaterielIcon from '../../Assets/icons/Materiel.png';
import FolderIcon from '../../Assets/icons/Folder.png';
import LogoutIcon from '../../Assets/icons/Logout.png';
import ControlIcon from '../../Assets/icons/control.png';
import OncfIcon from '../../Assets/icons/oncf.png';

const sidebarVariants = {
  open: {
    width: '18rem', // 72
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20
    }
  },
  closed: {
    width: '5rem', // 20
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20
    }
  }
};

const dropdownVariants = {
  open: {
    opacity: 1,
    height: 'auto',
    transition: {
      duration: 0.3
    }
  },
  closed: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.3
    }
  }
};

const menuItemVariants = {
  open: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.05
    }
  }),
  closed: {
    opacity: 0,
    x: -20
  }
};

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [dropdowns, setDropdowns] = useState({
    users: false,
    criteres: false,
    structure: false,
    materiel: false
  });

  const navigate = useNavigate();
  const location = useLocation();

  const toggleDropdown = (key) => {
    setDropdowns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isActiveRoute = (route) => {
    return location.pathname === route;
  };

  const renderDropdownItem = (icon, label, key, items) => (
    <>
      <motion.li
        onClick={() => toggleDropdown(key)}
        className={`flex items-center gap-4 p-2 cursor-pointer ${
          !open ? 'justify-center' : ''
        } group hover:bg-blue-00 rounded-md transition-all duration-300 mt-2`}
        variants={menuItemVariants}
        custom={0}
        initial="closed"
        animate={open ? 'open' : 'closed'}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <img src={icon} className="group-hover:scale-110" alt={label} />
        {open && (
          <span className="text-white group-hover:font-bold flex-1 flex justify-between items-center">
            {label}
            <span
              className={`w-4 transform transition-transform duration-300 ${
                dropdowns[key] ? 'rotate-180' : ''
              } text-[10px]`}
            >
              ▼
            </span>
          </span>
        )}
      </motion.li>

      <AnimatePresence>
        {dropdowns[key] && open && (
          <motion.ul
            className="ml-8 mt-1 space-y-1 overflow-hidden"
            variants={dropdownVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            {items.map((item, index) => {
              const route = item.props.onClick ? item.props.onClick.toString().match(/navigate\('([^']+)'\)/)?.[1] : null;
              const isActive = route ? isActiveRoute(route) : false;
              return (
                <motion.li
                  key={item.key || item}
                  className={`text-sm text-white p-2 rounded-md cursor-pointer transition-all duration-300 ${
                    isActive ? 'bg-blue-700 font-bold' : 'hover:bg-blue-700'
                  }`}
                  onClick={() => {
                    if (item.props.onClick) {
                      item.props.onClick();
                    }
                  }}
                  variants={menuItemVariants}
                  custom={index + 1}
                  initial="closed"
                  animate={open ? 'open' : 'closed'}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      navigate('/login');
    }
  };

  return (
    <div className="flex">
      <motion.div
        className="h-screen overflow-y-auto scrollbar-hide relative p-4 bg-dark-purple overflow-x-hidden"
        variants={sidebarVariants}
        initial={false}
        animate={open ? 'open' : 'closed'}
      >
        {/* Control Button */}
        <img
          src={ControlIcon}
          onClick={() => setOpen(!open)}
          className={`
            w-[25px] h-[25px]
            absolute top-6 -right-[12px] z-50
            border-2 border-white bg-white
            rounded-full shadow-md cursor-pointer
            transition-transform duration-500
            ${!open ? 'rotate-180' : ''}
          `}
          alt="toggle"
        />

        {/* Logo */}
        <div className="flex gap-4 items-center">
          <motion.img
            src={OncfIcon}
            className="w-[100px]"
            animate={{ rotate: 0 }}
            transition={{ duration: 0.5 }}
            alt="logo"
          />
        </div>

        {/* Menu */}
        <ul className="mt-10">
          {/* Dashboard */}
          <motion.li
            className={`flex items-center gap-4 p-2 cursor-pointer ${
              !open ? 'justify-center' : ''
            } group hover:bg-blue-800 rounded-md transition-all duration-300 mt-2 ${
              isActiveRoute('/dashboard') ? 'bg-blue-700 font-bold' : ''
            }`}
            onClick={() => navigate('/dashboard')}
            variants={menuItemVariants}
            custom={0}
            initial="closed"
            animate={open ? 'open' : 'closed'}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img src={ChartFillIcon} className="group-hover:scale-110" alt="Dashboard" />
            {open && <span className="text-white group-hover:font-bold">Tableau de Bord</span>}
          </motion.li>

          {/* Dropdowns */}
          {renderDropdownItem(UserIcon, 'Users', 'users', [
            <span key="admin-management" onClick={() => navigate('/admin-management')} className="cursor-pointer">Admin</span>,
            <span key="admin-etablissement-management" onClick={() => navigate('/admin-etablissement-management')} className="cursor-pointer">Admin Établissement</span>,
            <span key="inspecteur-management" onClick={() => navigate('/inspecteur-management')} className="cursor-pointer">Inspecteur</span>,
            <span key="kn1-management" onClick={() => navigate('/kn1-management')} className="cursor-pointer">Responsable KN1</span>,
            <span key="kn2-management" onClick={() => navigate('/kn2-management')} className="cursor-pointer">Responsable KN2</span>,
            <span key="kn3-management" onClick={() => navigate('/kn3-management')} className="cursor-pointer">Responsable KN3</span>,
            <span key="collaborateur-management" onClick={() => navigate('/collaborateur-management')} className="cursor-pointer">Collaborateur</span>
          ])}

          {renderDropdownItem(FolderIcon, 'Critères et points de contrôle', 'criteres', [
            <span key="controle-a-priori" onClick={() => navigate('/controle-a-priori')} className="cursor-pointer">à priori</span>,
            <span key="controle-sur-vif" onClick={() => navigate('/controle-sur-vif')} className="cursor-pointer">sur le vif</span>,
            <span key="controle-a-posteriori" onClick={() => navigate('/controle-a-posteriori')} className="cursor-pointer">à posteriori</span>
          ])}

          {renderDropdownItem(StructureIcon, 'Structure', 'structure', [
            <span key="etablissement-management" onClick={() => navigate('/etablissement-management')} className="cursor-pointer">Etablissements</span>,
            <span key="centre-management" onClick={() => navigate('/centre-management')} className="cursor-pointer">Centres</span>,
            <span key="antenne-management" onClick={() => navigate('/antenne-management')} className="cursor-pointer">Antennes</span>,
            <span key="departement-management" onClick={() => navigate('/departement-management')} className="cursor-pointer">Départements</span>,
            <span key="service-management" onClick={() => navigate('/service-management')} className="cursor-pointer">Services</span>
          ])}

          {renderDropdownItem(MaterielIcon, 'Matériel', 'materiel', [
            <span key="engin-moteur-management" onClick={() => navigate('/engin-moteur-management')} className="cursor-pointer">Engins Moteurs</span>,
            <span key="site-production-management" onClick={() => navigate('/site-production-management')} className="cursor-pointer">Sites de production</span>,
            <span key="ligne-management" onClick={() => navigate('/ligne-management')} className="cursor-pointer">Lignes</span>
          ])}

          <li
            onClick={handleLogout}
            className={`flex items-center gap-4 p-2 cursor-pointer ${
              !open ? 'justify-center' : ''
            } group hover:bg-blue-800 rounded-md transition-all duration-300 mt-9`}
          >
            <img src={LogoutIcon} className="group-hover:scale-110" alt="Logout" />
            {open && <span className="text-white group-hover:font-bold">Logout</span>}
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Sidebar;
