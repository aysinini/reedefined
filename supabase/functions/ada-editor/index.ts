import { handle } from './handler.mjs';

Deno.serve((request: Request) => handle(request, Deno.env, fetch));
