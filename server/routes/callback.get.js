import { defineEventHandler, toWebRequest, sendWebResponse } from "h3";
import { authRoute } from "capzero-auth-express";
export default defineEventHandler(async (event) =>
  sendWebResponse(event, await authRoute(toWebRequest(event))),
);
