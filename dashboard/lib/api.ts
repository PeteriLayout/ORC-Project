import { ExtractionResult } from './types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.ocr-intelligence.io/v1';

/**
 * Fetch results for a specific document
 */
export const getExtractionResults = async (id: string): Promise<ExtractionResult> => {
    const token = process.env.NEXT_PUBLIC_API_TOKEN;

    const res = await fetch(`${BASE_URL}/documents/${id}/results`, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to fetch extraction results');
    }

    return res.json();
};

/**
 * Approve and update document data
 */
export const approveDocument = async (id: string, verifiedData: any): Promise<void> => {
    const token = process.env.NEXT_PUBLIC_API_TOKEN;

    const res = await fetch(`${BASE_URL}/documents/${id}/approve`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            verified_data: verifiedData,
            approved_at: new Date().toISOString(),
        }),
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to approve document');
    }
};

/**
 * Check processing status
 */
export const checkStatus = async (id: string): Promise<{ status: string; confidence_score: number }> => {
    const res = await fetch(`${BASE_URL}/documents/${id}/status`);
    if (!res.ok) throw new Error('Status check failed');
    return res.json();
};

/**
 * Upload a new document for processing
 */
export const uploadDocument = async (file: File): Promise<{ id: string }> => {
    const token = process.env.NEXT_PUBLIC_API_TOKEN;
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${BASE_URL}/documents/upload`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            // Note: Content-Type is set automatically by the browser for FormData
        },
        body: formData,
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to upload document');
    }

    return res.json();
};

/**
 * Mock function to handle export formatted data
 */
export const exportDocument = async (id: string, format: 'json' | 'csv' | 'xlsx'): Promise<void> => {
    console.log(`Exporting document ${id} in ${format} format...`);
    // In a real app, this would trigger a download or call a specialized export endpoint
    // window.location.href = `${BASE_URL}/documents/${id}/export?format=${format}`;
};
