import Vapi from "@vapi-ai/web";

// Validate VAPI token
const vapiToken = process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN;
if (!vapiToken) {
  throw new Error(
    "NEXT_PUBLIC_VAPI_WEB_TOKEN environment variable is required"
  );
}

export const vapi = new Vapi(vapiToken);
