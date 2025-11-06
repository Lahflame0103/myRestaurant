const admin = require('firebase-admin');

// Option 1: Using environment variables (Recommended for security)
const serviceAccount = {
  type: "service_account",
  project_id: process.env.FIREBASE_PROJECT_ID || "restaurant-d0942",
  private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID || "27e808646da43c3c9df6703302456fc47d03d507",
  private_key: process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') : "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCue4+smlum7Xeb\nMwW4grqXANrMDwfqaQhn9p2SAWgomSZXUel0OF78GLa9+DAixzt8Tt4fLRkBoYC1\nIoml4cTtHYc2CxKnkpHP5ZdI6Aj1vQDQOW3SNRTk2i3n7sGsnETxOEjM1vCh4Fvd\nTtK4vwmSuqZnG63C5dZf6YeyhcKQyHyROiaCQtmsJfzNy3s0zHQWswrlP5s0QjVh\n0ugle9RAOfUE0c9hTJvDc9XXTMQdc70ZwCeiDYVU86u+akhg1Xmg3WHqaub5uP5h\ngxiafwMJzadKNVeytrWEnQd5JSnI2xL1UvMZ7PJY/V1GXA+EYA6neGV0gf4DLDPN\njmabfwIHAgMBAAECggEADScw/Ev7XyjeyVfq6Hvb+qImQrFalJsr9qcqpBg8p9xt\nSkvZRqX+BkPYRf3XP+fqkUMvKQTkGH4tdUb2cjpqXY2XGCxBhCX40MYRkrEBnxsk\nwo2k77tWQq8H1hVNJRv3cbYfSgHLmTuQJHpar3HUFB5dIoywzqGdq+FI4qmFGOQR\nBC6znNRiO12cSXE1V0m0JbosOG6CeV2FTHsWl4QuE26OZheK1bsYR/yJxTPpQ3TO\nnTg2kIYYvCdD5bJdIH+OeJ7bxBhKTG3Cyv1xVzPI7LBK3Ix2CRWeHcjGXIrpu9T5\nMVPrAJwhCO2EDOvUQkKX/9qq7/uG+C2eshGdjuZLMQKBgQDlULku/pMdDtPDfXhC\nVlUIqgKDe7LDbierBw8v4ziwOBmDLr9dg3JqWJ1s1cRuc9qnsMIAn258T1Yf3axB\nwRoHRRuGOEw529zNIaQYW80d/sBc3u16NyjQG11i2VanvHx10ZNqtQwwm6R2anYT\nIoNB9yszlDHxcHxK45dNniH6SwKBgQDCyWEUGcAo590nmYncDFfxmYFwlMpa9kC/\nWoQ39+pt5wN6HTsquj8yBkofC2T4hvBMqsdxsXDE9kcCHg9mLCoETytRdYLPHPyL\n1E5e/xERGuhBBw8a27mhVT4Ez/5FAoy9mnTrQWrhMKTmEcY2WevazSPIV31u+soV\nk38bc0RBtQKBgQC4yzWATnylJQa3+guIgePiqIaACJYFcWacJ4Mwlw5ey8abdXeX\nV09Drgem5hl23PvuuL2OHOy/VnvUECI5lvBvvVwx7HpZAfnMgPio/ImuS1YfQTLk\nk0Dbe8Hk37o6T+WIWIxQqHebUEHXf3GJd/2IkjOJTDp3E6vF+eQ7E1zUQwKBgQCi\nIajyaDSwV76XNY+wX33cFZ/OK6r7Z7mhDSC8zViOPhmAzU/wUrJDW0Ta7ksPKpJd\n3lDAa6en6i5Urty2eNBIYfV2ik9lQYVchkzteXWlPTZQ2iVSf83VYfSLYO0OV/75\n2tSy9PKXmjvHXMgVeWd96f58xYYcmBcZOno0SQ9peQKBgDK/TK8dpr2FwIVMFnc3\nIbORDT8ZklBcDcv2XaqRlWDgLPkz+zEvZhpIwJ8a11E6+VZHYuCG4yk1B3el5Q02\njIqUyKKihg2zJDjW4RsKofR4GfdYiMzAhLnxQToVP9nbb46AI9dJjPYz3HJWiD2g\nM0pk23wDQ7Ckf/I0rxO+V/tM\n-----END PRIVATE KEY-----\n",
  client_email: process.env.FIREBASE_CLIENT_EMAIL || "firebase-adminsdk-fbsvc@restaurant-d0942.iam.gserviceaccount.com",
  client_id: process.env.FIREBASE_CLIENT_ID || "108536172008805686306",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: process.env.FIREBASE_CLIENT_CERT_URL || "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40restaurant-d0942.iam.gserviceaccount.com",
  universe_domain: "googleapis.com"
};