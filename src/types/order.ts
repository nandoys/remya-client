import { Meta } from "./common";

export type Orderstatus =
    | 'PENDING'
    | 'PREPARING'
    | 'READY_FOR_PICKUP'
    | 'PICKED_UP'
    | 'OUT_FOR_DELIVERY'
    | 'DELIVERED';

export type TransactionStatus =
    | 'INITIATED'
    | 'INIT_FAILED'
    | 'PENDING'
    | 'SUCCESS'
    | 'WAITING_FOR_CUSTOMER'
    | 'FAILED'
    | '';

export interface SubOrderItem {
    id: string | number;
    name?: string;
    title?: string;
    quantity: number;
    subtotal: number;
    subtotalTax: number;
    image?: string;
    variant?: {
        id: string | number;
        name: string;
    };
}

export interface VendorSubOrder {
    vendorName: string;
    items: SubOrderItem[];
    status?: Orderstatus;
    prepTimeRemaining?: number; // Minutes
    delayRequested?: boolean;
    pickedUp?: boolean;
}

export interface Order {
    id?: string;
    trackingCode?: string; // 6-digit security code
    customer: {
        name: string;
        location: { lat: number; lng: number };
        email: string;
        phone: string;
    };
    totalPrice: number;
    createdAt?: Date;

    paymentMethod: string;

    transactionStatus?: TransactionStatus;
    transactionId?: string;

    // Multi-vendor Sub-orders
    subOrders: VendorSubOrder[];

    // Delivery Info (Global Status)
    globalStatus?: Orderstatus;
    driver?: {
        name: string;
        location: { lat: number; lng: number };
        phone: string;
    };
    distanceKm?: number;
    eta?: number; // Estimated Time of Arrival
}


export interface CreateOrderPayload {
    subOrders: {
        [vendorKey: string]: {
            items: {
                id: string | number;
                quantity: number;
            }[];
        };
    };
    customer?: {
        id?: number;
        email?: string;
        firstName?: string;
        lastName?: string;
        address?: string;
        location?: { lat: number; lng: number };
        phone?: string;
        billing?: {
            first_name: string;
            last_name: string;
            company?: string;
            address_1: string;
            address_2?: string;
            city: string;
            state: string;
            postcode: string;
            country: string;
            email: string;
            phone: string;
        };
        shipping?: {
            first_name: string;
            last_name: string;
            company?: string;
            address_1: string;
            address_2?: string;
            city: string;
            state: string;
            postcode: string;
            country: string;
            email?: string;
            phone?: string;
        };
    };
    payment_method?: string;
}

export interface CreateOrderResponse {
    success: boolean;
    data: number | string; // Order ID
}

export interface GetActiveOrdersResponse {
    success: boolean;
    data: {
        orders: Order[];
        meta?: Meta;
    };
}
