# dsh-android-manifest-shield

Zero-token Android AndroidManifest.xml & Kotlin security auditor: flags android:exported='true' on components lacking android:permission, android:debuggable='true', android:allowBackup='true' exposing app DBs, usesCleartextTraffic='true', and WebView setJavaScriptEnabled + setAllowFileAccess(true).

Built for **DeepSeek Harness (`dsh`)**: zero npm dependencies, zero LLM tokens, owner-only API routes.

## Agent tools

- `android_manifest_shield_scan`: Scan AndroidManifest.xml and Kotlin files for unprotected exported components, debuggable=true, allowBackup=true, usesCleartextTraffic=true, and risky WebViews.
- `android_manifest_shield_generate_config`: Generate hardened Android network_security_config.xml & manifest hardening attributes from 'domain=api.example.com'.

## Develop

```bash
npm run check
```

## License

MIT
