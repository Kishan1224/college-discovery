// import { handlers } from "@/lib/auth";
// export const { GET, POST } = handlers;

export const GET = () => {
  return new Response('Auth temporarily disabled', { status: 503 });
}

export const POST = () => {
  return new Response('Auth temporarily disabled', { status: 503 });
}
