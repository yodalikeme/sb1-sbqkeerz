import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  paths: {
    name: string;
    path: string;
  }[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ paths }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
      {paths.map((path, index) => (
        <React.Fragment key={path.path}>
          {index > 0 && <ChevronRight className="h-4 w-4" />}
          <Link
            to={path.path}
            className={`hover:text-green-600 transition-colors ${
              index === paths.length - 1 ? 'font-semibold text-green-600' : ''
            }`}
          >
            {path.name}
          </Link>
        </React.Fragment>
      ))}
    </nav>
  );
};