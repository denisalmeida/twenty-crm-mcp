#!/usr/bin/env node

import { TwentyCRMServer } from './server.js';

const server = new TwentyCRMServer();
server.run().catch(console.error);
