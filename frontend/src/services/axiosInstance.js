import { backendApi } from '../api/axios.js';

/**
 * Backward-compatible bridge for existing service modules.
 * New API modules should import clients from src/api/axios.js directly.
 */
export default backendApi;
