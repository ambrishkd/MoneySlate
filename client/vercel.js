const apiBackendUrl = (process.env.API_BACKEND_URL || '').replace(/\/+$/, '');

export const config = {
    rewrites: [
        ...(apiBackendUrl
            ? [
                {
                    source: '/api/:path*',
                    destination: `${apiBackendUrl}/api/:path*`,
                },
            ]
        : []),
        {
            source: '/(.*)',
            destination: '/index.html',
        },
    ],
};