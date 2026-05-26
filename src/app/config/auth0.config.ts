export interface Auth0Config {
  domain: string;
  clientId: string;
  redirectUri: string;
  audience?: string;
  scope?: string;
}

export const AUTH0_CONFIG: Auth0Config = {
  domain: 'dev-kr0w3w2c2fbmhb0c.us.auth0.com',
  clientId: '9elzNcQGXlOIoNSs7s1fNdmFBNFoqm5h',
  redirectUri: window.location.origin + '/callback',
  audience: 'YOUR_AUTH0_API_IDENTIFIER',
  scope: 'openid profile email offline_access'
};
