import { setupHealthRoute } from './health.js';
import { setupToolsRoutes } from './tools.js';
import { setupExecuteRoute } from './execute.js';

export function setupRoutes(app, apiClient) {
  setupHealthRoute(app);
  setupToolsRoutes(app);
  setupExecuteRoute(app, apiClient);
}
