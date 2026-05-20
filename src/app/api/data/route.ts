import {
  MOCK_RETURN_REQUESTS,
  MOCK_CUSTOMERS,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_STORES,
  STATS,
} from '@/lib/data';
import { type ApiResponse, type ReturnRequest } from '@/lib/types';
import { type NextRequest } from 'next/server';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET(): Promise<Response> {
  const data = {
    returnRequests: MOCK_RETURN_REQUESTS,
    customers: MOCK_CUSTOMERS,
    orders: MOCK_ORDERS,
    products: MOCK_PRODUCTS,
    stores: MOCK_STORES,
    stats: STATS,
    totalReturnRequests: MOCK_RETURN_REQUESTS.length,
    totalCustomers: MOCK_CUSTOMERS.length,
    totalOrders: MOCK_ORDERS.length,
    totalProducts: MOCK_PRODUCTS.length,
    totalStores: MOCK_STORES.length,
  };

  const response: ApiResponse<typeof data> = {
    ok: true,
    data: data,
  };

  return Response.json(response, { headers: corsHeaders });
}

export async function POST(req: NextRequest): Promise<Response> {
  let receivedBody: unknown;
  try {
    receivedBody = await req.json();
  } catch (error: unknown) {
    const errorResponse: ApiResponse<null> = {
      ok: false,
      error: 'Invalid JSON body',
    };
    return Response.json(errorResponse, { status: 400, headers: corsHeaders });
  }

  const response: ApiResponse<{ message: string; received: unknown }> = {
    ok: true,
    data: {
      message: 'Demo mode — data not persisted. This request was simulated.',
      received: receivedBody,
    },
  };

  return Response.json(response, { status: 200, headers: corsHeaders });
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: corsHeaders });
}