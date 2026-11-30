export const environment = {
  production: true,
  apiBaseUrl: '/api',
  oidc: {
    issuer: 'http://localhost:8180/realms/flowcast',
    clientId: 'flowcast-web',
    scope: 'openid profile email offline_access',
  },
};
