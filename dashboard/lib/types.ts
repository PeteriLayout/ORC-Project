export interface ExtractionResult {
    id: string;
    doc_type: 'CONTRACT' | 'STATEMENT' | 'BIZ_REG' | 'LAND_REG' | 'UNKNOWN';
    confidence_score: number;
    status: 'PENDING' | 'PROCESSING' | 'VERIFYING' | 'APPROVED' | 'REJECTED';
    entities: {
        bank_name?: string;
        account_holder?: string;
        account_number?: string;
        statement_period?: string;
        lessor?: string;
        lessee?: string;
        contract_value?: number;
        [key: string]: any;
    };
    table_data?: any[];
}
