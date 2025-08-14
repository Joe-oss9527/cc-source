var XNB = E((WNB) => {
    Object.defineProperty(WNB, "__esModule", {
        value: !0
    });
    WNB.DownscopedClient = WNB.EXPIRATION_TIME_OFFSET = WNB.MAX_ACCESS_BOUNDARY_RULES_COUNT = void 0;
    var o98 = W1("stream"),
        t98 = cM(),
        e98 = uw0(),
        AQ8 = "urn:ietf:params:oauth:grant-type:token-exchange",
        BQ8 = "urn:ietf:params:oauth:token-type:access_token",
        QQ8 = "urn:ietf:params:oauth:token-type:access_token";
    WNB.MAX_ACCESS_BOUNDARY_RULES_COUNT = 10;
    WNB.EXPIRATION_TIME_OFFSET = 300000;
    class YNB extends t98.AuthClient {
        constructor(A, B, Q, Z) {
            super({
                ...Q,
                quotaProjectId: Z
            });
            if (this.authClient = A, this.credentialAccessBoundary = B, B.accessBoundary.accessBoundaryRules.length === 0) throw new Error("At least one access boundary rule needs to be defined.");
            else if (B.accessBoundary.accessBoundaryRules.length > WNB.MAX_ACCESS_BOUNDARY_RULES_COUNT) throw new Error(`The provided access boundary has more than ${WNB.MAX_ACCESS_BOUNDARY_RULES_COUNT} access boundary rules.`);
            for (let D of B.accessBoundary.accessBoundaryRules)
                if (D.availablePermissions.length === 0) throw new Error("At least one permission should be defined in access boundary rules.");
            this.stsCredential = new e98.StsCredentials(`https://sts.${this.universeDomain}/v1/token`), this.cachedDownscopedAccessToken = null
        }
        setCredentials(A) {
            if (!A.expiry_date) throw new Error("The access token expiry_date field is missing in the provided credentials.");
            super.setCredentials(A), this.cachedDownscopedAccessToken = A
        }
        async getAccessToken() {
            if (!this.cachedDownscopedAccessToken || this.isExpired(this.cachedDownscopedAccessToken)) await this.refreshAccessTokenAsync();
            return {
                token: this.cachedDownscopedAccessToken.access_token,
                expirationTime: this.cachedDownscopedAccessToken.expiry_date,
                res: this.cachedDownscopedAccessToken.res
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
                        F = D.config.data instanceof o98.Readable;
                    if (!B && (G === 401 || G === 403) && !F && this.forceRefreshOnFailure) return await this.refreshAccessTokenAsync(), await this.requestAsync(A, !0)
                }
                throw Z
            }
            return Q
        }
        async refreshAccessTokenAsync() {
            var A;
            let B = (await this.authClient.getAccessToken()).token,
                Q = {
                    grantType: AQ8,
                    requestedTokenType: BQ8,
                    subjectToken: B,
                    subjectTokenType: QQ8
                },
                Z = await this.stsCredential.exchangeToken(Q, void 0, this.credentialAccessBoundary),
                D = ((A = this.authClient.credentials) === null || A === void 0 ? void 0 : A.expiry_date) || null,
                G = Z.expires_in ? new Date().getTime() + Z.expires_in * 1000 : D;
            return this.cachedDownscopedAccessToken = {
                access_token: Z.access_token,
                expiry_date: G,
                res: Z.res
            }, this.credentials = {}, Object.assign(this.credentials, this.cachedDownscopedAccessToken), delete this.credentials.res, this.emit("tokens", {
                refresh_token: null,
                expiry_date: this.cachedDownscopedAccessToken.expiry_date,
                access_token: this.cachedDownscopedAccessToken.access_token,
                token_type: "Bearer",
                id_token: null
            }), this.cachedDownscopedAccessToken
        }
        isExpired(A) {
            let B = new Date().getTime();
            return A.expiry_date ? B >= A.expiry_date - this.eagerRefreshThresholdMillis : !1
        }
    }
    WNB.DownscopedClient = YNB
});