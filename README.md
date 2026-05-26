# Ionic Biometric Authentication with Auth0

A production-ready Ionic/Angular mobile application with Auth0 authentication and biometric unlock capability using Capacitor and Capawesome libraries.

## Features

- ✅ Auth0 Integration with OpenID Connect
- ✅ Biometric Authentication (Face ID, Fingerprint)
- ✅ Secure Token Storage using Capawesome
- ✅ Automatic Session Renewal
- ✅ Refresh Token Flow
- ✅ App State Management
- ✅ Route Protection with Auth Guard
- ✅ HTTP Interceptor for Token Injection

## Technology Stack

- **Framework**: Ionic 8 + Angular 18
- **Native Bridge**: Capacitor 6
- **Authentication**: @auth0/auth0-angular
- **Biometric**: @capawesome/capacitor-biometric-auth
- **Secure Storage**: @capawesome/capacitor-secure-storage
- **HTTP Client**: Angular HttpClient with Interceptors
- **State Management**: RxJS Observables

## Prerequisites

- Node.js 18+ and npm
- Ionic CLI: `npm install -g ionic`
- Capacitor CLI: `npm install -g @capacitor/cli`
- Auth0 Account: https://auth0.com

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd ionic-biometric-authentication
npm install
```

### 2. Configure Auth0

1. **Create an Auth0 Application**:
   - Go to https://manage.auth0.com
   - Create a new Native/Mobile Application
   - Note your Domain and Client ID

2. **Update Auth0 Configuration**:
   - Edit `src/app/config/auth0.config.ts`
   - Replace with your Auth0 credentials:

```typescript
export const AUTH0_CONFIG: Auth0Config = {
  domain: 'your-domain.auth0.com',
  clientId: 'your_client_id',
  redirectUri: 'ionic-biometric-authentication://login',
  audience: 'your_api_identifier',
  scope: 'openid profile email offline_access'
};
```

3. **Configure Auth0 Allowed Callbacks**:
   - In Auth0 Dashboard → Application Settings
   - Add to **Allowed Callback URLs**: `ionic-biometric-authentication://login`
   - Add to **Allowed Logout URLs**: `ionic-biometric-authentication://logout`

### 3. Configure Capacitor

Update `capacitor.config.ts` with your app details:

```typescript
const config: CapacitorConfig = {
  appId: 'ionic-biometric-authentication',
  appName: 'Ionic Biometric Auth',
  webDir: 'www',
  // ... other config
};
```

### 4. Build for Web

```bash
npm run build
```

### 5. Add iOS/Android Platforms

```bash
# For iOS
npm run cap:add:ios
npx cap sync ios

# For Android
npm run cap:add:android
npx cap sync android
```

## Running the Application

### Web Development

```bash
npm run ionic:serve
```

### iOS

```bash
npm run cap:open:ios
# Open in Xcode and run on simulator/device
```

### Android

```bash
npm run cap:open:android
# Open in Android Studio and run on emulator/device
```

## Project Structure

```
src/
├── app/
│   ├── config/
│   │   └── auth0.config.ts          # Auth0 configuration
│   ├── services/
│   │   ├── auth.service.ts          # Auth0 & token management
│   │   ├── biometric.service.ts     # Biometric authentication
│   │   ├── secure-storage.service.ts # Capawesome storage wrapper
│   │   └── app-initialization.service.ts # App lifecycle management
│   ├── guards/
│   │   └── auth.guard.ts            # Route protection
│   ├── interceptors/
│   │   └── auth.interceptor.ts      # HTTP token injection
│   ├── pages/
│   │   ├── login/
│   │   │   ├── login.page.ts
│   │   │   ├── login.page.html
│   │   │   └── login.page.scss
│   │   └── home/
│   │       ├── home.page.ts
│   │       ├── home.page.html
│   │       └── home.page.scss
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   ├── app.component.ts
│   ├── app.component.html
│   └── app.component.scss
├── main.ts
├── index.html
└── global.scss
```

## Authentication Flow

### Initial Login

1. User taps "Sign in with Auth0" on login page
2. Redirected to Auth0 login page
3. User authenticates (credentials, social, etc.)
4. Auth0 redirects back with authorization code
5. App exchanges code for access token + refresh token
6. Refresh token stored securely, access token in memory
7. User navigated to home page

### Biometric Unlock (Subsequent Launches)

1. App launches and checks for stored refresh token
2. If found, prompts for biometric authentication
3. On successful biometric auth:
   - Refresh token retrieved from secure storage
   - New access token requested from Auth0
   - User remains authenticated
4. On biometric auth failure:
   - User given option to retry
   - After 3 attempts (or user cancels), redirected to login

### Logout

1. User taps logout button
2. Access token cleared from memory
3. Refresh token removed from secure storage
4. User redirected to login page

## Security Considerations

- **Access Token**: Stored in memory only (cleared when app closes)
- **Refresh Token**: Stored securely using Capacitor's secure storage
- **Token Expiration**: Checked by interceptor, auto-refreshed before requests
- **Biometric**: Uses device's native biometric capabilities
- **HTTPS Only**: All Auth0 communication via HTTPS
- **Same-Origin**: Deep link handling validates origin

## Customization

### Change App Branding

- Update `capacitor.config.ts` with your app ID and name
- Replace splash screen/icons in `src/assets`

### Customize Biometric Behavior

Edit `src/app/services/app-initialization.service.ts`:
- Modify retry logic
- Change biometric prompt text
- Add logging/analytics

### Extend Authentication

Add custom claims or user data:
- Update `auth.service.ts` to fetch user info endpoint
- Use `setUserData()` method to store user details
- Access via `userData$` observable

## Troubleshooting

### Biometric Not Prompting

- Ensure device has biometric capability
- Check `BiometricService.isAvailable()` returns true
- Verify permissions in iOS/Android native configs

### Auth0 Login Not Redirecting

- Verify `redirectUri` in config matches Auth0 Allowed Callbacks
- Check iOS Bundle ID / Android Package Name match config
- Ensure deep link handling is configured

### Secure Storage Not Working

- On iOS: Check entitlements have keychain access
- On Android: Ensure app has proper permissions
- Test with `SecureStorageService` directly

## Production Checklist

- [ ] Update Auth0 credentials for production
- [ ] Configure proper redirect URIs
- [ ] Set up HTTPS for all communications
- [ ] Test on real devices (iOS and Android)
- [ ] Configure app signing certificates
- [ ] Set up analytics/logging
- [ ] Test biometric on various devices
- [ ] Configure error handling for edge cases
- [ ] Test token refresh scenarios
- [ ] Implement rate limiting for failed auth attempts

## Testing

Run unit tests:
```bash
npm run test
```

Run e2e tests (if configured):
```bash
npm run e2e
```

## Contributing

1. Create a feature branch
2. Commit changes
3. Push to branch
4. Submit pull request

## License

MIT

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Auth0 documentation: https://auth0.com/docs
3. Check Capacitor plugins documentation
4. Check Ionic documentation: https://ionicframework.com/docs

## Additional Resources

- [Auth0 SDK for Angular](https://github.com/auth0/auth0-angular)
- [Capawesome Biometric Auth](https://github.com/Cap-go/capacitor-plugins)
- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Ionic Framework](https://ionicframework.com)
- [Angular Documentation](https://angular.io/docs)
