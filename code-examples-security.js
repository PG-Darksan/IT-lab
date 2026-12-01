(function () {
  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};
  Object.assign(window.IT_CODE_EXAMPLES, {
    "symmetric-encryption-aes": [
      "python",
      "import os\nfrom cryptography.hazmat.primitives.ciphers.aead import AESGCM\n\nkey = AESGCM.generate_key(bit_length=256)\nnonce = os.urandom(12)  # 96-bit unique nonce per encryption\naad = b\"tenant=acme;v=1\"\naesgcm = AESGCM(key)\n\nciphertext = aesgcm.encrypt(nonce, b\"confidential payload\", aad)\nplaintext = aesgcm.decrypt(nonce, ciphertext, aad)\nassert plaintext == b\"confidential payload\"",
      "AES-256-GCMで認証付き暗号化（AEAD）を実行し、改ざん検知付きで復号できることを確認するPython例です。",
      "Authenticated AES-256-GCM encryption and decryption with associated data (AAD) in Python."
    ],
    "asymmetric-encryption-rsa-ecc": [
      "bash",
      "# Generate ECDSA P-256 and RSA-3072 key pairs\nopenssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out ec_priv.pem\nopenssl pkey -in ec_priv.pem -pubout -out ec_pub.pem\n\nopenssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out rsa_priv.pem\nopenssl pkey -in rsa_priv.pem -pubout -out rsa_pub.pem\n\n# Encrypt and decrypt with RSA-OAEP (SHA-256)\nprintf \"secret-key\" | openssl pkeyutl -encrypt -pubin -inkey rsa_pub.pem \\\n  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 -out cipher.bin\nopenssl pkeyutl -decrypt -inkey rsa_priv.pem \\\n  -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 -in cipher.bin",
      "OpenSSLでECC（P-256）およびRSA-3072鍵ペアを生成し、RSA-OAEPによる公開鍵暗号化と復号を再現します。",
      "Generate P-256 ECC and RSA-3072 key pairs and perform RSA-OAEP encryption/decryption with OpenSSL."
    ],
    "hybrid-encryption": [
      "python",
      "import os\nfrom cryptography.hazmat.primitives.asymmetric import rsa, padding\nfrom cryptography.hazmat.primitives import hashes\nfrom cryptography.hazmat.primitives.ciphers.aead import AESGCM\n\npriv = rsa.generate_private_key(public_exponent=65537, key_size=3072)\npub = priv.public_key()\n\n# 1. Encrypt bulk data with a random AES-256 session key\ndek = AESGCM.generate_key(256)\nnonce = os.urandom(12)\nct = AESGCM(dek).encrypt(nonce, b\"large payload data\", None)\n\n# 2. Wrap the AES key with recipient's RSA-OAEP public key\noaep = padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None)\nwrapped_dek = pub.encrypt(dek, oaep)\n\n# 3. Recipient unwraps DEK and decrypts payload\nrecovered_dek = priv.decrypt(wrapped_dek, oaep)\nassert AESGCM(recovered_dek).decrypt(nonce, ct, None) == b\"large payload data\"",
      "データ本体をAES-GCMで暗号化し、共通鍵のみをRSA-OAEPで保護するハイブリッド暗号方式の実装例です。",
      "Hybrid encryption combining AES-256-GCM for payload data with RSA-OAEP to wrap the ephemeral data key."
    ],
    "hash-function-sha256": [
      "python",
      "import hashlib\nfrom pathlib import Path\n\ndef sha256_file(path: Path) -> str:\n    with path.open(\"rb\") as f:\n        return hashlib.file_digest(f, \"sha256\").hexdigest()\n\n# Verify downloaded artifact against expected SHA-256 digest\nexpected = \"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\"\nPath(\"empty.bin\").write_bytes(b\"\")\nactual = sha256_file(Path(\"empty.bin\"))\nprint(\"Match:\", actual == expected)",
      "Python 3.11+のhashlib.file_digestで大容量ファイルをストリーム処理し、SHA-256ダイジェストを検証します。",
      "Streaming SHA-256 file integrity verification using Python's hashlib.file_digest."
    ],
    "salt-and-pepper": [
      "python",
      "import hashlib, hmac, os\n\nPEPPER = os.environ.get(\"PASSWORD_PEPPER\", \"app-secret-pepper\").encode()\n\ndef hash_password(password: str) -> tuple[bytes, bytes]:\n    salt = os.urandom(16)\n    peppered = hmac.new(PEPPER, password.encode(\"utf-8\"), hashlib.sha256).digest()\n    dk = hashlib.scrypt(peppered, salt=salt, n=2**14, r=8, p=1, dklen=32)\n    return salt, dk\n\ndef verify_password(password: str, salt: bytes, expected: bytes) -> bool:\n    peppered = hmac.new(PEPPER, password.encode(\"utf-8\"), hashlib.sha256).digest()\n    candidate = hashlib.scrypt(peppered, salt=salt, n=2**14, r=8, p=1, dklen=32)\n    return hmac.compare_digest(candidate, expected)\n\ns, h = hash_password(\"CorrectHorseBatteryStaple!\")\nassert verify_password(\"CorrectHorseBatteryStaple!\", s, h)",
      "ユーザー固有のランダムソルトと環境変数ペッパーを併用し、scryptと定数時間比較で安全にパスワード検証します。",
      "Combine per-user random salt and secret pepper with scrypt and constant-time digest comparison."
    ],
    "key-stretching": [
      "python",
      "from argon2 import PasswordHasher\nfrom argon2.exceptions import VerifyMismatchError\n\nph = PasswordHasher(time_cost=3, memory_cost=65536, parallelism=2, hash_len=32)\nstored_hash = ph.hash(\"S3cure!Passphrase#2026\")\nprint(\"Encoded Argon2id hash:\", stored_hash)\n\ntry:\n    ph.verify(stored_hash, \"S3cure!Passphrase#2026\")\n    if ph.check_needs_rehash(stored_hash):\n        stored_hash = ph.hash(\"S3cure!Passphrase#2026\")\n    print(\"Verified successfully\")\nexcept VerifyMismatchError:\n    print(\"Invalid password\")",
      "メモリ困難型のArgon2id（argon2-cffi）でパスワードをストレッチングし、検証と再ハッシュ判定を行います。",
      "Memory-hard password hashing and verification using Argon2id with automatic rehash detection."
    ],
    "hmac": [
      "python",
      "import hashlib, hmac\n\nSECRET = b\"whsec_signing_key_example\"\n\ndef sign_webhook(body: bytes) -> str:\n    return hmac.new(SECRET, body, hashlib.sha256).hexdigest()\n\ndef verify_webhook(body: bytes, signature_hex: str) -> bool:\n    expected = sign_webhook(body)\n    return hmac.compare_digest(expected, signature_hex)\n\npayload = b'{\"event\":\"invoice.paid\",\"id\":\"evt_123\"}'\nsig = sign_webhook(payload)\nassert verify_webhook(payload, sig)\nassert not verify_webhook(payload + b\" \", sig)",
      "WebhookペイロードにHMAC-SHA256署名を付与し、タイミング攻撃を防ぐhmac.compare_digestで検証します。",
      "Generate and verify HMAC-SHA256 webhook signatures using constant-time comparison."
    ],
    "digital-signature": [
      "bash",
      "# Generate Ed25519 key pair for digital signatures\nopenssl genpkey -algorithm ED25519 -out sign_priv.pem\nopenssl pkey -in sign_priv.pem -pubout -out sign_pub.pem\n\n# Create and verify detached signature\necho \"release-v2.4.0 checksum manifest\" > release.txt\nopenssl pkeyutl -sign -inkey sign_priv.pem -rawin -in release.txt -out release.sig\nopenssl pkeyutl -verify -pubin -inkey sign_pub.pem -rawin -in release.txt -sigfile release.sig",
      "OpenSSLでEd25519署名を生成・検証し、ファイルの真正性と改ざんされていないことを確認します。",
      "Sign and verify a file using Ed25519 digital signatures with OpenSSL pkeyutl."
    ],
    "pki": [
      "bash",
      "# Verify leaf certificate against an intermediate + root trust chain\nopenssl verify -CAfile root-ca.pem -untrusted intermediate-ca.pem server.pem\n\n# Inspect the certificate chain order served by a TLS endpoint\nopenssl s_client -connect example.com:443 -servername example.com -showcerts </dev/null 2>/dev/null \\\n  | awk '/s:/ || /i:/ {print}'",
      "ルートCA・中間CA・サーバ証明書の信頼チェーンをopenssl verifyおよびs_clientで検証するコマンドです。",
      "Verify a PKI certificate chain locally and inspect the chain presented by a TLS server."
    ],
    "certificate-authority": [
      "bash",
      "# Create a private Root CA key and self-signed X.509 v3 CA certificate\nopenssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-384 -out root-ca.key\nopenssl req -x509 -new -key root-ca.key -sha384 -days 3650 \\\n  -subj \"/CN=Internal Lab Root CA/O=Example Org\" \\\n  -addext \"basicConstraints=critical,CA:TRUE,pathlen:1\" \\\n  -addext \"keyUsage=critical,keyCertSign,cRLSign\" \\\n  -out root-ca.crt\n\n# Sign a server CSR using the Root CA\nopenssl x509 -req -in server.csr -CA root-ca.crt -CAkey root-ca.key \\\n  -CAcreateserial -days 90 -sha256 -copy_extensions copy -out server.crt",
      "基本制約（CA:TRUE）とkeyCertSign拡張を備えたプライベート認証局（CA）を構築し、CSRに署名する手順です。",
      "Create a private X.509 v3 Root CA with proper CA constraints and sign a leaf CSR."
    ],
    "digital-certificate-x509": [
      "bash",
      "# Inspect X.509 subject, issuer, validity dates, SANs, and SHA-256 fingerprint\nopenssl x509 -in server.crt -noout \\\n  -subject -issuer -dates -fingerprint -sha256 \\\n  -ext subjectAltName,keyUsage,extendedKeyUsage\n\n# Check if certificate expires within the next 30 days (2592000 seconds)\nopenssl x509 -in server.crt -noout -checkend 2592000 \\\n  && echo \"Valid > 30 days\" || echo \"Expiring soon!\"",
      "X.509証明書のSAN・有効期限・鍵用途・フィンガープリントを確認し、30日以内の期限切れを自動判定します。",
      "Inspect X.509 certificate metadata, SAN extensions, fingerprint, and check upcoming expiration."
    ],
    "csr-certificate-request": [
      "bash",
      "# Generate ECDSA private key and CSR with Subject Alternative Names (SAN)\nopenssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out api.key\nopenssl req -new -key api.key -out api.csr \\\n  -subj \"/CN=api.example.com/O=Example Corp\" \\\n  -addext \"subjectAltName=DNS:api.example.com,DNS:api-v2.example.com\" \\\n  -addext \"keyUsage=critical,digitalSignature\" \\\n  -addext \"extendedKeyUsage=serverAuth\"\n\n# Verify CSR signature and inspect requested SAN entries\nopenssl req -in api.csr -noout -verify -text | grep -A2 \"Subject Alternative Name\"",
      "SAN拡張を含むCSR（証明書署名要求）を作成し、秘密鍵との整合性および要求内容を検証するコマンドです。",
      "Generate a CSR with SAN extensions using OpenSSL and verify its signature and attributes."
    ],
    "crl-ocsp": [
      "bash",
      "# Extract OCSP responder URL and CRL distribution point from certificate\nopenssl x509 -in server.crt -noout -ocsp_uri\nopenssl x509 -in server.crt -noout -ext crlDistributionPoints\n\n# Query OCSP responder to check certificate revocation status\nOCSP_URL=$(openssl x509 -in server.crt -noout -ocsp_uri)\nopenssl ocsp -issuer chain.pem -cert server.crt -url \"$OCSP_URL\" -resp_text | grep \"Cert Status\"",
      "証明書からOCSP URLとCRL配布点を抽出し、OCSPレスポンダへ失効状態（good/revoked）を問い合わせます。",
      "Extract OCSP/CRL endpoints from a certificate and query real-time revocation status via OpenSSL."
    ],
    "tls-1-3": [
      "bash",
      "# Verify server supports TLS 1.3 and inspect negotiated cipher suite\nopenssl s_client -connect example.com:443 -servername example.com -tls1_3 </dev/null 2>/dev/null \\\n  | grep -E \"Protocol|Cipher|Server Temp Key\"\n\n# Confirm legacy TLS 1.1 is rejected (expected handshake failure)\nopenssl s_client -connect example.com:443 -servername example.com -tls1_1 </dev/null 2>&1 \\\n  | grep -E \"alert|no protocols|Protocol\"",
      "OpenSSL s_clientでTLS 1.3接続と採用暗号スイートを確認し、旧バージョン（TLS 1.1）が拒否されるか検証します。",
      "Verify TLS 1.3 negotiation, cipher suite selection, and rejection of deprecated TLS versions."
    ],
    "tls-handshake": [
      "bash",
      "# Trace TLS handshake states, ALPN negotiation, and session ticket behavior\nopenssl s_client -connect example.com:443 -servername example.com \\\n  -alpn h2,http/1.1 -msg -state </dev/null 2>&1 \\\n  | grep -E \"SSL_connect:|ALPN protocol:|Verify return code:\"",
      "TLSハンドシェイクの状態遷移、ALPNネゴシエーション、証明書検証結果をトレースして確認するコマンドです。",
      "Trace TLS handshake state transitions, ALPN negotiation, and certificate verification status."
    ],
    "perfect-forward-secrecy": [
      "conf",
      "# NGINX TLS config enforcing Perfect Forward Secrecy (ECDHE / X25519)\nssl_protocols TLSv1.2 TLSv1.3;\nssl_ecdh_curve X25519:secp384r1:prime256v1;\nssl_ciphers 'ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384:ECDHE-ECDSA-CHACHA20-POLY1305:ECDHE-RSA-CHACHA20-POLY1305';\nssl_prefer_server_ciphers off;\nssl_session_tickets off;",
      "ECDHE/X25519のみを許可しセッションチケットを無効化することで前方秘匿性（PFS）を維持するNGINX設定です。",
      "NGINX TLS configuration enforcing ephemeral ECDHE/X25519 key exchange for Perfect Forward Secrecy."
    ],
    "diffie-hellman-ecdhe": [
      "python",
      "from cryptography.hazmat.primitives.asymmetric import x25519\nfrom cryptography.hazmat.primitives.kdf.hkdf import HKDF\nfrom cryptography.hazmat.primitives import hashes\n\n# Ephemeral X25519 key exchange between Alice and Bob\nalice_priv = x25519.X25519PrivateKey.generate()\nbob_priv = x25519.X25519PrivateKey.generate()\n\nshared_a = alice_priv.exchange(bob_priv.public_key())\nshared_b = bob_priv.exchange(alice_priv.public_key())\nassert shared_a == shared_b\n\n# Derive 256-bit session key via HKDF-SHA256\nsession_key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None, info=b\"tls-session\").derive(shared_a)\nprint(\"Derived key bytes:\", len(session_key))",
      "X25519によるECDHE鍵共有とHKDF-SHA256によるセッション鍵導出を再現するPythonコードです。",
      "Ephemeral X25519 Diffie-Hellman key exchange and HKDF-SHA256 session key derivation in Python."
    ],
    "mutual-tls-auth": [
      "conf",
      "# NGINX server enforcing Mutual TLS (mTLS) client certificate verification\nserver {\n    listen 443 ssl;\n    server_name internal-api.example.com;\n\n    ssl_certificate        /etc/ssl/server.crt;\n    ssl_certificate_key    /etc/ssl/server.key;\n    ssl_client_certificate /etc/ssl/internal-client-ca.crt;\n    ssl_verify_client      on;\n    ssl_verify_depth       2;\n\n    location / {\n        proxy_set_header X-Client-DN $ssl_client_s_dn;\n        proxy_pass http://127.0.0.1:8080;\n    }\n}\n# Client verification test:\n# curl --cacert root-ca.crt --cert client.crt --key client.key https://internal-api.example.com/",
      "クライアント証明書の検証を必須化するNGINXのmTLS設定と、curlによる相互認証テストコマンドです。",
      "NGINX Mutual TLS (mTLS) server configuration requiring valid client certificates plus curl test."
    ],
    "ocsp-stapling": [
      "conf",
      "# NGINX OCSP Stapling configuration\nssl_stapling on;\nssl_stapling_verify on;\nssl_trusted_certificate /etc/ssl/chain-and-root.pem;\nresolver 1.1.1.1 9.9.9.9 valid=300s;\nresolver_timeout 5s;\n\n# Verify stapled OCSP response from the server:\n# openssl s_client -connect example.com:443 -servername example.com -status </dev/null 2>/dev/null | grep -A4 \"OCSP Response Data\"",
      "サーバ側でOCSP応答を事前取得・添付するNGINX設定と、openssl s_client -statusでの確認コマンドです。",
      "Enable OCSP stapling in NGINX and verify stapled responses using OpenSSL s_client -status."
    ],
    "certificate-transparency": [
      "bash",
      "# Inspect embedded Signed Certificate Timestamps (SCTs) in a server certificate\nopenssl x509 -in server.crt -noout -text | grep -A15 \"CT Precertificate SCTs\"\n\n# Monitor Certificate Transparency logs for newly issued certs under your domain\ncurl -s \"https://crt.sh/?q=%25.example.com&output=json\" \\\n  | jq -r '.[0:10][] | \"\\(.not_before) | \\(.issuer_name) | \\(.name_value)\"'",
      "証明書内のSCT拡張を確認し、CTログ（crt.sh）から自社ドメインの不審な証明書発行を監視するコマンドです。",
      "Inspect embedded CT SCT extensions and query Certificate Transparency logs for domain issuance monitoring."
    ],
    "certificate-pinning": [
      "bash",
      "# Extract SPKI SHA-256 pin from a server certificate\nPIN=$(openssl x509 -in server.crt -pubkey -noout \\\n  | openssl pkey -pubin -outform der \\\n  | openssl dgst -sha256 -binary | openssl enc -base64)\necho \"sha256//$PIN\"\n\n# Enforce public key pinning in curl (fails immediately if SPKI does not match)\ncurl -fsS --pinnedpubkey \"sha256//$PIN\" https://api.example.com/health",
      "証明書の公開鍵（SPKI）からSHA-256ピンを算出し、curl --pinnedpubkeyで一致検証を行う例です。",
      "Compute an SPKI SHA-256 public key pin and enforce it on HTTPS requests with curl --pinnedpubkey."
    ],
    "gpg-pgp": [
      "bash",
      "# Generate a modern Ed25519 GPG key (interactive or batch)\ngpg --quick-generate-key \"Security Team <sec@example.com>\" ed25519 sign 1y\n\n# Create an ASCII-armored detached signature and verify it\ngpg --armor --detach-sign release-v1.0.tar.gz\ngpg --verify release-v1.0.tar.gz.asc release-v1.0.tar.gz\n\n# Encrypt a file to a recipient's public key\ngpg --encrypt --sign --armor -r recipient@example.com secret-report.txt",
      "GPGでEd25519鍵を作成し、リリース物の分離署名・検証と公開鍵暗号化を行う実践コマンドです。",
      "Generate an Ed25519 GPG key, create and verify detached signatures, and encrypt files for a recipient."
    ],
    "s-mime": [
      "bash",
      "# Sign an email body using S/MIME (CMS) with sender's certificate and key\nopenssl cms -sign -in message.txt -text -out signed.eml \\\n  -signer user.crt -inkey user.key -from \"alice@example.com\" -to \"bob@example.com\"\n\n# Verify S/MIME signature against trusted CA bundle\nopenssl cms -verify -in signed.eml -CAfile corp-ca.crt -out verified.txt",
      "OpenSSLのcmsコマンドでメール本文にS/MIME署名を付与し、信頼済みCAで署名を検証する例です。",
      "Sign and verify S/MIME email messages using OpenSSL cms with X.509 certificates."
    ],
    "envelope-encryption": [
      "python",
      "import os\nfrom cryptography.hazmat.primitives.ciphers.aead import AESGCM\n\n# Master KEK (normally stored in KMS/HSM)\nkek = AESGCM.generate_key(256)\n\ndef envelope_encrypt(plaintext: bytes) -> dict:\n    dek = AESGCM.generate_key(256)  # unique per record\n    data_nonce, key_nonce = os.urandom(12), os.urandom(12)\n    ciphertext = AESGCM(dek).encrypt(data_nonce, plaintext, b\"data\")\n    wrapped_dek = AESGCM(kek).encrypt(key_nonce, dek, b\"dek\")\n    return {\"data_nonce\": data_nonce, \"ct\": ciphertext, \"key_nonce\": key_nonce, \"wrapped_dek\": wrapped_dek}\n\ndef envelope_decrypt(bundle: dict) -> bytes:\n    dek = AESGCM(kek).decrypt(bundle[\"key_nonce\"], bundle[\"wrapped_dek\"], b\"dek\")\n    return AESGCM(dek).decrypt(bundle[\"data_nonce\"], bundle[\"ct\"], b\"data\")\n\nblob = envelope_encrypt(b\"customer PII record\")\nassert envelope_decrypt(blob) == b\"customer PII record\"",
      "データごとに生成したDEKで本体を暗号化し、KEKでDEKをラップするエンベロープ暗号化の実装例です。",
      "Envelope encryption wrapping per-record AES-GCM data keys (DEKs) with a master key-encrypting key (KEK)."
    ],
    "key-rotation": [
      "python",
      "import os\nfrom cryptography.hazmat.primitives.ciphers.aead import AESGCM\n\nKEYRING = {\n    \"v1\": AESGCM.generate_key(256),  # legacy key (decrypt-only)\n    \"v2\": AESGCM.generate_key(256),  # active key (encrypt & decrypt)\n}\nACTIVE_KID = \"v2\"\n\ndef encrypt_versioned(plaintext: bytes) -> tuple[str, bytes, bytes]:\n    nonce = os.urandom(12)\n    ct = AESGCM(KEYRING[ACTIVE_KID]).encrypt(nonce, plaintext, ACTIVE_KID.encode())\n    return ACTIVE_KID, nonce, ct\n\ndef decrypt_versioned(kid: str, nonce: bytes, ct: bytes) -> bytes:\n    return AESGCM(KEYRING[kid]).decrypt(nonce, ct, kid.encode())\n\n# Old v1 records remain readable while new writes use v2\nkid, nonce, ct = encrypt_versioned(b\"rotated secret\")\nassert decrypt_versioned(kid, nonce, ct) == b\"rotated secret\"",
      "暗号文に鍵バージョンID（kid）を紐付け、旧鍵の復号互換性を保ちつつ無停止で鍵ローテーションする設計例です。",
      "Zero-downtime cryptographic key rotation using versioned key IDs (kid) bound into AEAD associated data."
    ],
    "hardware-security-module": [
      "bash",
      "# List available PKCS#11 slots/tokens in an HSM or SoftHSM lab token\npkcs11-tool --module /usr/lib/softhsm/libsofthsm2.so --list-slots\n\n# Generate a non-extractable EC P-256 signing key inside the HSM\npkcs11-tool --module /usr/lib/softhsm/libsofthsm2.so --login --pin 1234 \\\n  --keypairgen --key-type EC:prime256v1 --id 01 --label \"app-signing-key\"\n\n# Sign data inside the HSM without exposing the private key to host RAM\npkcs11-tool --module /usr/lib/softhsm/libsofthsm2.so --login --pin 1234 \\\n  --sign --id 01 --mechanism ECDSA-SHA256 --input-file artifact.bin --output-file artifact.sig",
      "PKCS#11経由でHSM内にエクスポート不可な秘密鍵を生成し、秘密鍵をメモリに出さず署名する手順です。",
      "Generate a non-extractable signing key and perform hardware-backed signing via PKCS#11."
    ],
    "post-quantum-cryptography": [
      "bash",
      "# Verify OpenSSL 3.5+ support for NIST ML-KEM hybrid key exchange in TLS 1.3\nopenssl list -kem-algorithms | grep -i ML-KEM\n\n# Connect using hybrid post-quantum key exchange (X25519 + ML-KEM-768)\nopenssl s_client -connect pq.cloudflareresearch.com:443 \\\n  -groups X25519MLKEM768:X25519 </dev/null 2>/dev/null \\\n  | grep -E \"Protocol|Server Temp Key|Peer signature\"",
      "OpenSSL 3.5以降でNIST標準ML-KEM対応を確認し、ハイブリッド耐量子鍵交換（X25519MLKEM768）を検証します。",
      "Verify ML-KEM availability and test hybrid post-quantum TLS 1.3 key exchange (X25519MLKEM768) with OpenSSL."
    ],
    "homomorphic-encryption": [
      "python",
      "import math\n\n# Minimal additive Paillier homomorphic encryption demo (small lab primes only)\np, q = 61, 53\nn, g = p * q, p * q + 1\nn2 = n * n\nlam = math.lcm(p - 1, q - 1)\nmu = pow((pow(g, lam, n2) - 1) // n, -1, n)\n\ndef enc(m: int, r: int) -> int:\n    return (pow(g, m, n2) * pow(r, n, n2)) % n2\n\ndef dec(c: int) -> int:\n    return (((pow(c, lam, n2) - 1) // n) * mu) % n\n\n# Multiply ciphertexts -> decrypts to sum of plaintexts (14 + 28 = 42)\nc_sum = (enc(14, 17) * enc(28, 23)) % n2\nassert dec(c_sum) == 42",
      "暗号文同士の乗算が平文の加算に対応するPaillier加法準同型暗号の仕組みを最小コードで再現します（学習用小素数）。",
      "Educational Paillier additive homomorphic encryption demo showing encrypted addition without decryption."
    ],
    "authenticity-accountability-nonrepudiation": [
      "bash",
      "# Enforce SSH-key cryptographic signing for all Git commits (non-repudiation)\ngit config --global gpg.format ssh\ngit config --global user.signingkey ~/.ssh/id_ed25519.pub\ngit config --global commit.gpgsign true\ngit config --global tag.gpgsign true\n\n# Configure allowed signers file and verify commit signatures\necho \"dev@example.com $(cat ~/.ssh/id_ed25519.pub)\" >> ~/.ssh/allowed_signers\ngit config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers\ngit log --show-signature -n 3",
      "GitコミットにSSH鍵署名を強制し、作成者の真正性・責任追跡性・否認防止を検証可能にする設定です。",
      "Enforce SSH cryptographic signing on Git commits and verify authorship with allowed_signers."
    ],
    "confidentiality": [
      "bash",
      "# Encrypt a dedicated data partition at rest using Linux LUKS2 (AES-XTS)\nsudo cryptsetup luksFormat --type luks2 --cipher aes-xts-plain64 --key-size 512 /dev/sdb1\nsudo cryptsetup open /dev/sdb1 secure_data\nsudo mkfs.ext4 /dev/mapper/secure_data\nsudo mount /dev/mapper/secure_data /mnt/secure\n\n# Inspect active encryption parameters and cipher status\nsudo cryptsetup status secure_data",
      "LinuxのLUKS2でディスクボリュームを暗号化し、保存データの機密性（Data at Rest保護）を確保する手順です。",
      "Encrypt a Linux storage volume at rest with LUKS2 (AES-XTS-512) and verify active cipher status."
    ],
    "integrity": [
      "bash",
      "# Initialize AIDE (Advanced Intrusion Detection Environment) baseline database\nsudo aideinit\nsudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db\n\n# Run periodic file integrity verification against the signed baseline\nsudo aide --check\n\n# Quick SHA-256 checksum manifest verification for deployment configs\nsha256sum /etc/nginx/nginx.conf /etc/ssh/sshd_config > /root/config.sha256\nsha256sum -c /root/config.sha256",
      "AIDEおよびsha256sumでシステム重要ファイルのベースラインを作成し、意図しない改ざんを検知します。",
      "Establish and verify a file integrity baseline using AIDE and SHA-256 checksum manifests."
    ],
    "availability": [
      "conf",
      "# NGINX rate and connection limiting to protect service availability\nhttp {\n    limit_req_zone  $binary_remote_addr zone=api_rate:20m rate=10r/s;\n    limit_conn_zone $binary_remote_addr zone=addr_conn:10m;\n\n    server {\n        listen 443 ssl;\n        location /api/ {\n            limit_req  zone=api_rate burst=20 nodelay;\n            limit_conn addr_conn 15;\n            limit_req_status 429;\n            proxy_pass http://app_upstream;\n        }\n    }\n}",
      "IP単位の秒間リクエスト数と同時接続数を制限し、過負荷時にもサービス可用性を維持するNGINX設定です。",
      "Protect backend availability in NGINX using per-IP request rate limiting and concurrent connection caps."
    ],
    "authentication-factors-mfa": [
      "conf",
      "# /etc/pam.d/sshd (require TOTP MFA in addition to SSH key)\nauth required pam_google_authenticator.so nullok\n\n# /etc/ssh/sshd_config.d/20-mfa.conf\nPubkeyAuthentication yes\nKbdInteractiveAuthentication yes\nAuthenticationMethods publickey,keyboard-interactive\n\n# User enrollment command:\n# google-authenticator -t -d -f -r 3 -R 30 -W",
      "SSHログインに公開鍵（所有要素）とTOTP（動的コード）の2要素認証を必須化するPAM/sshd設定例です。",
      "Require multi-factor SSH authentication combining public keys with PAM TOTP verification."
    ],
    "totp-hotp": [
      "python",
      "import base64, hashlib, hmac, struct, time\n\ndef generate_totp(secret_b32: str, step: int = 30, digits: int = 6, now: int | None = None) -> str:\n    key = base64.b32decode(secret_b32.upper().replace(\" \", \"\"), casefold=True)\n    counter = int((now or time.time()) // step)\n    digest = hmac.new(key, struct.pack(\">Q\", counter), hashlib.sha1).digest()\n    offset = digest[-1] & 0x0F\n    code = (struct.unpack(\">I\", digest[offset:offset + 4])[0] & 0x7FFFFFFF) % (10 ** digits)\n    return str(code).zfill(digits)\n\n# RFC 6238 verification within +/- 1 time window (30s skew tolerance)\nsecret = \"JBSWY3DPEHPK3PXP\"\notp = generate_totp(secret)\nnow = int(time.time())\nvalid = any(hmac.compare_digest(otp, generate_totp(secret, now=now + d * 30)) for d in (-1, 0, 1))\nassert valid",
      "標準ライブラリのみでRFC 6238準拠のTOTPコードを生成し、±1ステップの時刻ズレを許容して検証するPython実装です。",
      "RFC 6238 TOTP generator and +/-1 window verifier implemented with Python standard library only."
    ],
    "fido2-passkey": [
      "javascript",
      "// Browser WebAuthn Passkey registration (RP provides random challenge from server)\nasync function registerPasskey(serverChallengeBytes, userIdBytes) {\n  const credential = await navigator.credentials.create({\n    publicKey: {\n      challenge: serverChallengeBytes,\n      rp: { name: \"Example App\", id: \"app.example.com\" },\n      user: { id: userIdBytes, name: \"alice@example.com\", displayName: \"Alice\" },\n      pubKeyCredParams: [{ type: \"public-key\", alg: -7 }], // ES256\n      authenticatorSelection: { residentKey: \"required\", userVerification: \"required\" },\n      timeout: 60000\n    }\n  });\n  return credential; // Send attestationObject & clientDataJSON to server for verification\n}",
      "WebAuthn APIでオリジンに紐付くパスキー（ES256・UV必須）を登録し、フィッシング耐性認証を実装する例です。",
      "Browser WebAuthn Passkey registration enforcing origin binding, resident keys, and user verification."
    ],
    "passwordless-auth": [
      "bash",
      "# Generate a FIDO2 hardware-backed resident SSH key (e.g., YubiKey)\nssh-keygen -t ed25519-sk -O resident -O verify-required -C \"alice@example.com\"\n\n# Enforce passwordless public-key-only SSH login in /etc/ssh/sshd_config.d/10-passwordless.conf\ncat <<'EOF' | sudo tee /etc/ssh/sshd_config.d/10-passwordless.conf\nPasswordAuthentication no\nKbdInteractiveAuthentication no\nPubkeyAuthentication yes\nPubkeyAcceptedAlgorithms sk-ssh-ed25519@openssh.com,ssh-ed25519\nEOF\nsudo sshd -t && sudo systemctl reload sshd",
      "FIDO2セキュリティキー（ed25519-sk）とパスワード認証無効化を組み合わせたSSHパスワードレス認証の構成です。",
      "Configure passwordless SSH authentication using FIDO2 hardware-backed Ed25519 keys."
    ],
    "oauth-pkce": [
      "javascript",
      "import crypto from \"node:crypto\";\n\n// RFC 7636 PKCE: generate high-entropy verifier and S256 challenge\nconst codeVerifier = crypto.randomBytes(32).toString(\"base64url\");\nconst codeChallenge = crypto\n  .createHash(\"sha256\")\n  .update(codeVerifier)\n  .digest(\"base64url\");\n\n// Server-side verification when exchanging authorization code\nfunction verifyPkce(receivedVerifier, storedChallenge) {\n  const computed = crypto.createHash(\"sha256\").update(receivedVerifier).digest(\"base64url\");\n  return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(storedChallenge));\n}\nconsole.assert(verifyPkce(codeVerifier, codeChallenge));",
      "OAuth 2.0認可コード横取りを防ぐPKCE（S256）のcode_verifier生成とサーバ側検証のNode.js実装です。",
      "Generate and verify RFC 7636 OAuth 2.0 PKCE S256 code verifier and challenge in Node.js."
    ],
    "oauth-token-revocation": [
      "bash",
      "# Revoke a compromised refresh/access token via RFC 7009 revocation endpoint\ncurl -fsS -X POST https://auth.example.com/oauth2/revoke \\\n  -H \"Content-Type: application/x-www-form-urlencoded\" \\\n  -u \"$OAUTH_CLIENT_ID:$OAUTH_CLIENT_SECRET\" \\\n  --data-urlencode \"token=$REFRESH_TOKEN\" \\\n  --data-urlencode \"token_type_hint=refresh_token\" \\\n  -w \"HTTP %{http_code}\\n\"",
      "RFC 7009準拠のトークン失効エンドポイントへリクエストを送り、漏洩やログアウト時にトークンを即時無効化します。",
      "Revoke an OAuth 2.0 refresh or access token via the RFC 7009 token revocation endpoint."
    ],
    "jwt-algorithm-confusion": [
      "javascript",
      "import jwt from \"jsonwebtoken\";\nimport fs from \"node:fs\";\n\nconst PUBLIC_KEY = fs.readFileSync(\"/etc/ssl/jwt-rs256.pub\", \"utf8\");\n\nexport function verifyAccessToken(token) {\n  // Explicitly pin asymmetric algorithm (blocks alg=none and HS256 downgrade)\n  return jwt.verify(token, PUBLIC_KEY, {\n    algorithms: [\"RS256\"],\n    issuer: \"https://auth.example.com\",\n    audience: \"https://api.example.com\",\n    clockTolerance: 5\n  });\n}",
      "JWT検証時にアルゴリズムをRS256へ厳格に固定し、alg=noneやHS256へのダウングレード攻撃を防止します。",
      "Prevent JWT algorithm confusion by pinning RS256 and validating issuer and audience claims."
    ],
    "session-timeout-rotation": [
      "javascript",
      "// Express session hardening: idle timeout, absolute expiry, and ID rotation\napp.use(session({\n  name: \"__Host-sid\",\n  secret: process.env.SESSION_SECRET,\n  resave: false,\n  saveUninitialized: false,\n  rolling: true,\n  cookie: { httpOnly: true, secure: true, sameSite: \"lax\", maxAge: 15 * 60 * 1000 }\n}));\n\napp.post(\"/login\", authenticateUser, (req, res) => {\n  req.session.regenerate((err) => {\n    if (err) return res.sendStatus(500);\n    req.session.userId = req.user.id;\n    req.session.absoluteExpiry = Date.now() + 8 * 60 * 60 * 1000;\n    res.redirect(\"/dashboard\");\n  });\n});",
      "ログイン時のセッションID再生成、15分のアイドルタイムアウト、8時間の絶対有効期限を設定する実装例です。",
      "Enforce session ID rotation on login, idle rolling timeout, and absolute session expiry in Express."
    ],
    "session-hijacking": [
      "http",
      "HTTP/1.1 200 OK\nSet-Cookie: __Host-session=9f8e7d6c5b4a...; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=1800\nStrict-Transport-Security: max-age=63072000; includeSubDomains\nCache-Control: no-store, private\nPragma: no-cache",
      "__Host-プレフィックス、HttpOnly、Secure、SameSiteおよびキャッシュ禁止ヘッダでセッションCookie盗難リスクを低減します。",
      "Harden session cookies with __Host- prefix, Secure, HttpOnly, SameSite, and no-store cache headers."
    ],
    "session-fixation": [
      "python",
      "import secrets\nfrom flask import Flask, session, request, redirect\n\napp = Flask(__name__)\n\n@app.post(\"/login\")\ndef login():\n    user = verify_credentials(request.form[\"email\"], request.form[\"password\"])\n    if not user:\n        return (\"Unauthorized\", 401)\n    # Invalidate any pre-authentication session state and issue a fresh token\n    session.clear()\n    session[\"sid\"] = secrets.token_urlsafe(32)\n    session[\"user_id\"] = user.id\n    return redirect(\"/home\")",
      "認証成功直前に既存セッションを完全破棄して新規CSPRNGセッションIDを発行し、セッションフィクセーションを防ぎます。",
      "Prevent session fixation by clearing pre-auth session state and issuing a fresh CSPRNG session ID."
    ],
    "single-sign-on": [
      "python",
      "import jwt\nfrom jwt import PyJWKClient\n\nISSUER = \"https://idp.example.com\"\nJWKS_URL = f\"{ISSUER}/.well-known/jwks.json\"\njwks_client = PyJWKClient(JWKS_URL)\n\ndef verify_oidc_id_token(id_token: str, client_id: str, expected_nonce: str) -> dict:\n    signing_key = jwks_client.get_signing_key_from_jwt(id_token)\n    claims = jwt.decode(\n        id_token, signing_key.key, algorithms=[\"RS256\"],\n        audience=client_id, issuer=ISSUER\n    )\n    if claims.get(\"nonce\") != expected_nonce:\n        raise ValueError(\"OIDC nonce mismatch\")\n    return claims",
      "OIDCプロバイダのJWKS公開鍵を取得し、署名・iss・aud・nonceを検証して安全なSSOログインを実現します。",
      "Validate an OpenID Connect ID token against the IdP's JWKS endpoint, checking signature, issuer, audience, and nonce."
    ],
    "saml": [
      "python",
      "from datetime import datetime, timezone\n\ndef validate_saml_conditions(assertion: dict, expected_entity_id: str, expected_request_id: str) -> None:\n    now = datetime.now(timezone.utc)\n    if not assertion.get(\"xml_signature_verified\"):\n        raise ValueError(\"Invalid or missing XML signature\")\n    if assertion[\"audience\"] != expected_entity_id:\n        raise ValueError(\"AudienceRestriction mismatch\")\n    if assertion[\"in_response_to\"] != expected_request_id:\n        raise ValueError(\"Unexpected InResponseTo (possible replay)\")\n    if not (assertion[\"not_before\"] <= now < assertion[\"not_on_or_after\"]):\n        raise ValueError(\"SAML assertion expired or not yet valid\")",
      "SAMLアサーションのXML署名検証済みフラグ、Audience、InResponseTo、有効期間を厳密に検査する防御ロジックです。",
      "Validate critical SAML 2.0 assertion invariants: XML signature, AudienceRestriction, InResponseTo, and time bounds."
    ],
    "kerberos": [
      "bash",
      "# Obtain a Ticket Granting Ticket (TGT) for the current principal\nkinit alice@EXAMPLE.COM\n\n# Inspect cached TGT, service tickets, encryption types, and expiration\nklist -e -f\n\n# Verify service principal keytab entries without exposing plaintext passwords\nklist -kt /etc/krb5.keytab\n\n# Destroy cached tickets on logout to limit ticket theft exposure\nkdestroy",
      "KerberosのTGT取得（kinit）、暗号種別・有効期限確認（klist）、keytab検証、ログアウト時のチケット破棄手順です。",
      "Obtain, inspect, verify keytabs, and destroy Kerberos tickets using kinit, klist, and kdestroy."
    ],
    "ldap-active-directory": [
      "bash",
      "# Query directory securely over LDAPS with strict TLS certificate verification\nLDAPTLS_REQCERT=demand LDAPTLS_CACERT=/etc/ssl/corp-ca.crt \\\nldapsearch -x -H ldaps://ad.example.com:636 \\\n  -D \"cn=svc-readonly,ou=ServiceAccounts,dc=example,dc=com\" -W \\\n  -b \"ou=Users,dc=example,dc=com\" \\\n  \"(sAMAccountName=alice)\" mail memberOf",
      "LDAPS（ポート636）かつ証明書検証必須（LDAPTLS_REQCERT=demand）で安全にディレクトリ属性を照会します。",
      "Query LDAP/Active Directory over LDAPS with strict TLS certificate verification enabled."
    ],
    "rbac": [
      "python",
      "ROLE_PERMISSIONS = {\n    \"viewer\": {\"docs:read\"},\n    \"editor\": {\"docs:read\", \"docs:write\"},\n    \"admin\":  {\"docs:read\", \"docs:write\", \"users:manage\"},\n}\n\ndef authorize(user_roles: list[str], required_perm: str) -> bool:\n    # Default-deny: grant only if an assigned role explicitly holds the permission\n    granted = set().union(*(ROLE_PERMISSIONS.get(r, set()) for r in user_roles))\n    return required_perm in granted\n\nassert authorize([\"editor\"], \"docs:write\")\nassert not authorize([\"viewer\"], \"users:manage\")",
      "ロールごとの許可権限テーブルを参照し、デフォルト拒否（default-deny）で認可判定するRBAC実装例です。",
      "Default-deny Role-Based Access Control (RBAC) authorization helper mapping roles to permissions."
    ],
    "abac": [
      "rego",
      "package authz.abac\n\ndefault allow := false\n\n# Allow read if user clearance >= doc level and department matches\nallow if {\n    input.action == \"read\"\n    input.user.department == input.resource.department\n    input.user.clearance >= input.resource.classification\n    input.env.mfa_verified == true\n}",
      "ユーザー属性（部署・権限レベル・MFA状態）とリソース属性を組み合わせて認可判定するOPA/RegoのABACポリシーです。",
      "Attribute-Based Access Control (ABAC) policy in OPA Rego evaluating user, resource, and MFA context."
    ],
    "principle-of-least-privilege": [
      "json",
      "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"ReadOnlySinglePrefix\",\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\"],\n      \"Resource\": \"arn:aws:s3:::corp-reports-prod/finance/2026/*\",\n      \"Condition\": {\n        \"Bool\": { \"aws:SecureTransport\": \"true\" }\n      }\n    }\n  ]\n}",
      "特定S3プレフィックスの読み取り専用かつHTTPS通信必須に権限を最小化したAWS IAMポリシー例です。",
      "Least-privilege AWS IAM policy scoped to read-only access on a single S3 prefix over HTTPS only."
    ],
    "privileged-access-management": [
      "conf",
      "# /etc/sudoers.d/app-ops (validated with: sudo visudo -cf /etc/sudoers.d/app-ops)\nDefaults use_pty\nDefaults logfile=\"/var/log/sudo.log\"\n\n# Grant only exact service restart commands without interactive shell escape\n%app-ops ALL=(root) NOEXEC: /usr/bin/systemctl restart myapp.service, \\\n                            /usr/bin/systemctl status myapp.service",
      "sudoの実行可能コマンドを最小限に限定し、NOEXECと操作ログ記録を有効化する特権アクセス管理設定です。",
      "Restrict privileged commands via scoped sudoers rules with NOEXEC and audit logging."
    ],
    "jit-access": [
      "bash",
      "# Request short-lived (15-minute) elevated AWS credentials tied to a ticket ID\naws sts assume-role \\\n  --role-arn arn:aws:iam::123456789012:role/ProdIncidentResponder \\\n  --role-session-name \"alice-inc-4821\" \\\n  --duration-seconds 900 \\\n  --serial-number arn:aws:iam::123456789012:mfa/alice \\\n  --token-code 123456 \\\n  --query 'Credentials.[AccessKeyId,Expiration]' --output table",
      "MFA認証とチケット紐付けセッション名で15分間限定の一時特権（STS）を発行するJITアクセス手順です。",
      "Issue time-bounded 15-minute Just-In-Time (JIT) AWS credentials requiring MFA and a traceable session name."
    ],
    "break-glass-account": [
      "hcl",
      "# Terraform: Alert immediately whenever the emergency break-glass IAM user is used\nresource \"aws_cloudwatch_event_rule\" \"break_glass_alert\" {\n  name        = \"alert-break-glass-usage\"\n  description = \"Trigger high-priority alert on any break-glass account API call\"\n  event_pattern = jsonencode({\n    source      = [\"aws.signin\", \"aws.iam\"],\n    detail      = { userIdentity = { userName = [\"break-glass-admin\"] } }\n  })\n}\n\nresource \"aws_cloudwatch_event_target\" \"notify_soc\" {\n  rule = aws_cloudwatch_event_rule.break_glass_alert.name\n  arn  = aws_sns_topic.security_pager.arn\n}",
      "緊急用ブレイクグラスアカウントの使用をEventBridgeで即時検知し、SOCへ自動通報するTerraform定義です。",
      "Terraform EventBridge rule triggering an immediate SNS security alert on any break-glass account usage."
    ],
    "segregation-of-duties": [
      "bash",
      "# Enforce independent peer review & prevent self-approval on main branch via GitHub CLI\ngh api -X PUT repos/example-org/payments-api/branches/main/protection \\\n  -H \"Accept: application/vnd.github+json\" \\\n  --input - <<'EOF'\n{\n  \"required_status_checks\": { \"strict\": true, \"contexts\": [\"ci/test\", \"ci/sast\"] },\n  \"enforce_admins\": true,\n  \"required_pull_request_reviews\": {\n    \"required_approving_review_count\": 2,\n    \"dismiss_stale_reviews\": true,\n    \"require_code_owner_reviews\": true\n  },\n  \"restrictions\": null\n}\nEOF",
      "GitHubブランチ保護で2名以上の承認・CODEOWNERSレビュー・管理者例外禁止を強制し、職務分掌を担保します。",
      "Enforce Segregation of Duties on GitHub main branch requiring two reviews, CODEOWNERS approval, and admin enforcement."
    ],
    "need-to-know": [
      "sql",
      "-- PostgreSQL Row-Level Security (RLS) enforcing strict tenant need-to-know isolation\nALTER TABLE customer_records ENABLE ROW LEVEL SECURITY;\nALTER TABLE customer_records FORCE ROW LEVEL SECURITY;\n\nCREATE POLICY tenant_isolation_policy ON customer_records\n  USING (tenant_id = current_setting('app.current_tenant', true));\n\n-- Application sets tenant context per transaction:\n-- SET LOCAL app.current_tenant = 'tenant_a';\n-- SELECT * FROM customer_records;",
      "PostgreSQLの行レベルセキュリティ（RLS）でトランザクション単位のテナント分離を実現し、必要最小限の閲覧に限定します。",
      "Enforce need-to-know data isolation using PostgreSQL Row-Level Security bound to the session tenant."
    ],
    "ciem-identity": [
      "bash",
      "# Audit AWS IAM policies for overly broad wildcard permissions (CIEM hygiene check)\naws iam list-policies --scope Local --query 'Policies[*].[PolicyName,Arn,DefaultVersionId]' --output text \\\n| while read -r name arn ver; do\n  aws iam get-policy-version --policy-arn \"$arn\" --version-id \"$ver\" \\\n    --query 'PolicyVersion.Document.Statement[?Effect==`Allow` && (Action==`*` || Resource==`*`)]' \\\n    --output text | grep -q . && echo \"REVIEW OVER-PRIVILEGED POLICY: $name ($arn)\"\ndone",
      "AWS IAMのカスタムポリシーからワイルドカード（*）権限を持つ過剰権限ポリシーを抽出する棚卸しスクリプトです。",
      "Audit local AWS IAM policies to surface overly permissive wildcard Action or Resource grants."
    ],
    "zero-trust-architecture": [
      "yaml",
      "# Istio AuthorizationPolicy enforcing Zero Trust mTLS identity & path allowlist\napiVersion: security.istio.io/v1\nkind: AuthorizationPolicy\nmetadata:\n  name: billing-api-zero-trust\n  namespace: production\nspec:\n  selector:\n    matchLabels:\n      app: billing-api\n  action: ALLOW\n  rules:\n    - from:\n        - source:\n            principals: [\"cluster.local/ns/production/sa/checkout-svc\"]\n      to:\n        - operation:\n            methods: [\"POST\"]\n            paths: [\"/v1/charges\"]",
      "ネットワーク位置ではなくSPIFFEワークロードID（mTLS）と許可メソッド・パスで通信を制御するゼロトラスト設定です。",
      "Zero Trust Istio AuthorizationPolicy restricting service-to-service access by SPIFFE identity and exact endpoint."
    ],
    "dynamic-secrets-vault": [
      "bash",
      "# Request short-lived dynamic PostgreSQL credentials from HashiCorp Vault\nvault read database/creds/app-readonly\n\n# Renew lease if needed, or revoke immediately when job completes\nvault lease revoke database/creds/app-readonly/a1b2c3d4-example",
      "HashiCorp Vaultから有効期限付きの動的DB認証情報をオンデマンド取得し、利用後に即時失効させる手順です。",
      "Generate short-lived dynamic database credentials from HashiCorp Vault and revoke the lease after use."
    ],
    "biometric-authentication": [
      "javascript",
      "// WebAuthn assertion requiring on-device biometric / platform user verification\nconst assertion = await navigator.credentials.get({\n  publicKey: {\n    challenge: serverChallengeBytes,\n    rpId: \"app.example.com\",\n    userVerification: \"required\", // Enforces biometric/PIN check on authenticator\n    timeout: 60000\n  }\n});\n// Biometric template never leaves the device; server verifies signed challenge only.",
      "生体テンプレートを端末外に出さず、端末内生体認証（userVerification: required）と公開鍵署名で認証する例です。",
      "Require local device biometric/PIN verification via WebAuthn without transmitting biometric templates to the server."
    ],
    "sql-injection": [
      "python",
      "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, role TEXT)\")\nconn.execute(\"INSERT INTO users (email, role) VALUES (?, ?)\", (\"alice@example.com\", \"member\"))\n\ndef find_user_by_email(email: str):\n    # Parameterized query separates SQL syntax from untrusted user input\n    cur = conn.execute(\"SELECT id, email, role FROM users WHERE email = ?\", (email,))\n    return cur.fetchone()\n\nprint(find_user_by_email(\"alice@example.com\"))",
      "プレースホルダ（パラメータ化クエリ）を用いてSQL構文とユーザー入力を完全に分離し、SQLインジェクションを防止します。",
      "Prevent SQL injection by binding untrusted input via parameterized SQL queries."
    ],
    "xss": [
      "javascript",
      "// 1. Safe DOM rendering: always use textContent instead of innerHTML for untrusted text\nfunction renderComment(container, userComment) {\n  const p = document.createElement(\"p\");\n  p.textContent = userComment; // Auto-escaped as plain text, never parsed as HTML/JS\n  container.appendChild(p);\n}\n\n// 2. Pair with strict HTTP Content-Security-Policy header on server:\n// Content-Security-Policy: default-src 'self'; script-src 'nonce-RANDOM' 'strict-dynamic'; object-src 'none'; base-uri 'none'",
      "DOM操作にtextContentを使用してHTML解釈を防ぎ、nonce付きCSPと組み合わせてXSSを多層防御する実装例です。",
      "Prevent XSS using safe textContent DOM insertion paired with a strict nonce-based Content-Security-Policy."
    ],
    "csrf": [
      "python",
      "import hmac, secrets\nfrom flask import Flask, session, request, abort\n\napp = Flask(__name__)\napp.config.update(SESSION_COOKIE_SAMESITE=\"Lax\", SESSION_COOKIE_SECURE=True, SESSION_COOKIE_HTTPONLY=True)\n\ndef issue_csrf_token() -> str:\n    token = session.get(\"csrf_token\") or secrets.token_urlsafe(32)\n    session[\"csrf_token\"] = token\n    return token\n\n@app.post(\"/account/email\")\ndef update_email():\n    submitted = request.form.get(\"csrf_token\", \"\")\n    expected = session.get(\"csrf_token\", \"\")\n    if not expected or not hmac.compare_digest(submitted, expected):\n        abort(403)\n    return \"Updated\"",
      "SameSite=Lax Cookieに加え、CSPRNGによるSynchronizer Tokenを定数時間比較で検証してCSRFを防御します。",
      "Defend against CSRF with SameSite cookies and constant-time Synchronizer Token validation."
    ],
    "ssrf": [
      "python",
      "import ipaddress, socket\nfrom urllib.parse import urlparse\n\nALLOWED_HOSTS = {\"api.partner.example.com\"}\n\ndef validate_outbound_url(url: str) -> str:\n    parsed = urlparse(url)\n    if parsed.scheme != \"https\" or parsed.hostname not in ALLOWED_HOSTS:\n        raise ValueError(\"URL scheme or host not allowed\")\n    for info in socket.getaddrinfo(parsed.hostname, 443, type=socket.SOCK_STREAM):\n        ip = ipaddress.ip_address(info[4][0])\n        if not ip.is_global:  # Blocks loopback, RFC1918 private, link-local/metadata IPs\n            raise ValueError(f\"Blocked non-public IP: {ip}\")\n    return url",
      "HTTPSとホスト許可リストを検査し、DNS解決後IPがグローバルIP以外（内部・メタデータIP等）なら遮断するSSRF対策です。",
      "Mitigate SSRF by enforcing HTTPS, a host allowlist, and verifying resolved IPs are globally routable."
    ],
    "os-command-injection": [
      "python",
      "import re, subprocess\n\nHOST_RE = re.compile(r\"^[a-zA-Z0-9.-]{1,253}$\")\n\ndef safe_dns_lookup(hostname: str) -> str:\n    if not HOST_RE.fullmatch(hostname):\n        raise ValueError(\"Invalid hostname format\")\n    # Pass arguments as a list with shell=False and '--' to stop option parsing\n    proc = subprocess.run(\n        [\"dig\", \"+short\", \"--\", hostname],\n        shell=False, capture_output=True, text=True, timeout=5, check=True\n    )\n    return proc.stdout",
      "shell=Falseの引数配列渡し・厳格な入力検証・オプション終端(--)でOSコマンドインジェクションを完全に防ぎます。",
      "Prevent OS command injection with strict allowlist validation, shell=False argument arrays, and '--' delimiter."
    ],
    "directory-traversal": [
      "python",
      "from pathlib import Path\n\nBASE_DIR = Path(\"/var/app/uploads\").resolve()\n\ndef resolve_safe_upload(filename: str) -> Path:\n    if \"/\" in filename or \"\\\\\" in filename:\n        raise ValueError(\"Path separators not allowed\")\n    target = (BASE_DIR / filename).resolve()\n    if not target.is_relative_to(BASE_DIR):\n        raise ValueError(\"Path escapes base directory\")\n    return target",
      "Path.resolve()で正規化した後にis_relative_to(BASE_DIR)で基準ディレクトリ配下であることを検証し、パストラバーサルを防止します。",
      "Block directory traversal by canonicalizing paths with resolve() and verifying is_relative_to(BASE_DIR)."
    ],
    "clickjacking": [
      "http",
      "HTTP/1.1 200 OK\nContent-Security-Policy: frame-ancestors 'none'\nX-Frame-Options: DENY\nContent-Type: text/html; charset=utf-8",
      "CSPのframe-ancestors 'none'とX-Frame-Options: DENYで他サイトによるiframe埋め込みを禁止し、クリックジャッキングを防ぎます。",
      "Prevent clickjacking by disallowing framing via CSP frame-ancestors 'none' and X-Frame-Options: DENY."
    ],
    "open-redirect": [
      "python",
      "from urllib.parse import urlsplit\n\nALLOWED_REDIRECT_HOSTS = {\"app.example.com\", \"docs.example.com\"}\n\ndef safe_redirect_target(next_url: str) -> str:\n    parts = urlsplit(next_url)\n    # Allow strictly relative paths (reject //evil.example) or allowlisted HTTPS hosts\n    if not parts.scheme and not parts.netloc and next_url.startswith(\"/\") and not next_url.startswith(\"//\"):\n        return next_url\n    if parts.scheme == \"https\" and parts.hostname in ALLOWED_REDIRECT_HOSTS:\n        return next_url\n    return \"/dashboard\"",
      "urlsplitで相対パス（//始まりのプロトコル相対URLを除外）または許可ドメインのみに遷移先を限定し、オープンリダイレクトを防ぎます。",
      "Prevent open redirects by permitting only safe relative paths or strictly allowlisted HTTPS hosts."
    ],
    "insecure-deserialization": [
      "python",
      "import json, yaml\nfrom pydantic import BaseModel, Field\n\nclass JobRequest(BaseModel):\n    job_id: str = Field(pattern=r\"^[a-z0-9_-]{1,32}$\")\n    retries: int = Field(ge=0, le=5)\n\n# Safe data-only deserialization (never use pickle.loads or yaml.load on untrusted input)\ndef parse_untrusted_json(raw: str) -> JobRequest:\n    return JobRequest.model_validate(json.loads(raw))\n\ndef parse_untrusted_yaml(raw: str) -> dict:\n    return yaml.safe_load(raw)",
      "pickle等の任意コード実行可能なデシリアライザを避け、json.loads＋Pydanticスキーマ検証やyaml.safe_loadを使用します。",
      "Avoid unsafe deserializers by using data-only JSON/yaml.safe_load with strict schema validation."
    ],
    "xxe": [
      "python",
      "import defusedxml.ElementTree as SafeET\n\ndef parse_invoice_xml(xml_bytes: bytes) -> str:\n    # defusedxml forbids DOCTYPE, external entities, and entity expansion by default\n    root = SafeET.fromstring(xml_bytes, forbid_dtd=True, forbid_entities=True, forbid_external=True)\n    return root.findtext(\"invoiceId\", default=\"\")",
      "defusedxmlでDTD・外部実体参照・エンティティ展開を明示的に禁止し、XXE脆弱性を防止するPython実装です。",
      "Prevent XXE attacks by parsing untrusted XML with defusedxml and forbidding DTDs and external entities."
    ],
    "broken-access-control": [
      "python",
      "def get_order_for_user(db, order_id: int, current_user_id: int):\n    # Enforce object-level authorization inside the query itself (prevents IDOR)\n    row = db.execute(\n        \"SELECT id, total_cents, status FROM orders WHERE id = ? AND owner_id = ?\",\n        (order_id, current_user_id),\n    ).fetchone()\n    if row is None:\n        raise PermissionError(\"Order not found or access denied\")\n    return row",
      "オブジェクトIDだけでなく認証済みユーザーID（owner_id）をクエリ条件に含め、IDOR等のアクセス制御不備を防止します。",
      "Prevent Broken Access Control (IDOR) by scoping database lookups to both object ID and authenticated owner."
    ],
    "buffer-overflow": [
      "c",
      "#include <stdio.h>\n#include <stddef.h>\n\n/* Bounds-checked formatting prevents stack buffer overflow */\nvoid format_greeting(char *dst, size_t dst_size, const char *user) {\n    if (dst == NULL || dst_size == 0) return;\n    snprintf(dst, dst_size, \"Hello, %.64s\", user ? user : \"guest\");\n}\n\n/* Compile with modern memory-safety hardening flags:\n * gcc -O2 -Wall -Wextra -fstack-protector-strong -D_FORTIFY_SOURCE=3 -fPIE -pie -Wl,-z,relro,-z,now app.c -o app\n */",
      "サイズ上限付きsnprintfでバッファ境界を守り、スタックカナリア・FORTIFY・PIE・Full RELRO付きでコンパイルする防御例です。",
      "Prevent buffer overflows with bounds-checked snprintf and compiler hardening flags (stack protector, FORTIFY, PIE, RELRO)."
    ],
    "race-condition-vulnerability": [
      "sql",
      "-- Atomic conditional UPDATE prevents TOCTOU double-spend race conditions\nBEGIN;\nUPDATE accounts\n   SET balance_cents = balance_cents - 5000\n WHERE account_id = 42\n   AND balance_cents >= 5000\nRETURNING balance_cents;\n-- If 0 rows returned, abort/reject: insufficient funds (no check-then-act gap)\nCOMMIT;",
      "残高確認と減算を単一のアトミックUPDATE文に統合し、並行リクエストによる二重消費（TOCTOU競合状態）を防止します。",
      "Eliminate check-then-act race conditions using an atomic conditional SQL UPDATE with RETURNING."
    ],
    "prototype-pollution": [
      "javascript",
      "const BLOCKED_KEYS = new Set([\"__proto__\", \"constructor\", \"prototype\"]);\n\nexport function safeMerge(target, source) {\n  for (const [key, value] of Object.entries(source)) {\n    if (BLOCKED_KEYS.has(key) || !Object.hasOwn(source, key)) continue;\n    if (value && typeof value === \"object\" && !Array.isArray(value)) {\n      if (!Object.hasOwn(target, key) || typeof target[key] !== \"object\") {\n        target[key] = Object.create(null);\n      }\n      safeMerge(target[key], value);\n    } else {\n      target[key] = value;\n    }\n  }\n  return target;\n}",
      "__proto__・constructor・prototypeキーを明示拒否しObject.create(null)を使うことでプロトタイプ汚染を防止します。",
      "Prevent prototype pollution by rejecting dangerous keys and creating null-prototype objects during recursive merges."
    ],
    "ssti-vulnerability": [
      "python",
      "from jinja2.sandbox import SandboxedEnvironment\nfrom jinja2 import FileSystemLoader\n\n# Load only static, developer-authored template files; pass user input strictly as data\nenv = SandboxedEnvironment(loader=FileSystemLoader(\"templates\"), autoescape=True)\n\ndef render_welcome(username: str) -> str:\n    template = env.get_template(\"welcome.html\")  # Never call env.from_string(user_input)\n    return template.render(username=username)",
      "ユーザー入力をテンプレート文字列に結合せず、静的テンプレートへ変数として渡しSandboxedEnvironmentでSSTIを防止します。",
      "Prevent SSTI by rendering static templates with SandboxedEnvironment and passing untrusted input only as data."
    ],
    "crlf-injection": [
      "python",
      "def safe_header_value(raw: str) -> str:\n    # Reject CR/LF and NUL characters to prevent HTTP response splitting / header injection\n    if any(ch in raw for ch in (\"\\r\", \"\\n\", \"\\x00\")):\n        raise ValueError(\"Invalid control character in HTTP header\")\n    return raw.strip()\n\nassert safe_header_value(\"en-US\") == \"en-US\"",
      "HTTPレスポンスヘッダ値からCR/LF・NUL文字を厳格に拒否し、CRLFインジェクション（レスポンス分割）を防ぎます。",
      "Reject CR, LF, and NUL control characters before writing values into HTTP response headers."
    ],
    "ldap-injection": [
      "python",
      "from ldap3.utils.conv import escape_filter_chars\n\ndef build_safe_ldap_filter(username: str) -> str:\n    # Escapes special RFC 4515 filter characters (*, (, ), \\, NUL)\n    safe_user = escape_filter_chars(username)\n    return f\"(&(objectClass=person)(uid={safe_user}))\"\n\nprint(build_safe_ldap_filter(\"alice\"))",
      "ldap3のescape_filter_charsでRFC 4515特殊文字をエスケープし、LDAP検索フィルタの改ざんを防ぎます。",
      "Escape untrusted values using RFC 4515 filter escaping before building LDAP search queries."
    ],
    "graphql-introspection-risk": [
      "javascript",
      "import { ApolloServer } from \"@apollo/server\";\nimport depthLimit from \"graphql-depth-limit\";\n\nconst server = new ApolloServer({\n  typeDefs,\n  resolvers,\n  // Disable schema introspection in production and bound query nesting depth\n  introspection: process.env.NODE_ENV !== \"production\",\n  validationRules: [depthLimit(6)]\n});",
      "本番環境でGraphQLイントロスペクションを無効化し、クエリ深さ制限（depthLimit）でスキーマ露出と過負荷を防ぎます。",
      "Disable GraphQL introspection in production and enforce a maximum query depth limit."
    ],
    "dependency-confusion": [
      "conf",
      "# .npmrc: pin internal scoped packages to private registry only\n@acme-internal:registry=https://npm.internal.example.com/\n//npm.internal.example.com/:_authToken=${NPM_PRIVATE_TOKEN}\nignore-scripts=true\n\n# CI deterministic install using lockfile integrity hashes:\n# npm ci --ignore-scripts",
      "社内スコープパッケージの参照先をプライベートレジストリに固定し、npm ci --ignore-scriptsで依存関係混乱攻撃を防ぎます。",
      "Pin internal scoped packages to a private registry in .npmrc and install deterministically with --ignore-scripts."
    ],
    "supply-chain-attack": [
      "yaml",
      "# GitHub Actions: pin third-party actions by immutable commit SHA & restrict permissions\npermissions:\n  contents: read\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2\n      - run: npm ci --ignore-scripts\n      - run: npm audit --audit-level=high",
      "サードパーティActionを不変のコミットSHAで固定し、最小権限とlockfile検証でサプライチェーン攻撃を低減します。",
      "Pin GitHub Actions to immutable commit SHAs, scope token permissions, and audit dependencies in CI."
    ],
    "hsts": [
      "conf",
      "# NGINX HSTS header enforcing HTTPS for 2 years across subdomains\nadd_header Strict-Transport-Security \"max-age=63072000; includeSubDomains; preload\" always;\n\n# Verify HSTS header on a live HTTPS endpoint:\n# curl -sI https://example.com | grep -i strict-transport-security",
      "Strict-Transport-SecurityヘッダでブラウザにHTTPS通信を強制し、curlで配信状態を確認する設定例です。",
      "Configure HSTS in NGINX with a 2-year max-age and verify header delivery with curl."
    ],
    "dns-rebinding": [
      "javascript",
      "// Express middleware enforcing a strict Host header allowlist (DNS rebinding defense)\nconst ALLOWED_HOSTS = new Set([\"localhost:3000\", \"api.example.com\"]);\n\napp.use((req, res, next) => {\n  const host = (req.headers.host || \"\").toLowerCase();\n  if (!ALLOWED_HOSTS.has(host)) {\n    return res.status(403).send(\"Forbidden Host header\");\n  }\n  next();\n});",
      "HTTPのHostヘッダを許可リストと照合して想定外のドメイン経由アクセスを遮断し、DNSリバインディングを防ぎます。",
      "Mitigate DNS rebinding by validating the incoming HTTP Host header against an explicit allowlist."
    ],
    "subdomain-takeover": [
      "bash",
      "# Audit owned subdomains for dangling CNAME records pointing to unclaimed hosts\nfor sub in app.example.com blog.example.com docs.example.com; do\n  cname=$(dig +short CNAME \"$sub\")\n  if [ -n \"$cname\" ]; then\n    code=$(curl -s -o /dev/null -w \"%{http_code}\" --max-time 5 \"https://$sub\" || echo \"ERR\")\n    echo \"$sub -> CNAME $cname (HTTP $code)\"\n  fi\ndone",
      "自社サブドメインのCNAME参照先とHTTP応答を一括確認し、放置されたダングリングDNSレコードを洗い出します。",
      "Audit owned subdomains for dangling CNAME records that could lead to subdomain takeover."
    ],
    "typosquatting": [
      "python",
      "from difflib import SequenceMatcher\n\nAPPROVED_PACKAGES = {\"requests\", \"cryptography\", \"pydantic\", \"flask\"}\n\ndef check_package_name(candidate: str) -> str:\n    if candidate in APPROVED_PACKAGES:\n        return \"approved\"\n    for pkg in APPROVED_PACKAGES:\n        if SequenceMatcher(None, candidate, pkg).ratio() >= 0.8:\n            return f\"WARNING: '{candidate}' closely resembles approved package '{pkg}'\"\n    return \"unverified (manual review required)\"\n\nprint(check_package_name(\"reqeusts\"))",
      "導入予定パッケージ名と承認済みリストの類似度を比較し、タイポスクワッティングの疑いがある名称を事前警告します。",
      "Flag suspicious package names closely resembling approved dependencies to catch typosquatting early."
    ],
    "owasp-top-10": [
      "conf",
      "# Consolidated NGINX baseline security headers addressing web hardening controls\nadd_header Strict-Transport-Security \"max-age=63072000; includeSubDomains\" always;\nadd_header Content-Security-Policy \"default-src 'self'; frame-ancestors 'none'; object-src 'none'\" always;\nadd_header X-Content-Type-Options \"nosniff\" always;\nadd_header Referrer-Policy \"strict-origin-when-cross-origin\" always;\nadd_header Permissions-Policy \"geolocation=(), microphone=(), camera=()\" always;\nserver_tokens off;",
      "HSTS・CSP・nosniff・Referrer-Policy・バージョン隠蔽を一括適用するNGINXのWeb防御ベースライン設定です。",
      "Baseline NGINX security headers enforcing HSTS, CSP, MIME sniffing protection, and server token hiding."
    ],
    "owasp-asvs": [
      "python",
      "import requests\n\nBASE = \"http://127.0.0.1:8080\"\n\ndef test_asvs_security_controls():\n    # Verify protected API rejects unauthenticated access (fail-closed)\n    r_priv = requests.get(f\"{BASE}/api/v1/profile\", timeout=5)\n    assert r_priv.status_code in (401, 403)\n\n    # Verify baseline response hardening headers are present\n    r_pub = requests.get(f\"{BASE}/health\", timeout=5)\n    assert r_pub.headers.get(\"X-Content-Type-Options\") == \"nosniff\"\n    assert \"frame-ancestors\" in r_pub.headers.get(\"Content-Security-Policy\", \"\")",
      "OWASP ASVSの認証保護・セキュリティヘッダ要件をCIで継続検証するpytest自動化テスト例です。",
      "Automated pytest checks verifying OWASP ASVS controls such as fail-closed auth and security headers."
    ],
    "email-spf": [
      "dns",
      "; DNS TXT record authorizing only approved mail senders and rejecting others (-all)\nexample.com.  300  IN  TXT  \"v=spf1 include:_spf.google.com ip4:203.0.113.10 -all\"\n\n; Verify published SPF record from CLI:\n; dig +short TXT example.com | grep \"v=spf1\"",
      "許可された送信元メールサーバのみを指定し末尾を-all（厳格拒否）としたSPF TXTレコードとdig確認手順です。",
      "SPF DNS TXT record authorizing specific mail senders with hard fail (-all) and dig verification."
    ],
    "email-dkim": [
      "bash",
      "# Generate a 2048-bit RSA DKIM signing key pair with OpenDKIM\nopendkim-genkey -b 2048 -d example.com -s sel2026 -D /etc/opendkim/keys/\n\n# Inspect the DNS TXT record to publish at sel2026._domainkey.example.com\ncat /etc/opendkim/keys/sel2026.txt\n\n# Verify published DKIM public key in DNS\ndig +short TXT sel2026._domainkey.example.com",
      "OpenDKIMで2048ビットDKIM鍵ペアを生成し、DNS公開用レコード確認とdigによる公開検証を行う手順です。",
      "Generate a 2048-bit DKIM key pair with OpenDKIM and verify the published DNS TXT record."
    ],
    "email-dmarc": [
      "dns",
      "; DNS TXT record enforcing DMARC reject policy with aggregate (rua) reporting\n_dmarc.example.com.  300  IN  TXT  \"v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s; pct=100; rua=mailto:dmarc-agg@example.com\"\n\n; Verify DMARC record from CLI:\n; dig +short TXT _dmarc.example.com",
      "SPF/DKIMの厳格アライメント（adkim=s, aspf=s）とp=reject、集計レポート送信先を定義するDMARCレコード例です。",
      "Strict DMARC DNS TXT record with reject policy, strict DKIM/SPF alignment, and aggregate reporting."
    ],
    "email-bimi": [
      "dns",
      "; DNS TXT record publishing BIMI brand logo (SVG Tiny PS) and VMC certificate\ndefault._bimi.example.com.  300  IN  TXT  \"v=BIMI1; l=https://example.com/brand/logo.svg; a=https://example.com/brand/vmc.pem\"\n\n; Verify BIMI record (requires DMARC p=quarantine or p=reject):\n; dig +short TXT default._bimi.example.com",
      "DMARC強制ドメイン向けにブランドロゴSVGとVMC証明書URLを公開するBIMI DNSレコードと確認コマンドです。",
      "BIMI DNS TXT record linking a verified SVG Tiny PS brand logo and VMC certificate."
    ],
    "mta-sts": [
      "conf",
      "# 1. DNS TXT records:\n# _mta-sts.example.com.   IN TXT \"v=STSv1; id=2026011501\"\n# _smtp._tls.example.com. IN TXT \"v=TLSRPTv1; rua=mailto:tls-rpt@example.com\"\n\n# 2. Policy served over HTTPS at https://mta-sts.example.com/.well-known/mta-sts.txt\nversion: STSv1\nmode: enforce\nmx: mail1.example.com\nmx: mail2.example.com\nmax_age: 604800",
      "SMTP通信のTLS強制とダウングレード防止を行うMTA-STSポリシーファイルおよびTLS-RPT DNS設定例です。",
      "MTA-STS enforce policy and corresponding DNS TXT / TLS-RPT records to prevent SMTP downgrade attacks."
    ],
    "dns-cache-poisoning": [
      "bash",
      "# Verify DNSSEC cryptographic validation (look for the 'ad' Authenticated Data flag)\ndig +dnssec +multi example.com A\n\n# Check Unbound DNSSEC trust anchor validation locally\nunbound-host -C /etc/unbound/unbound.conf -v example.com",
      "dig +dnssecで応答のadフラグ（DNSSEC検証済み）を確認し、DNSキャッシュポイズニング耐性を検証します。",
      "Verify DNSSEC Authenticated Data (ad) validation with dig and unbound-host against cache poisoning."
    ],
    "ssh-hardening": [
      "conf",
      "# /etc/ssh/sshd_config.d/99-hardening.conf\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\nAllowUsers deploy ops\nMaxAuthTries 3\nLoginGraceTime 20\nX11Forwarding no\nAllowAgentForwarding no\nClientAliveInterval 300\nClientAliveCountMax 2\n# Validate syntax before reload: sudo sshd -t && sudo sshd -T | grep -E \"permitroot|passwordauth\"",
      "rootログイン・パスワード認証・X11転送を無効化し、接続ユーザーと試行回数を制限するSSHハードニング設定です。",
      "Hardened sshd_config disabling root and password logins, restricting users, and verifying with sshd -t."
    ],
    "bastion-hardening": [
      "conf",
      "# Bastion /etc/ssh/sshd_config.d/50-bastion.conf (Jump-only, no shell on bastion)\nMatch Group bastion-users\n    AllowTcpForwarding yes\n    PermitTTY no\n    X11Forwarding no\n    AllowAgentForwarding no\n    ForceCommand /usr/sbin/nologin\n\n# Client ~/.ssh/config using ProxyJump (never forward private keys to bastion):\n# Host prod-app\n#     HostName 10.20.1.15\n#     ProxyJump bastion.example.com",
      "踏み台サーバ上で対話シェルや鍵エージェント転送を禁止し、ProxyJump専用に限定するハードニング構成です。",
      "Bastion host sshd_config allowing jump forwarding only while blocking shell login and agent forwarding."
    ],
    "firewall": [
      "conf",
      "#!/usr/sbin/nft -f\n# Stateful default-drop Linux nftables ingress firewall\nflush ruleset\ntable inet filter {\n    chain input {\n        type filter hook input priority 0; policy drop;\n        iif lo accept\n        ct state established,related accept\n        ct state invalid drop\n        tcp dport { 22, 443 } ct state new accept\n        log prefix \"nft-drop-in: \" limit rate 5/minute drop\n    }\n    chain forward { type filter hook forward priority 0; policy drop; }\n    chain output  { type filter hook output priority 0; policy accept; }\n}",
      "デフォルト拒否（policy drop）とステートフル追跡、必要ポート（22/443）のみ許可するLinux nftables設定です。",
      "Stateful default-drop Linux nftables ingress firewall allowing only established sessions and SSH/HTTPS."
    ],
    "egress-filtering": [
      "conf",
      "#!/usr/sbin/nft -f\n# Default-drop outbound (egress) filter permitting only DNS, NTP, and approved HTTPS\ntable inet egress_guard {\n    set allowed_https { type ipv4_addr; elements = { 198.51.100.10, 203.0.113.20 } }\n    chain output {\n        type filter hook output priority 0; policy drop;\n        oif lo accept\n        ct state established,related accept\n        udp dport { 53, 123 } accept\n        tcp dport 443 ip daddr @allowed_https accept\n        log prefix \"nft-drop-out: \" limit rate 5/minute drop\n    }\n}",
      "サーバからの外向き通信をデフォルト拒否し、DNS・NTP・許可済みHTTPS宛先のみ通すエグレスフィルタ設定です。",
      "Default-drop nftables egress filtering restricting outbound traffic to DNS, NTP, and allowlisted HTTPS peers."
    ],
    "waf": [
      "conf",
      "# ModSecurity / Coraza custom WAF rule enforcing URI length and blocking encoded traversal\nSecRuleEngine On\nSecRule REQUEST_URI \"@gt 2048\" \\\n  \"id:100101,phase:1,deny,status:414,log,msg:'Excessive URI length blocked'\"\n\nSecRule ARGS|REQUEST_URI \"@rx (?i)(?:\\.\\./|%2e%2e%2f)\" \\\n  \"id:100102,phase:2,deny,status:403,log,msg:'Path traversal sequence blocked'\"",
      "異常な長大URIやディレクトリトラバーサル文字列を検知・遮断するModSecurity/CorazaのカスタムWAFルールです。",
      "ModSecurity/Coraza WAF rules blocking overly long URIs and path traversal patterns."
    ],
    "fail2ban": [
      "conf",
      "# /etc/fail2ban/jail.d/sshd.local\n[sshd]\nenabled  = true\nbackend  = systemd\nmaxretry = 5\nfindtime = 10m\nbantime  = 1h\nbanaction = nftables-multiport\n\n# Inspect active bans and jail statistics:\n# sudo fail2ban-client status sshd",
      "10分間に5回認証失敗した送信元IPをnftablesで1時間自動遮断するFail2ban設定と状態確認コマンドです。",
      "Fail2ban sshd jail configuration using systemd journal and nftables to auto-ban repeated auth failures."
    ],
    "linux-auditd": [
      "bash",
      "# Watch critical identity and privilege configuration files for writes/attribute changes\nsudo auditctl -w /etc/passwd -p wa -k identity_changes\nsudo auditctl -w /etc/shadow -p wa -k identity_changes\nsudo auditctl -w /etc/sudoers -p wa -k sudoers_changes\n\n# List active audit rules and query recent matching events\nsudo auditctl -l\nsudo ausearch -k identity_changes -ts today --interpret",
      "auditctlで重要アカウント・sudoersファイルの改変監視ルールを登録し、ausearchで監査ログを照会します。",
      "Configure Linux auditd watches on identity/sudoers files and query audit events with ausearch."
    ],
    "selinux-policy-context": [
      "bash",
      "# Verify SELinux is in Enforcing mode and inspect file contexts\ngetenforce\nls -Z /srv/webapp\n\n# Persistently label custom web root for httpd read-only access and apply\nsudo semanage fcontext -a -t httpd_sys_content_t \"/srv/webapp(/.*)?\"\nsudo restorecon -Rv /srv/webapp\n\n# Diagnose recent AVC denials without disabling SELinux\nsudo ausearch -m avc -ts recent | audit2why",
      "SELinuxをEnforcing維持したままカスタムWebディレクトリへ適切なファイルコンテキストを付与・診断する手順です。",
      "Manage SELinux file contexts with semanage/restorecon and diagnose AVC denials with audit2why."
    ],
    "apparmor-profile": [
      "conf",
      "# /etc/apparmor.d/usr.local.bin.report-worker\n#include <tunables/global>\n\nprofile report-worker /usr/local/bin/report-worker {\n  #include <abstractions/base>\n  /usr/local/bin/report-worker mr,\n  /etc/report-worker/config.json r,\n  /var/spool/reports/** rw,\n  deny /etc/shadow r,\n  deny network raw,\n}\n# Load and enforce profile:\n# sudo apparmor_parser -r /etc/apparmor.d/usr.local.bin.report-worker && sudo aa-status",
      "ワーカーバイナリのファイル読み書き先を最小限に制限し、機密ファイル参照とrawソケットを拒否するAppArmorプロファイルです。",
      "AppArmor profile confining a service binary to explicit paths while denying sensitive files and raw sockets."
    ],
    "k8s-network-policy": [
      "yaml",
      "# 1. Default-deny all ingress/egress in namespace, then allow app -> postgres:5432 only\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-api-to-postgres\n  namespace: prod\nspec:\n  podSelector:\n    matchLabels:\n      app: postgres\n  policyTypes: [\"Ingress\"]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels:\n              app: orders-api\n      ports:\n        - protocol: TCP\n          port: 5432",
      "orders-apiラベルを持つPodからのTCP 5432接続のみをpostgres Podへ許可するKubernetes NetworkPolicyです。",
      "Kubernetes NetworkPolicy restricting PostgreSQL ingress exclusively to pods labeled app=orders-api."
    ],
    "pod-security-standards": [
      "yaml",
      "# Kubernetes Pod spec compliant with the Restricted Pod Security Standard\napiVersion: v1\nkind: Pod\nmetadata:\n  name: hardened-api\nspec:\n  automountServiceAccountToken: false\n  securityContext:\n    runAsNonRoot: true\n    runAsUser: 10001\n    seccompProfile:\n      type: RuntimeDefault\n  containers:\n    - name: api\n      image: ghcr.io/example/api:1.4.2\n      securityContext:\n        allowPrivilegeEscalation: false\n        readOnlyRootFilesystem: true\n        capabilities:\n          drop: [\"ALL\"]",
      "非root・特権昇格禁止・全Linuxケーパビリティ削除・RuntimeDefault seccompを満たすRestricted PSS準拠Pod定義です。",
      "Kubernetes Pod spec adhering to the Restricted Pod Security Standard with dropped capabilities and seccomp."
    ],
    "pod-security-admission": [
      "yaml",
      "# Enforce Restricted Pod Security Standard at the Kubernetes Namespace level\napiVersion: v1\nkind: Namespace\nmetadata:\n  name: payments\n  labels:\n    pod-security.kubernetes.io/enforce: restricted\n    pod-security.kubernetes.io/enforce-version: latest\n    pod-security.kubernetes.io/audit: restricted\n    pod-security.kubernetes.io/warn: restricted",
      "NamespaceラベルによりRestrictedレベルのPod Security Admissionを強制・監査・警告するマニフェストです。",
      "Namespace labels enabling Kubernetes Pod Security Admission in restricted enforce, audit, and warn modes."
    ],
    "k8s-rbac": [
      "yaml",
      "# Namespace-scoped read-only Role and RoleBinding (verify with kubectl auth can-i)\napiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: pod-reader\n  namespace: prod\nrules:\n  - apiGroups: [\"\"]\n    resources: [\"pods\", \"pods/log\"]\n    verbs: [\"get\", \"list\", \"watch\"]\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: RoleBinding\nmetadata:\n  name: read-pods-ops\n  namespace: prod\nsubjects:\n  - kind: ServiceAccount\n    name: log-viewer\n    namespace: prod\nroleRef:\n  kind: Role\n  name: pod-reader\n  apiGroup: rbac.authorization.k8s.io\n# Verify: kubectl auth can-i get pods --as=system:serviceaccount:prod:log-viewer -n prod",
      "特定NamespaceのPodとログの閲覧のみを許可するKubernetes RBAC設定と、kubectl auth can-iによる権限検証手順です。",
      "Namespace-scoped Kubernetes RBAC Role and RoleBinding granting read-only pod access plus verification."
    ],
    "k8s-admission-controller": [
      "yaml",
      "# Kubernetes native ValidatingAdmissionPolicy (CEL) rejecting mutable ':latest' tags\napiVersion: admissionregistration.k8s.io/v1\nkind: ValidatingAdmissionPolicy\nmetadata:\n  name: disallow-latest-tag\nspec:\n  failurePolicy: Fail\n  matchConstraints:\n    resourceRules:\n      - apiGroups: [\"\"]\n        apiVersions: [\"v1\"]\n        operations: [\"CREATE\", \"UPDATE\"]\n        resources: [\"pods\"]\n  validations:\n    - expression: \"object.spec.containers.all(c, !c.image.endsWith(':latest') && c.image.contains(':'))\"\n      message: \"Container images must use an explicit immutable version tag or digest.\"",
      "Kubernetes標準のValidatingAdmissionPolicy（CEL）で:latestタグのコンテナ作成をアドミッション時に自動拒否します。",
      "Native Kubernetes ValidatingAdmissionPolicy using CEL to reject pods referencing mutable :latest image tags."
    ],
    "opa-gatekeeper": [
      "rego",
      "package kubernetes.admission\n\n# Deny pods requesting privileged securityContext or hostNetwork\ndeny contains msg if {\n    input.review.kind.kind == \"Pod\"\n    c := input.review.object.spec.containers[_]\n    c.securityContext.privileged == true\n    msg := sprintf(\"Privileged container not allowed: %s\", [c.name])\n}\n\ndeny contains msg if {\n    input.review.kind.kind == \"Pod\"\n    input.review.object.spec.hostNetwork == true\n    msg := \"hostNetwork is not permitted for application pods\"\n}",
      "特権コンテナやhostNetwork利用をアドミッション段階で拒否するOPA/Gatekeeper用Regoポリシーです。",
      "OPA/Gatekeeper Rego policy denying privileged containers and hostNetwork usage in Kubernetes pods."
    ],
    "runtime-security-falco": [
      "yaml",
      "# Falco runtime rule alerting when an unexpected interactive shell starts in a container\n- rule: Terminal Shell in Container\n  desc: Alert when a shell process is spawned inside a running container\n  condition: >\n    spawned_process and container\n    and proc.name in (bash, sh, zsh, dash)\n    and not container.image.repository in (docker.io/library/busybox)\n  output: \"Unexpected shell in container (user=%user.name container=%container.name image=%container.image.repository proc=%proc.cmdline)\"\n  priority: WARNING\n  tags: [container, runtime]",
      "稼働中コンテナ内で予期しない対話シェルが起動した際にリアルタイム警告を発するFalcoランタイムルールです。",
      "Falco runtime security rule alerting on unexpected interactive shell execution inside containers."
    ],
    "sbom-inventory": [
      "bash",
      "# Generate a CycloneDX SBOM from a container image using Syft\nsyft ghcr.io/example/api:1.4.2 -o cyclonedx-json=sbom.cdx.json\n\n# Inspect total components and search for a specific dependency version\njq '.components | length' sbom.cdx.json\njq -r '.components[] | \"\\(.name)@\\(.version)\"' sbom.cdx.json | head -n 20",
      "SyftでコンテナイメージからCycloneDX形式のSBOMを生成し、jqで内包コンポーネント一覧を棚卸しします。",
      "Generate a CycloneDX SBOM for a container image with Syft and inspect package inventories via jq."
    ],
    "sigstore-cosign": [
      "bash",
      "# Keyless OIDC signing of an OCI image digest using Sigstore Cosign\nIMAGE_DIGEST=\"ghcr.io/example/api@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef\"\ncosign sign --yes \"$IMAGE_DIGEST\"\n\n# Verify signature bound to the expected GitHub Actions workflow identity\ncosign verify \"$IMAGE_DIGEST\" \\\n  --certificate-identity-regexp \"^https://github.com/example/api/.github/workflows/release.yml@refs/tags/\" \\\n  --certificate-oidc-issuer \"https://token.actions.githubusercontent.com\"",
      "Sigstore Cosignでダイジェスト固定イメージへキーレス署名し、OIDC発行元とビルド元ワークフローを検証します。",
      "Perform keyless OIDC container signing and identity-pinned verification with Sigstore Cosign."
    ],
    "container-image-signing": [
      "bash",
      "# Attach a signed CycloneDX SBOM attestation to an OCI image digest\nIMAGE=\"ghcr.io/example/api@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef\"\ncosign attest --yes --predicate sbom.cdx.json --type cyclonedx \"$IMAGE\"\n\n# Verify the signed attestation before deploying to production\ncosign verify-attestation --type cyclonedx \\\n  --certificate-oidc-issuer \"https://token.actions.githubusercontent.com\" \\\n  --certificate-identity-regexp \"^https://github.com/example/\" \"$IMAGE\"",
      "コンテナイメージのダイジェストに署名付きSBOMアテステーションを紐付け、デプロイ前に改ざん有無を検証します。",
      "Attach and verify signed CycloneDX SBOM attestations bound to an immutable container image digest."
    ],
    "container-vulnerability-scanning": [
      "bash",
      "# Scan container image in CI and fail build on unpatched HIGH/CRITICAL vulnerabilities\ntrivy image --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1 \\\n  --format table ghcr.io/example/api:1.4.2\n\n# Export SARIF report for GitHub Code Scanning integration\ntrivy image --format sarif --output trivy-results.sarif ghcr.io/example/api:1.4.2",
      "Trivyでコンテナイメージの修正済みHIGH/CRITICAL脆弱性を検査し、基準違反時にCIを失敗させる品質ゲートコマンドです。",
      "Scan container images with Trivy, fail CI on fixable HIGH/CRITICAL issues, and export SARIF reports."
    ],
    "slsa-framework": [
      "bash",
      "# Verify SLSA Build Level 3 provenance attestation for a downloaded release binary\nslsa-verifier verify-artifact ./myapp-linux-amd64 \\\n  --provenance-path ./myapp-linux-amd64.intoto.jsonl \\\n  --source-uri github.com/example/myapp \\\n  --source-tag v1.4.2",
      "slsa-verifierでリリース成果物のSLSAプロビナンス（ビルド由来証明）を検証し、正規リポジトリ・タグからのビルドを確認します。",
      "Verify a release artifact's SLSA provenance attestation against its expected source repository and tag."
    ],
    "security-sandbox": [
      "bash",
      "# Run an untrusted converter tool inside a locked-down, network-isolated container sandbox\ndocker run --rm \\\n  --read-only --network=none \\\n  --cap-drop=ALL --security-opt=no-new-privileges:true \\\n  --user 65534:65534 --pids-limit=64 --memory=256m --cpus=0.5 \\\n  -v \"$PWD/input:/in:ro\" -v \"$PWD/output:/out:rw\" \\\n  ghcr.io/example/pdf-converter:1.0 /in/doc.pdf /out/doc.txt",
      "ネットワーク遮断・読み取り専用ルートFS・全権限剥奪・PID/メモリ上限を適用したサンドボックス実行コマンドです。",
      "Execute untrusted file processing in a locked-down, networkless, read-only container sandbox."
    ],
    "proxy-filtering": [
      "conf",
      "# Squid outbound proxy enforcing a strict domain allowlist\nacl internal_net src 10.20.0.0/16\nacl allowed_domains dstdomain .github.com .pypi.org .debian.org\nacl SSL_ports port 443\nacl CONNECT method CONNECT\n\nhttp_access deny !SSL_ports CONNECT\nhttp_access allow internal_net allowed_domains\nhttp_access deny all",
      "内部ネットワークからの外向きWeb通信を許可ドメイン（dstdomain）とHTTPSポートのみに制限するSquidプロキシ設定です。",
      "Squid egress proxy ACL restricting outbound HTTPS traffic to an explicit domain allowlist."
    ],
    "defense-in-depth": [
      "bash",
      "# Multi-layer posture check verifying host firewall, SSH, TLS, and container isolation\necho \"=== 1. Network Firewall ===\" && sudo nft list tables\necho \"=== 2. SSH Policy ===\"      && sudo sshd -T | grep -E \"^(permitrootlogin|passwordauthentication)\"\necho \"=== 3. TLS 1.3 ===\"         && openssl s_client -connect localhost:443 -tls1_3 </dev/null 2>/dev/null | grep \"Protocol\"\necho \"=== 4. Container User ===\"  && docker inspect --format '{{.Config.User}} ReadOnly={{.HostConfig.ReadonlyRootfs}}' app",
      "ネットワーク・SSH・TLS・コンテナ実行権限の複数レイヤー防御設定を一括点検する多層防御検証スクリプトです。",
      "Layered verification script checking firewall, SSH, TLS 1.3, and container isolation controls together."
    ],
    "cis-benchmarks": [
      "bash",
      "# Run CIS Kubernetes Benchmark checks using kube-bench\nkube-bench run --targets node,policies --json > cis-k8s-report.json\n\n# Evaluate Linux host compliance against a CIS profile with OpenSCAP\nsudo oscap xccdf eval \\\n  --profile xccdf_org.ssgproject.content_profile_cis_level1_server \\\n  --report cis-host-report.html \\\n  /usr/share/xml/scap/ssg/content/ssg-ubuntu2404-ds.xml",
      "kube-benchおよびOpenSCAPを用いてKubernetesとLinuxホストのCISベンチマーク準拠状況を自動監査します。",
      "Audit Kubernetes and Linux host hardening compliance against CIS Benchmarks with kube-bench and OpenSCAP."
    ],
    "air-gapped-network": [
      "bash",
      "# On staging host: export image, compute SHA-256 manifest, and GPG-sign before offline transfer\ndocker save ghcr.io/example/api:1.4.2 | gzip > api-1.4.2.tar.gz\nsha256sum api-1.4.2.tar.gz > api-1.4.2.sha256\ngpg --armor --detach-sign api-1.4.2.sha256\n\n# Inside air-gapped enclave: verify signature and digest BEFORE loading image\ngpg --verify api-1.4.2.sha256.asc api-1.4.2.sha256\nsha256sum -c api-1.4.2.sha256\ndocker load < api-1.4.2.tar.gz",
      "エアギャップ環境へのオフライン搬入前にGPG署名とSHA-256ハッシュを検証してからコンテナイメージを取り込む手順です。",
      "Offline air-gapped artifact transfer workflow verifying GPG signatures and SHA-256 checksums before import."
    ],
    "sast": [
      "yaml",
      "# Semgrep custom SAST rule flagging shell=True in Python subprocess calls\n# Run with: semgrep --config rule-no-shell-true.yaml ./src\nrules:\n  - id: python-subprocess-shell-true\n    languages: [python]\n    severity: ERROR\n    message: \"Avoid subprocess with shell=True; pass an argument list with shell=False.\"\n    pattern: subprocess.$FUNC(..., shell=True, ...)",
      "Pythonコード中のsubprocess(..., shell=True)を自動検出するSemgrepカスタムSASTルールです。",
      "Custom Semgrep SAST rule detecting unsafe subprocess(..., shell=True) calls in Python source code."
    ],
    "dast": [
      "bash",
      "# Run an automated OWASP ZAP passive baseline DAST scan against a local staging server\ndocker run --rm --network=host -v \"$PWD:/zap/wrk:rw\" \\\n  ghcr.io/zaproxy/zaproxy:stable zap-baseline.py \\\n  -t http://127.0.0.1:8080 -r zap-baseline-report.html -I",
      "ローカルのステージング環境に対してOWASP ZAPのパッシブベースラインDASTスキャンを実行しHTMLレポートを出力します。",
      "Run an OWASP ZAP passive baseline DAST scan against a local staging app and generate an HTML report."
    ],
    "fuzzing": [
      "go",
      "// Go native defensive fuzzing harness testing a custom header parser for panics\n// Run with: go test -fuzz=FuzzParseHeader -fuzztime=30s\npackage parser\n\nimport \"testing\"\n\nfunc FuzzParseHeader(f *testing.F) {\n    f.Add(\"Content-Type: application/json\")\n    f.Add(\"X-Request-Id: req-001\")\n    f.Fuzz(func(t *testing.T, raw string) {\n        key, val, err := ParseHeader(raw)\n        if err == nil && (key == \"\" || len(val) > 4096) {\n            t.Fatalf(\"invariant violated for key=%q len=%d\", key, len(val))\n        }\n    })\n}",
      "Go標準のネイティブファジングでパーサ関数に多様な入力を与え、クラッシュや不変条件違反を自動検出するテスト例です。",
      "Defensive Go fuzzing harness verifying that a parser handles arbitrary inputs without panicking or breaking invariants."
    ],
    "secret-scanning": [
      "bash",
      "# Scan Git repository history for accidentally committed secrets (redacting values in output)\ngitleaks detect --source . --redact --verbose\n\n# Scan only staged changes in a pre-commit hook before code leaves the workstation\ngitleaks protect --staged --redact",
      "GitleaksでGit履歴およびコミット前のステージ変更からAPIキーや秘密鍵の混入を自動検知します。",
      "Scan Git history and staged changes for leaked credentials using Gitleaks with redacted output."
    ],
    "vulnerability-scanning": [
      "bash",
      "# Audit project lockfiles against the OSV open-source vulnerability database\nosv-scanner --lockfile=package-lock.json --lockfile=requirements.txt\n\n# Scan local filesystem dependencies and IaC misconfigurations with Trivy\ntrivy fs --scanners vuln,misconfig --severity HIGH,CRITICAL .",
      "OSV-ScannerおよびTrivyでlockfile依存パッケージの既知脆弱性と設定不備をローカル・CI上でスキャンします。",
      "Scan dependency lockfiles and project files for known vulnerabilities with osv-scanner and Trivy."
    ],
    "siem": [
      "yaml",
      "# Concise Sigma detection rule for anomalous burst of failed logins followed by success\ntitle: Repeated Authentication Failures Followed by Login\nstatus: test\nlogsource:\n  product: linux\n  service: auth\ndetection:\n  failed:\n    message|contains: \"Failed password\"\n  success:\n    message|contains: \"Accepted \"\n  timeframe: 5m\n  condition: failed | count() by src_ip >= 10 and success\nlevel: high",
      "5分以内に同一送信元からの認証失敗が多発した直後のログイン成功を相関検知するSigma（SIEM）ルール例です。",
      "High-level Sigma SIEM correlation rule alerting on repeated authentication failures followed by login."
    ],
    "ids": [
      "conf",
      "# Suricata IDS alert rule detecting cleartext HTTP Basic Auth on internal segments\nalert http $HOME_NET any -> any any (msg:\"Cleartext HTTP Basic Auth Detected\"; \\\n  flow:to_server,established; http.header; content:\"Authorization: Basic \"; nocase; \\\n  classtype:policy-violation; sid:9000010; rev:1;)\n\n# Validate rule syntax before reloading Suricata:\n# sudo suricata -T -c /etc/suricata/suricata.yaml",
      "平文HTTP通信上のBasic認証ヘッダ送信を検知してアラートを上げるSuricata IDSルールと構文テストコマンドです。",
      "Suricata IDS rule alerting on cleartext HTTP Basic Authentication headers plus config validation."
    ],
    "ips": [
      "conf",
      "# Suricata inline IPS drop rule blocking unauthorized plaintext Telnet traffic\ndrop tcp $HOME_NET any -> any 23 (msg:\"Blocked Legacy Cleartext Telnet\"; \\\n  flow:to_server; classtype:policy-violation; sid:9000020; rev:1;)\n\n# Test inline rule file offline against a lab pcap before enabling live drop:\n# suricata -T -S /etc/suricata/rules/local.rules",
      "暗号化されていない旧式Telnet通信（TCP 23）をインラインで即時遮断（drop）するSuricata IPSルール例です。",
      "Suricata inline IPS drop rule blocking legacy cleartext Telnet traffic with offline validation."
    ],
    "malware-analysis-static-dynamic": [
      "bash",
      "# Read-only static triage of a suspicious binary inside an isolated analysis VM\nSAMPLE=\"./quarantined_sample.bin\"\nfile \"$SAMPLE\"\nsha256sum \"$SAMPLE\"\nreadelf -h -S \"$SAMPLE\" 2>/dev/null | head -n 30\nstrings -n 8 \"$SAMPLE\" | grep -E \"https?://|[0-9]+\\.[0-9]+\\.[0-9]+\\.[0-9]+\" | head -n 20",
      "隔離環境でバイナリを実行せずに種別・ハッシュ・ELFヘッダ・埋め込みURL文字列を安全に抽出する静的トリアージ手順です。",
      "Read-only static triage commands inspecting file type, SHA-256 hash, ELF headers, and strings safely."
    ],
    "indicators-of-compromise": [
      "yara",
      "// YARA detection rule matching the standard benign EICAR anti-malware test string\nrule EICAR_Test_Indicator {\n    meta:\n        description = \"Detects standard benign EICAR test file for pipeline verification\"\n        severity = \"info\"\n    strings:\n        $eicar = \"X5O!P%@AP[4\\\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*\"\n    condition:\n        $eicar at 0\n}\n// Run scan: yara -r eicar_test.yar /path/to/test-dir",
      "検知パイプラインの動作確認に使う標準EICARテストファイルを検出するYARAルールとスキャンコマンドです。",
      "YARA rule matching the benign EICAR test string to verify IoC scanning pipelines."
    ],
    "threat-intelligence-stix-taxii": [
      "json",
      "{\n  \"type\": \"bundle\",\n  \"id\": \"bundle--5d0092c5-5f74-4287-9642-33f4c354e56d\",\n  \"objects\": [\n    {\n      \"type\": \"indicator\",\n      \"spec_version\": \"2.1\",\n      \"id\": \"indicator--8e2e2d2b-17d4-4cbf-938f-98ee46b3cd3f\",\n      \"name\": \"Blocked Malicious Domain Indicator\",\n      \"pattern_type\": \"stix\",\n      \"pattern\": \"[domain-name:value = 'malicious.invalid']\",\n      \"valid_from\": \"2026-01-01T00:00:00Z\"\n    }\n  ]\n}",
      "脅威インテリジェンスをツール間で標準共有するためのSTIX 2.1 Indicatorバンドル（JSON）定義例です。",
      "Standard STIX 2.1 Indicator JSON bundle for sharing structured threat intelligence across security tools."
    ],
    "ueba-analytics": [
      "python",
      "import statistics\n\n# Detect anomalous daily login counts per user via z-score against 14-day baseline\nbaseline_daily_logins = [4, 5, 6, 5, 4, 7, 5, 6, 5, 4, 5, 6, 5, 4]\ntoday_logins = 24\n\nmean = statistics.mean(baseline_daily_logins)\nstdev = statistics.stdev(baseline_daily_logins)\nz_score = (today_logins - mean) / max(stdev, 0.1)\n\nif z_score >= 3.0:\n    print(f\"UEBA ALERT: anomalous login volume (today={today_logins}, z={z_score:.2f})\")",
      "ユーザーごとの過去ログイン回数ベースラインからZスコアを算出し、通常行動からの急激な逸脱を検知するUEBA例です。",
      "Basic UEBA anomaly detection computing a z-score against a user's historical login baseline."
    ],
    "ndr-network": [
      "bash",
      "# Summarize top DNS query domains and rare outbound TLS SNIs from a packet capture\ntshark -r capture.pcap -Y \"dns.flags.response == 0\" -T fields -e dns.qry.name \\\n  | sort | uniq -c | sort -rn | head -n 15\n\ntshark -r capture.pcap -Y \"tls.handshake.extensions_server_name\" \\\n  -T fields -e ip.src -e tls.handshake.extensions_server_name | sort | uniq -c | sort -n | head -n 15",
      "pcapからDNS問い合わせ先の上位ドメインと希少な外向きTLS SNI接続を抽出し、異常通信を可視化するNDR分析コマンドです。",
      "Analyze packet captures with tshark to spot anomalous DNS query volumes and rare outbound TLS SNIs."
    ],
    "edr": [
      "sql",
      "-- osquery telemetry query joining listening sockets with process binaries and users\nSELECT\n  p.pid,\n  p.name,\n  p.path,\n  u.username,\n  lp.address,\n  lp.port\nFROM listening_ports lp\nJOIN processes p ON lp.pid = p.pid\nLEFT JOIN users u ON p.uid = u.uid\nWHERE lp.port != 0\nORDER BY lp.port;",
      "osqueryで待受ポート・実行バイナリパス・実行ユーザーを結合照会し、不審な常駐プロセスを監査するEDRクエリです。",
      "osquery SQL query correlating listening network ports with process executable paths and owners."
    ],
    "soar": [
      "python",
      "import requests\n\ndef triage_alert(alert: dict, ticket_api: str, api_token: str) -> dict:\n    # Automated enrichment & ticketing; destructive containment requires analyst approval\n    payload = {\n        \"title\": f\"[SOAR] {alert['rule_name']} on {alert['host']}\",\n        \"severity\": alert[\"severity\"],\n        \"recommended_action\": \"Review process tree and approve host isolation if confirmed\",\n        \"auto_isolate\": False,\n    }\n    resp = requests.post(\n        f\"{ticket_api}/incidents\", json=payload,\n        headers={\"Authorization\": f\"Bearer {api_token}\"}, timeout=10\n    )\n    resp.raise_for_status()\n    return resp.json()",
      "アラートを自動集約してインシデントチケットを起票しつつ、端末隔離は人間の承認ゲートを挟むSOARプレイブック例です。",
      "SOAR playbook snippet automating alert enrichment and ticketing with a human-approval gate before isolation."
    ],
    "digital-forensics": [
      "bash",
      "# Read-only volatile triage collection preserving UTC timestamps and integrity hashes\nOUT=\"/mnt/forensics/triage-$(hostname)-$(date -u +%Y%m%dT%H%M%SZ)\"\nmkdir -p \"$OUT\"\ndate -u > \"$OUT/utc_time.txt\"\nss -tulpna > \"$OUT/network_sockets.txt\"\nps auxwwf > \"$OUT/process_tree.txt\"\nlast -Faiwx > \"$OUT/login_history.txt\"\n(cd \"$OUT\" && sha256sum *.txt > MANIFEST.sha256)",
      "揮発性情報（ソケット・プロセスツリー・ログイン履歴）をUTC時刻付きで読み取り専用採取し、SHA-256マニフェストを作成する手順です。",
      "Collect volatile Linux forensic triage artifacts with UTC timestamps and a SHA-256 integrity manifest."
    ],
    "chain-of-custody": [
      "bash",
      "# Seal forensic evidence archive with dual cryptographic digests and GPG signature\nEVIDENCE=\"case-2026-042-triage.tar.gz\"\n{\n  echo \"Case-ID: 2026-042\"\n  echo \"Collected-UTC: $(date -u +%Y-%m-%dT%H:%M:%SZ)\"\n  echo \"Collector: responder@example.com\"\n  echo \"SHA256: $(sha256sum \"$EVIDENCE\" | awk '{print $1}')\"\n  echo \"SHA512: $(sha512sum \"$EVIDENCE\" | awk '{print $1}')\"\n} > \"${EVIDENCE}.custody.txt\"\n\ngpg --clearsign \"${EVIDENCE}.custody.txt\"",
      "保全アーカイブの採取日時・担当者・SHA-256/512ハッシュを記録してGPG署名し、証拠の保管連鎖を証明します。",
      "Record custody metadata and dual cryptographic hashes for forensic evidence and GPG-sign the log."
    ],
    "disk-imaging-forensics": [
      "bash",
      "# Acquire a bit-for-bit forensic disk image using a hardware write-blocker with live SHA-256 hashing\nsudo dc3dd if=/dev/sdb of=/mnt/evidence/disk01.raw hash=sha256 log=/mnt/evidence/disk01.log\n\n# Verify acquired image hash matches the source hash recorded in the log\nsha256sum /mnt/evidence/disk01.raw\ngrep -i \"sha256\" /mnt/evidence/disk01.log",
      "ライトブロッカ経由でdc3ddによるビット単位ディスク保全と同時SHA-256算出を行い、同一性を検証する手順です。",
      "Create a bit-for-bit forensic disk image with simultaneous SHA-256 verification using dc3dd."
    ],
    "memory-forensics": [
      "bash",
      "# Read-only analysis of an acquired memory dump using Volatility 3\nvol -f /mnt/evidence/host-mem.raw windows.pstree > pstree.txt\nvol -f /mnt/evidence/host-mem.raw windows.netscan > netscan.txt\nvol -f /mnt/evidence/host-mem.raw windows.cmdline > cmdline.txt",
      "取得済みメモリダンプに対してVolatility 3でプロセス階層・ネットワーク接続・起動引数を非破壊解析するコマンドです。",
      "Analyze a captured memory dump read-only with Volatility 3 to inspect process trees, sockets, and command lines."
    ],
    "canary-token": [
      "python",
      "from flask import Flask, request\nimport logging\n\napp = Flask(__name__)\nlogging.basicConfig(level=logging.WARNING)\n\n@app.get(\"/internal/backup-credentials-2026.csv\")\ndef canary_endpoint():\n    # High-signal alert: legitimate users never access this decoy URL\n    logging.warning(\n        \"CANARY TRIGGERED path=%s src_ip=%s ua=%s\",\n        request.path, request.remote_addr, request.headers.get(\"User-Agent\")\n    )\n    return (\"Not Found\", 404)",
      "正規ユーザーがアクセスしないおとりURLへのアクセスを即時警告ログ化するカナリアトークン実装例です。",
      "Decoy HTTP canary token endpoint that logs high-signal alerts while returning a standard 404 response."
    ],
    "honeypot": [
      "yaml",
      "# Isolated low-interaction SSH honeypot (Cowrie) on a dedicated segmented network\nservices:\n  cowrie:\n    image: cowrie/cowrie:latest\n    read_only: true\n    security_opt: [\"no-new-privileges:true\"]\n    cap_drop: [\"ALL\"]\n    ports: [\"2222:2222\"]\n    volumes: [\"./cowrie-logs:/cowrie/cowrie-git/var/log/cowrie\"]\n    networks: [\"honeypot_dmz\"]\nnetworks:\n  honeypot_dmz:\n    internal: true",
      "本番網から完全分離（internal: true）かつ読み取り専用で低対話型SSHハニーポットを稼働させるCompose定義です。",
      "Docker Compose deployment for an isolated, read-only Cowrie SSH honeypot with JSON telemetry logging."
    ],
    "dlp-prevention": [
      "python",
      "import re\n\nPATTERNS = {\n    \"EMAIL\": re.compile(r\"\\b[\\w.+-]+@[\\w-]+\\.[\\w.-]+\\b\"),\n    \"AWS_KEY\": re.compile(r\"\\bAKIA[0-9A-Z]{16}\\b\"),\n    \"CARD_LIKE\": re.compile(r\"\\b(?:\\d[ -]*?){13,16}\\b\"),\n}\n\ndef redact_sensitive(text: str) -> str:\n    for label, pattern in PATTERNS.items():\n        text = pattern.sub(f\"[REDACTED_{label}]\", text)\n    return text\n\nprint(redact_sensitive(\"Contact alice@example.com with key AKIAIOSFODNN7EXAMPLE\"))",
      "ログ出力や外部送信前にメールアドレス・クラウド鍵・カード番号様パターンを自動マスクするDLPフィルタ実装です。",
      "DLP redaction filter scrubbing emails, cloud access keys, and card-like numbers before logging or export."
    ],
    "differential-privacy": [
      "python",
      "import math, secrets\n\ndef laplace_noise(scale: float) -> float:\n    # Draw uniform u in (-0.5, 0.5) using CSPRNG and apply inverse Laplace CDF\n    u = (secrets.randbelow(10**9 - 1) + 1) / 10**9 - 0.5\n    return -scale * math.copysign(1.0, u) * math.log(1.0 - 2.0 * abs(u))\n\ndef dp_count(true_count: int, epsilon: float = 1.0) -> float:\n    # Sensitivity of a count query is 1; smaller epsilon = stronger privacy\n    return max(0.0, true_count + laplace_noise(scale=1.0 / epsilon))\n\nprint(\"Noisy aggregate count:\", round(dp_count(1250, epsilon=0.5), 1))",
      "件数集計にラプラス機構のノイズ（ε-差分プライバシー）を付加し、個人特定を防ぎつつ統計傾向を保持するPython例です。",
      "Add calibrated Laplace noise to aggregate counts to enforce epsilon-differential privacy."
    ],
    "k-anonymity": [
      "python",
      "from collections import Counter\n\nrecords = [\n    {\"zip\": \"100-00**\", \"age_band\": \"30-39\", \"diagnosis\": \"flu\"},\n    {\"zip\": \"100-00**\", \"age_band\": \"30-39\", \"diagnosis\": \"allergy\"},\n    {\"zip\": \"100-00**\", \"age_band\": \"30-39\", \"diagnosis\": \"cold\"},\n    {\"zip\": \"150-00**\", \"age_band\": \"40-49\", \"diagnosis\": \"flu\"},\n    {\"zip\": \"150-00**\", \"age_band\": \"40-49\", \"diagnosis\": \"cold\"},\n    {\"zip\": \"150-00**\", \"age_band\": \"40-49\", \"diagnosis\": \"flu\"},\n]\n\ndef verify_k_anonymity(rows: list[dict], quasi_ids: tuple[str, ...], k: int) -> bool:\n    groups = Counter(tuple(r[q] for q in quasi_ids) for r in rows)\n    return min(groups.values()) >= k\n\nassert verify_k_anonymity(records, (\"zip\", \"age_band\"), k=3)",
      "郵便番号と年齢帯を一般化したデータセットで、全ての準識別子グループがk件以上であることを検証するk-匿名性チェックです。",
      "Verify that generalized quasi-identifier equivalence classes satisfy k-anonymity (size >= k)."
    ],
    "pseudonymization": [
      "python",
      "import hashlib, hmac, os\n\n# Store pseudonymization key separately from the analytics dataset\nPSEUDO_KEY = os.environ.get(\"PSEUDO_HMAC_KEY\", \"separate-kms-managed-key\").encode()\n\ndef pseudonymize_user_id(real_email: str) -> str:\n    digest = hmac.new(PSEUDO_KEY, real_email.lower().strip().encode(), hashlib.sha256).hexdigest()\n    return f\"usr_{digest[:20]}\"\n\nprint(pseudonymize_user_id(\"alice@example.com\"))",
      "分析基盤と分離管理する秘密鍵でHMAC-SHA256仮名IDを生成し、直接識別子を外しつつ集計の一貫性を保つ仮名化例です。",
      "Deterministic keyed HMAC-SHA256 pseudonymization separating secret key custody from analytics data."
    ],
    "cspm-cloud": [
      "bash",
      "# Audit AWS account security posture against CIS benchmark using Prowler (CSPM)\nprowler aws --compliance cis_3.0_aws --severity high critical --output-formats json-ocsf\n\n# Quick native AWS CLI check verifying S3 account-level Public Access Block\naws s3control get-public-access-block --account-id \"$(aws sts get-caller-identity --query Account --output text)\"",
      "ProwlerおよびAWS CLIでクラウドアカウントの設定不備（CIS準拠やS3パブリックアクセス遮断）を自動監査するCSPM手順です。",
      "Run CSPM posture audits against AWS using Prowler CIS checks and native S3 public access block verification."
    ],
    "cwpp-cloud": [
      "bash",
      "# Audit running Kubernetes workloads for image vulnerabilities & misconfigurations\ntrivy k8s --report summary --severity HIGH,CRITICAL --namespace production\n\n# Check container runtime security daemon status on worker nodes\nkubectl -n falco get pods -l app.kubernetes.io/name=falco",
      "稼働中Kubernetesワークロードの脆弱性・設定不備スキャンとFalcoランタイム保護の状態を点検するCWPP運用例です。",
      "Inspect running Kubernetes workload posture with Trivy k8s and verify Falco runtime protection pods."
    ],
    "attack-surface-management": [
      "bash",
      "# Passive external attack surface check on owned domains (DNS, cert expiry, headers)\nfor host in www.example.com api.example.com; do\n  echo \"=== $host ===\"\n  dig +short A \"$host\"\n  openssl s_client -connect \"$host:443\" -servername \"$host\" </dev/null 2>/dev/null \\\n    | openssl x509 -noout -dates\n  curl -sI \"https://$host\" | grep -iE \"^(strict-transport-security|content-security-policy|server):\"\ndone",
      "自社管理ドメインのDNSレコード・証明書有効期限・セキュリティヘッダを定期点検する外部攻撃対象面管理（ASM）スクリプトです。",
      "Passive attack surface audit checking DNS A records, TLS certificate expiry, and security headers on owned hosts."
    ],
    "patch-management": [
      "conf",
      "# /etc/apt/apt.conf.d/50unattended-upgrades (auto-apply security updates on Ubuntu)\nUnattended-Upgrade::Allowed-Origins {\n    \"${distro_id}:${distro_codename}-security\";\n};\nUnattended-Upgrade::Remove-Unused-Dependencies \"true\";\nUnattended-Upgrade::Automatic-Reboot \"false\";\n\n# Verify pending security patches and services requiring restart:\n# apt-get -s upgrade | grep -i security && sudo needrestart -b",
      "Ubuntuのセキュリティ更新を自動適用しつつ、保留パッチと再起動対象サービスを確認するパッチ管理設定です。",
      "Configure automatic Ubuntu security updates via unattended-upgrades and audit pending restarts with needrestart."
    ],
    "cve": [
      "bash",
      "# Query OSV API for known CVEs affecting a specific package version during patch triage\ncurl -fsS -X POST https://api.osv.dev/v1/query \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"package\":{\"name\":\"urllib3\",\"ecosystem\":\"PyPI\"},\"version\":\"1.26.15\"}' \\\n  | jq -r '.vulns[]? | \"\\(.id) | \\(.aliases // [] | join(\",\")) | \\(.summary)\"'",
      "OSV APIへパッケージ名とバージョンを照会し、影響するCVE一覧と概要を取得してパッチ優先度を判断するコマンドです。",
      "Query the OSV vulnerability API for known CVEs affecting a specific package version for patch triage."
    ],
    "brute-force-attack": [
      "python",
      "import time\nfrom collections import deque\n\nATTEMPTS: dict[str, deque[float]] = {}\nMAX_ATTEMPTS, WINDOW_SEC = 5, 300\n\ndef allow_login_attempt(key: str) -> bool:\n    now = time.monotonic()\n    q = ATTEMPTS.setdefault(key, deque())\n    while q and now - q[0] > WINDOW_SEC:\n        q.popleft()\n    if len(q) >= MAX_ATTEMPTS:\n        return False  # Rate-limited (return HTTP 429)\n    q.append(now)\n    return True",
      "アカウント/IPキー単位で5分間5回上限のスライディングウィンドウ制限をかけ、ブルートフォース試行を遮断する防御例です。",
      "Sliding-window login rate limiter blocking brute-force attempts after 5 tries within 5 minutes."
    ],
    "credential-stuffing": [
      "python",
      "import hashlib, requests\n\ndef is_password_breached(password: str) -> bool:\n    # k-anonymity check: send only the first 5 SHA-1 hex chars to HIBP range API\n    sha1 = hashlib.sha1(password.encode(\"utf-8\")).hexdigest().upper()\n    prefix, suffix = sha1[:5], sha1[5:]\n    resp = requests.get(f\"https://api.pwnedpasswords.com/range/{prefix}\", timeout=5)\n    resp.raise_for_status()\n    return any(line.split(\":\")[0] == suffix for line in resp.text.splitlines())",
      "パスワードのSHA-1先頭5文字のみを送信するk-匿名性方式で漏洩パスワード登録を拒否し、クレデンシャルスタッフィングを防ぎます。",
      "Block breached passwords at signup/reset using k-anonymity SHA-1 prefix queries against the HIBP range API."
    ],
    "syn-flood": [
      "conf",
      "# /etc/sysctl.d/99-syn-defense.conf (Linux kernel SYN flood hardening)\nnet.ipv4.tcp_syncookies = 1\nnet.ipv4.tcp_max_syn_backlog = 4096\nnet.ipv4.tcp_synack_retries = 2\nnet.core.somaxconn = 4096\n\n# Apply and verify live kernel parameters:\n# sudo sysctl --system && sysctl net.ipv4.tcp_syncookies net.ipv4.tcp_max_syn_backlog",
      "LinuxカーネルでSYN Cookies有効化・SYNバックログ拡張・SYN-ACK再送短縮を行い、SYNフラッド耐性を高めるsysctl設定です。",
      "Harden the Linux TCP stack against SYN floods by enabling tcp_syncookies and tuning backlog/retries."
    ],
    "slowloris": [
      "conf",
      "# NGINX timeouts and connection caps mitigating Slowloris slow-header/body attacks\nhttp {\n    limit_conn_zone $binary_remote_addr zone=perip:10m;\n\n    server {\n        listen 443 ssl;\n        client_header_timeout 10s;\n        client_body_timeout   10s;\n        send_timeout          10s;\n        keepalive_timeout     15s;\n        limit_conn perip 20;\n    }\n}",
      "ヘッダ・ボディ受信タイムアウトの短縮とIPあたり同時接続数上限により、Slowloris型の低速接続占有を防ぎます。",
      "Mitigate Slowloris attacks in NGINX with tight client header/body timeouts and per-IP connection limits."
    ]
  });
})();
