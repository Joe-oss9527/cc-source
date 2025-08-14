var oqB = E((sqB) => {
    Object.defineProperty(sqB, "__esModule", {
        value: !0
    });
    sqB.ExternalAccountAuthorizedUserClient = sqB.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE = void 0;
    var f98 = cM(),
        nqB = hw0(),
        h98 = N$(),
        g98 = W1("stream"),
        u98 = Jv();
    sqB.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE = "external_account_authorized_user";
    var m98 = "https://sts.{universeDomain}/v1/oauthtoken";
    class C$0 extends nqB.OAuthClientAuthHandler {
        constructor(A, B, Q) {
            super(Q);
            this.url = A, this.transporter = B
        }
        async refreshToken(A, B) {
            let Q = new URLSearchParams({
                    grant_type: "refresh_token",
                    refresh_token: A
                }),
                Z = {
                    "Content-Type": "application/x-www-form-urlencoded",
                    ...B
                },
                D = {
                    ...C$0.RETRY_CONFIG,
                    url: this.url,
                    method: "POST",
                    headers: Z,
                    data: Q.toString(),
                    responseType: "json"
                };
            this.applyClientAuthenticationOptions(D);
            try {
                let G = await this.transporter.request(D),
                    F = G.data;
                return F.res = G, F
            } catch (G) {
                if (G instanceof h98.GaxiosError && G.response) throw nqB.getErrorFromOAuthErrorResponse(G.response.data, G);
                throw G
            }
        }
    }
    class aqB extends f98.AuthClient {
        constructor(A, B) {
            var Q;
            super({
                ...A,
                ...B
            });
            if (A.universe_domain) this.universeDomain = A.universe_domain;
            this.refreshToken = A.refresh_token;
            let Z = {
                confidentialClientType: "basic",
                clientId: A.client_id,
                clientSecret: A.client_secret
            };
            if (this.externalAccountAuthorizedUserHandler = new C$0((Q = A.token_url) !== null && Q !== void 0 ? Q : m98.replace("{universeDomain}", this.universeDomain), this.transporter, Z), this.cachedAccessToken = null, this.quotaProjectId = A.quota_project_id, typeof(B === null || B === void 0 ? void 0 : B.eagerRefreshThresholdMillis) !== "number") this.eagerRefreshThresholdMillis = u98.EXPIRATION_TIME_OFFSET;
            else this.eagerRefreshThresholdMillis = B.eagerRefreshThresholdMillis;
            this.forceRefreshOnFailure = !!(B === null || B === void 0 ? void 0 : B.forceRefreshOnFailure)
        }
        async getAccessToken() {
            if (!this.cachedAccessToken || this.isExpired(this.cachedAccessToken)) await this.refreshAccessTokenAsync();
            return {
                token: this.cachedAccessToken.access_token,
                res: this.cachedAccessToken.res
            }
        }
        async getRequestHeaders() {
            let B = {
                Authorization: `Bearer ${(await this.getAccessToken()).token}`
            };
            return this.addSharedMetadataHeaders(B)
        }
        request(A, B) {
            if (B) this.requestAsync(A).then((Q) => B(null, Q), (Q) => {
                return B(Q, Q.response)
            });
            else return this.requestAsync(A)
        }
        async requestAsync(A, B = !1) {
            let Q;
            try {
                let Z = await this.getRequestHeaders();
                if (A.headers = A.headers || {}, Z && Z["x-goog-user-project"]) A.headers["x-goog-user-project"] = Z["x-goog-user-project"];
                if (Z && Z.Authorization) A.headers.Authorization = Z.Authorization;
                Q = await this.transporter.request(A)
            } catch (Z) {
                let D = Z.response;
                if (D) {
                    let G = D.status,
                        F = D.config.data instanceof g98.Readable;
                    if (!B && (G === 401 || G === 403) && !F && this.forceRefreshOnFailure) return await this.refreshAccessTokenAsync(), await this.requestAsync(A, !0)
                }
                throw Z
            }
            return Q
        }
        async refreshAccessTokenAsync() {
            let A = await this.externalAccountAuthorizedUserHandler.refreshToken(this.refreshToken);
            if (this.cachedAccessToken = {
                    access_token: A.access_token,
                    expiry_date: new Date().getTime() + A.expires_in * 1000,
                    res: A.res
                }, A.refresh_token !== void 0) this.refreshToken = A.refresh_token;
            return this.cachedAccessToken
        }
        isExpired(A) {
            let B = new Date().getTime();
            return A.expiry_date ? B >= A.expiry_date - this.eagerRefreshThresholdMillis : !1
        }
    }
    sqB.ExternalAccountAuthorizedUserClient = aqB
});