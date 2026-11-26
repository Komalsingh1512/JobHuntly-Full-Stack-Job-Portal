import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t-2 border-blue-200 bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link to="/" className="font-bold text-blue-600">
              JobHuntly
            </Link>
            <p className="mt-1 text-sm text-gray-500">
              A simple job portal for finding your next opportunity.
            </p>
          </div>
          <div className="flex gap-4 text-sm text-gray-500">
            <Link to="/find-jobs" className="hover:text-blue-600">
              Jobs
            </Link>
            <Link to="/portal" className="hover:text-blue-600">
              Portal
            </Link>
            <Link to="/admin" className="hover:text-blue-600">
              Admin
            </Link>
          </div>
        </div>
        <div className="mt-4 border-t border-gray-200 pt-4 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} JobHuntly - Final Year Project
        </div>
      </div>
    </footer>
  );
};

export default Footer;
