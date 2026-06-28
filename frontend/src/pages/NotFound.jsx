import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CloudOff } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import { ROUTES } from '../constants/routes.js';

const NotFound = () => (
  <div className="min-h-[60vh] flex items-center justify-center px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-12 text-center max-w-md flex flex-col items-center gap-6"
    >
      <CloudOff className="w-16 h-16 text-text-muted" strokeWidth={1.5} />
      <div>
        <h1 className="text-6xl font-bold text-text-primary mb-2">404</h1>
        <p className="text-text-secondary">This forecast doesn&apos;t exist.</p>
      </div>
      <Link to={ROUTES.HOME}>
        <Button>Back to SkyFlow</Button>
      </Link>
    </motion.div>
  </div>
);

export default NotFound;
