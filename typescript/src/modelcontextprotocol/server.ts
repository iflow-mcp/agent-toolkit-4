#!/usr/bin/env node

import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import PayPalAgentToolkit from './toolkit.js';

async function main() {
  const accessToken = process.env.PAYPAL_ACCESS_TOKEN;
  
  if (!accessToken) {
    console.error('PAYPAL_ACCESS_TOKEN environment variable is required');
    process.exit(1);
  }

  const server = new PayPalAgentToolkit({
    accessToken: accessToken,
    configuration: {
      actions: {
        invoices: { create: true, list: true, send: true, sendReminder: true, cancel: true, generateQRC: true },
        products: { create: true, list: true, update: true },
        subscriptionPlans: { create: true, list: true, show: true },
        shipment: { create: true, show: true, cancel: true },
        orders: { create: true, get: true },
        disputes: { list: true, get: true },
      },
      context: {}
    }
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("PayPal MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});