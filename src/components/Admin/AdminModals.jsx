import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const AddAdminModal = ({
  show,
  onClose,
  formData,
  setFormData,
  imagePreview,
  setImagePreview,
  onSubmit,
  showPassword,
  setShowPassword,
  organizations,
}) => {
  if (!show) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePhoto: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-labelledby="add-admin-title">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 id="add-admin-title" className="text-xl font-bold mb-4">Nouvel Administrateur</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium" htmlFor="profilePhoto">Photo de profil</label>
            <input id="profilePhoto" type="file" accept="image/*" onChange={handleImageChange} />
            {imagePreview && <img src={imagePreview} alt="Preview" className="mt-2 w-20 h-20 rounded-full" />}
          </div>
          <div className="flex gap-2">
            <input name="firstName" placeholder="Prénom" onChange={handleInputChange} value={formData.firstName} className="w-1/2 px-3 py-2 border rounded" required />
            <input name="lastName" placeholder="Nom" onChange={handleInputChange} value={formData.lastName} className="w-1/2 px-3 py-2 border rounded" required />
          </div>
          <input name="employeeNumber" placeholder="Matricule" onChange={handleInputChange} value={formData.employeeNumber} className="w-full px-3 py-2 border rounded" required />
          <input name="email" type="email" placeholder="Email" onChange={handleInputChange} value={formData.email} className="w-full px-3 py-2 border rounded" required />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Mot de passe"
              onChange={handleInputChange}
              value={formData.password}
              className="w-full px-3 py-2 border rounded pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-2.5 text-gray-500"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <select name="organization" onChange={handleInputChange} value={formData.organization} className="w-full px-3 py-2 border rounded" required>
            <option value="">Choisir un établissement</option>
            {organizations.map((org) => (
              <option key={org} value={org}>{org}</option>
            ))}
          </select>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Ajouter</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const EditAdminModal = ({
  show,
  onClose,
  formData,
  setFormData,
  imagePreview,
  setImagePreview,
  onSubmit,
  showPassword,
  setShowPassword,
  organizations,
}) => {
  if (!show) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePhoto: file });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-labelledby="edit-admin-title">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 id="edit-admin-title" className="text-xl font-bold mb-4">Modifier Administrateur</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium" htmlFor="profilePhotoEdit">Photo de profil</label>
            <input id="profilePhotoEdit" type="file" accept="image/*" onChange={handleImageChange} />
            {imagePreview && <img src={imagePreview} alt="Preview" className="mt-2 w-20 h-20 rounded-full" />}
          </div>
          <div className="flex gap-2">
            <input name="firstName" placeholder="Prénom" onChange={handleInputChange} value={formData.firstName} className="w-1/2 px-3 py-2 border rounded" required />
            <input name="lastName" placeholder="Nom" onChange={handleInputChange} value={formData.lastName} className="w-1/2 px-3 py-2 border rounded" required />
          </div>
          <input name="employeeNumber" placeholder="Matricule" onChange={handleInputChange} value={formData.employeeNumber} className="w-full px-3 py-2 border rounded" required />
          <input name="email" type="email" placeholder="Email" onChange={handleInputChange} value={formData.email} className="w-full px-3 py-2 border rounded" required />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Mot de passe"
              onChange={handleInputChange}
              value={formData.password}
              className="w-full px-3 py-2 border rounded pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-2.5 text-gray-500"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <select name="organization" onChange={handleInputChange} value={formData.organization} className="w-full px-3 py-2 border rounded" required>
            <option value="">Choisir un établissement</option>
            {organizations.map((org) => (
              <option key={org} value={org}>{org}</option>
            ))}
          </select>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Enregistrer</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const DeleteAdminModal = ({ show, onClose, onConfirm, admin }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-labelledby="delete-admin-title">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full shadow-lg">
        <h2 id="delete-admin-title" className="text-lg font-semibold mb-4">Confirmer la suppression</h2>
        <p>Supprimer <strong>{admin.firstName} {admin.lastName}</strong> ?</p>
        <div className="mt-6 flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Supprimer</button>
        </div>
      </div>
    </div>
  );
};
