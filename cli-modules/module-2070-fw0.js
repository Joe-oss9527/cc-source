var fw0 = E((t$B) => {
    Object.defineProperty(t$B, "__esModule", {
        value: !0
    });
    t$B.Impersonated = t$B.IMPERSONATED_ACCOUNT_TYPE = void 0;
    var o$B = pm(),
        hB8 = N$(),
        gB8 = Yv();
    t$B.IMPERSONATED_ACCOUNT_TYPE = "impersonated_service_account";
    class lD1 extends o$B.OAuth2Client {
        constructor(A = {}) {
            var B, Q, Z, D, G, F;
            super(A);
            if (this.credentials = {
                    expiry_date: 1,
                    refresh_token: "impersonated-placeholder"
                }, this.sourceClient = (B = A.sourceClient) !== null && B !== void 0 ? B : new o$B.OAuth2Client, this.targetPrincipal = (Q = A.targetPrincipal) !== null && Q !== void 0 ? Q : "", this.delegates = (Z = A.delegates) !== null && Z !== void 0 ? Z : [], this.targetScopes = (D = A.targetScopes) !== null && D !== void 0 ? D : [], this.lifetime = (G = A.lifetime) !== null && G !== void 0 ? G : 3600, !gB8.originalOrCamelOptions(A).get("universe_domain")) this.universeDomain = this.sourceClient.universeDomain;
            else if (this.sourceClient.universeDomain !== this.universeDomain) throw new RangeError(`Universe domain ${this.sourceClient.universeDomain} in source credentials does not match ${this.universeDomain} universe domain set for impersonated credentials.`);
            this.endpoint = (F = A.endpoint) !== null && F !== void 0 ? F : `https://iamcredentials.${this.universeDomain}`
        }
        async sign(A) {
            await this.sourceClient.getAccessToken();
            let B = `projects/-/serviceAccounts/${this.targetPrincipal}`,
                Q = `${this.endpoint}/v1/${B}:signBlob`,
                Z = {
                    delegates: this.delegates,
                    payload: Buffer.from(A).toString("base64")
                };
            return (await this.sourceClient.request({
                ...lD1.RETRY_CONFIG,
                url: Q,
                data: Z,
                method: "POST"
            })).data
        }
        getTargetPrincipal() {
            return this.targetPrincipal
        }
        async refreshToken() {
            var A, B, Q, Z, D, G;
            try {
                await this.sourceClient.getAccessToken();
                let F = "projects/-/serviceAccounts/" + this.targetPrincipal,
                    I = `${this.endpoint}/v1/${F}:generateAccessToken`,
                    Y = {
                        delegates: this.delegates,
                        scope: this.targetScopes,
                        lifetime: this.lifetime + "s"
                    },
                    W = await this.sourceClient.request({
                        ...lD1.RETRY_CONFIG,
                        url: I,
                        data: Y,
                        method: "POST"
                    }),
                    J = W.data;
                return this.credentials.access_token = J.accessToken, this.credentials.expiry_date = Date.parse(J.expireTime), {
                    tokens: this.credentials,
                    res: W
                }
            } catch (F) {
                if (!(F instanceof Error)) throw F;
                let I = 0,
                    Y = "";
                if (F instanceof hB8.GaxiosError) I = (Q = (B = (A = F === null || F === void 0 ? void 0 : F.response) === null || A === void 0 ? void 0 : A.data) === null || B === void 0 ? void 0 : B.error) === null || Q === void 0 ? void 0 : Q.status, Y = (G = (D = (Z = F === null || F === void 0 ? void 0 : F.response) === null || Z === void 0 ? void 0 : Z.data) === null || D === void 0 ? void 0 : D.error) === null || G === void 0 ? void 0 : G.message;
                if (I && Y) throw F.message = `${I}: unable to impersonate: ${Y}`, F;
                else throw F.message = `unable to impersonate: ${F}`, F
            }
        }
        async fetchIdToken(A, B) {
            var Q, Z;
            await this.sourceClient.getAccessToken();
            let D = `projects/-/serviceAccounts/${this.targetPrincipal}`,
                G = `${this.endpoint}/v1/${D}:generateIdToken`,
                F = {
                    delegates: this.delegates,
                    audience: A,
                    includeEmail: (Q = B === null || B === void 0 ? void 0 : B.includeEmail) !== null && Q !== void 0 ? Q : !0,
                    useEmailAzp: (Z = B === null || B === void 0 ? void 0 : B.includeEmail) !== null && Z !== void 0 ? Z : !0
                };
            return (await this.sourceClient.request({
                ...lD1.RETRY_CONFIG,
                url: G,
                data: F,
                method: "POST"
            })).data.token
        }
    }
    t$B.Impersonated = lD1
});