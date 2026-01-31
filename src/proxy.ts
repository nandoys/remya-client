import { NextRequest, NextResponse } from 'next/server';

export default function proxy(request: NextRequest) {
    const hostname = request.headers.get('host') || '';
    const { geo } = request as any; // Cast to any to access geo which is available in Vercel Edge but missing in standard types
    const country = geo?.country || 'CD'; // Default

    // Logic for .ca domain
    const isCanadaDomain = hostname.includes('.ca');
    const isCanadaIP = country === 'CA';

    // 1. IP Redirect: If Canadian IP visits .com, redirect to .ca
    // Note: Localhost (ipv4/ipv6) is ignored.
    // if (!isCanadaDomain && isCanadaIP && !hostname.includes('localhost')) {
    //     const url = request.nextUrl.clone();
    //     url.hostname = 'grandmaxinfinity.ca';
    //     return NextResponse.redirect(url);
    // }

    // if (isCanadaDomain && !isCanadaIP && !hostname.includes('localhost')) {
    //     const url = request.nextUrl.clone();
    //     url.hostname = 'grandmaxinfinity.com';
    //     return NextResponse.redirect(url);
    // }

    // 2. Response Headers: Pass region to client components via header
    // (Client components can read this via a provider that reads a cookie or similar, 
    // but easier for now is to just rely on client-side context that checks window.location.hostname
    // OR we set a cookie 'GRANDMAX_REGION' that we can read in server/client components)

    const response = NextResponse.next();
    response.headers.set('x-debug-country-geo', geo?.country ?? 'none');
    response.headers.set('x-debug-country-vercel', request.headers.get('x-vercel-ip-country') ?? 'none');
    response.headers.set('x-debug-country-cf', request.headers.get('cf-ipcountry') ?? 'none');

    response.cookies.set('GRANDMAX_REGION', isCanadaDomain ? 'CA' : 'GLOBAL');

    return response;
}
