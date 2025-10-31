import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const AdminTable = ({ admins, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3">Photo</th>
            <th className="px-6 py-3">Matricule</th>
            <th className="px-6 py-3">Prénom</th>
            <th className="px-6 py-3">Nom</th>
            <th className="px-6 py-3">Email</th>
            <th className="px-6 py-3">Etablissement</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin) => (
            <tr key={admin.id}>
              <td className="px-6 py-4">
                <img src={admin.profilePhoto} alt={`${admin.firstName} ${admin.lastName}`} className="w-10 h-10 rounded-full" />
              </td>
              <td className="px-6 py-4">{admin.employeeNumber}</td>
              <td className="px-6 py-4">{admin.firstName}</td>
              <td className="px-6 py-4">{admin.lastName}</td>
              <td className="px-6 py-4">{admin.email}</td>
              <td className="px-6 py-4">{admin.organization}</td>
              <td className="px-6 py-4 flex gap-3">
                <button onClick={() => onEdit(admin)} className="text-blue-600" aria-label={`Edit ${admin.firstName} ${admin.lastName}`}>
                  <Edit2 size={18} />
                </button>
                <button onClick={() => onDelete(admin)} className="text-red-600" aria-label={`Delete ${admin.firstName} ${admin.lastName}`}>
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default React.memo(AdminTable);
