import { defineEventHandler, toWebRequest, sendWebResponse } from "h3";
import { protectedApi } from "capzero-auth-express";
export default defineEventHandler(async (event) =>
  sendWebResponse(event, await protectedApi(toWebRequest(event))),
);
