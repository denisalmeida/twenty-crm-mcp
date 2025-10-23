import { executeTool } from '../tools/index.js';
import { logger } from '../utils/logger.js';

export function setupExecuteRoute(app, apiClient) {
  // POST /tools/:toolName - Execute a specific tool
  app.post("/tools/:toolName", async (req, res) => {
    try {
      const toolName = req.params.toolName;
      const params = req.body;

      logger.debug(`REST endpoint called: ${toolName}`, params);

      const result = await executeTool(toolName, params, apiClient);
      
      res.json({ success: true, data: result });
    } catch (error) {
      logger.error(`REST endpoint error:`, error.message);
      res.status(500).json({ success: false, error: error.message });
    }
  });
}
