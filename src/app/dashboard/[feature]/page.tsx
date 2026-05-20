'use client'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Alert, AlertDescription } from '@/components/ui'
import { AppHeader } from '@/components/layout'
// The existence of `src/lib/utils.ts` is not confirmed by the previous files list.
// Using inline implementations or direct JS methods for date/currency formatting.
// import { formatDate, formatCurrency } from '@/lib/utils'
// ⚠ Import ONLY the MOCK arrays defined in your SPEC CONTRACT Entity Reference Table:
import { MOCK_RETURN_REQUESTS } from '@/lib/data'
import { ReturnRequest, ReturnReason, RequestedAction, ReturnStatus, ReturnPriority } from '@/lib/types'
import { Search, Plus, Download, Eye, X } from 'lucide-react'

// Simple helper for generating a pseudo-unique ID for new requests (no nanoid allowed)
const generateId = () => Math.random().toString(36).substring(2, 11);

// Helper for status badge variant mapping
const getBadgeVariantForReturnStatus = (status: ReturnStatus): 'success' | 'warning' | 'error' | 'info' | 'default' | 'secondary' | 'ghost' => {
  switch (status) {
    case