import {
  MOCK_RETURN_REQUESTS,
  MOCK_CUSTOMERS,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
  MOCK_STORES,
} from '@/lib/data';
import { type ApiResponse } from '@/lib/types';
import { type NextRequest } from 'next/server';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET(req: NextRequest): Promise<Response> {
  const { searchParams } = req.nextUrl;
  const qParam = searchParams.get('q');
  const q = qParam ? qParam.toLowerCase() : '';
  const type = searchParams.get('type'); // optional: 'returnRequests', 'customers', etc.

  const maxResults = 20;
  let results: any[] = [];

  // If query is empty and no specific type is requested, return first 5 return requests as default
  if (!q && !type) {
    const defaultResults = MOCK_RETURN_REQUESTS.slice(0, 5).map(item => ({ ...item, _entityType: 'returnRequests' }));
    const response: ApiResponse<{ results: any[]; total: number; query: string }> = {
      ok: true,
      data: {
        results: defaultResults,
        total: defaultResults.length,
        query: q,
      },
    };
    return Response.json(response, { headers: corsHeaders });
  }

  // Helper to filter a single data array based on query and fields
  const filterData = (dataArray: any[], fields: string[], entityType: string): any[] => {
    return dataArray.filter(item =>
      fields.some(field => {
        const value = item[field];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(q);
        }
        if (Array.isArray(value)) {
          // Special handling for array fields like productNames
          return value.some(val => String(val).toLowerCase().includes(q));
        }
        return false;
      })
    ).map(item => ({ ...item, _entityType: entityType }));
  };

  // Perform search across specified or all entities if query is present
  if (q) {
    let allMatchedResults: any[] = [];

    if (!type || type === 'returnRequests') {
      allMatchedResults.push(...filterData(MOCK_RETURN_REQUESTS, ['customerName', 'orderNumber', 'productNames', 'returnReason', 'requestedAction', 'status', 'priority'], 'returnRequests'));
    }
    if (!type || type === 'customers') {
      allMatchedResults.push(...filterData(MOCK_CUSTOMERS, ['firstName', 'lastName', 'email'], 'customers'));
    }
    if (!type || type === 'orders') {
      allMatchedResults.push(...filterData(MOCK_ORDERS, ['orderNumber'], 'orders'));
    }
    if (!type || type === 'products') {
      allMatchedResults.push(...filterData(MOCK_PRODUCTS, ['name', 'sku'], 'products'));
    }
    if (!type || type === 'stores') {
      allMatchedResults.push(...filterData(MOCK_STORES, ['name', 'shopifyDomain'], 'stores'));
    }

    // Deduplicate results to avoid showing the same item multiple times if it matched in different fields/queries
    const uniqueResultsMap = new Map<string, any>();
    allMatchedResults.forEach(item => {
      // Use a composite key to ensure uniqueness across different entity types if IDs could potentially overlap
      const key = `${item._entityType}-${item.id}`;
      if (!uniqueResultsMap.has(key)) {
        uniqueResultsMap.set(key, item);
      }
    });

    results = Array.from(uniqueResultsMap.values()).slice(0, maxResults);
  }

  const response: ApiResponse<{ results: any[]; total: number; query: string }> = {
    ok: true,
    data: {
      results: results,
      total: results.length,
      query: q,
    },
  };

  return Response.json(response, { headers: corsHeaders });
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: corsHeaders });
}