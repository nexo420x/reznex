import { GET as confirmGET } from "../confirm/route";

export async function GET(req: Request) {
  return confirmGET(req);
}

