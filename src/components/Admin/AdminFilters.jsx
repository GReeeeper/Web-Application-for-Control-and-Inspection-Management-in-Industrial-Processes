import React from 'react';

const AdminFilters = ({
  filterName,
  setFilterName,
  filterEmployeeNumber,
  setFilterEmployeeNumber,
  filterOrganization,
  setFilterOrganization,
  organizations,
}) => {
  return (
    <div className="mb-4 flex flex-wrap gap-4">
      <input
        type="text"
        placeholder="Filtrer par nom ou prénom"
        value={filterName}
        onChange={(e) => setFilterName(e.target.value)}
        className="px-4 py-2 border rounded w-64"
        aria-label="Filter by name or first name"
      />
      <input
        type="text"
        placeholder="Filtrer par matricule"
        value={filterEmployeeNumber}
        onChange={(e) => setFilterEmployeeNumber(e.target.value)}
        className="px-4 py-2 border rounded w-48"
        aria-label="Filter by employee number"
      />
      <select
        value={filterOrganization}
        onChange={(e) => setFilterOrganization(e.target.value)}
        className="px-4 py-2 border rounded w-64"
        aria-label="Filter by organization"
      >
        <option value="">Tous les établissements</option>
        {organizations.map((org) => (
          <option key={org} value={org}>{org}</option>
        ))}
      </select>
    </div>
  );
};

export default React.memo(AdminFilters);
