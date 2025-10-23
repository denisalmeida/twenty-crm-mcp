import { config } from '../config.js';

export function setupHealthRoute(app) {
  app.get("/health", (req, res) => {
    res.json({ 
      status: "ok", 
      version: config.version 
    });
  });
}
