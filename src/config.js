export const config = {
  name: "twenty-crm",
  version: "0.2.0",
  port: process.env.PORT || 3001,
  apiKey: process.env.TWENTY_API_KEY,
  baseUrl: process.env.TWENTY_BASE_URL || "https://twenty.ambienz.com.br/rest",
};

export function validateConfig() {
  if (!config.apiKey) {
    throw new Error("TWENTY_API_KEY environment variable is required");
  }
}
