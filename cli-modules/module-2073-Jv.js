var Jv = E((PI) => {
    var mw0 = PI && PI.__classPrivateFieldGet || function(A, B, Q, Z) {
            if (Q === "a" && !Z) throw new TypeError("Private accessor was defined without a getter");
            if (typeof B === "function" ? A !== B || !Z : !B.has(A)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
            return Q === "m" ? Z : Q === "a" ? Z.call(A) : Z ? Z.value : B.get(A)
        },
        IqB = PI && PI.__classPrivateFieldSet || function(A, B, Q, Z, D) {
            if (Z === "m") throw new TypeError("Private method is not writable");
            if (Z === "a" && !D) throw new TypeError("Private accessor was defined without a setter");
            if (typeof B === "function" ? A !== B || !D : !B.has(A)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
            return Z === "a" ? D.call(A, Q) : D ? D.value = Q : B.set(A, Q), Q
        },
        dw0, O11, WqB;
    Object.defineProperty(PI, "__esModule", {
        value: !0
    });
    PI.BaseExternalAccountClient = PI.DEFAULT_UNIVERSE = PI.CLOUD_RESOURCE_MANAGER = PI.EXTERNAL_ACCOUNT_TYPE = PI.EXPIRATION_TIME_OFFSET = void 0;
    var aB8 = W1("stream"),
        sB8 = cM(),
        rB8 = uw0(),
        YqB = Yv(),
        oB8 = "urn:ietf:params:oauth:grant-type:token-exchange",
        tB8 = "urn:ietf:params:oauth:token-type:access_token",
        cw0 = "https://www.googleapis.com/auth/cloud-platform",
        eB8 = 3600;
    PI.EXPIRATION_TIME_OFFSET = 300000;
    PI.EXTERNAL_ACCOUNT_TYPE = "external_account";
    PI.CLOUD_RESOURCE_MANAGER = "https://cloudresourcemanager.googleapis.com/v1/projects/";
    var A98 = "//iam\\.googleapis\\.com/locations/[^/]+/workforcePools/[^/]+/providers/.+",
        B98 = "https://sts.{universeDomain}/v1/token",
        Q98 = Yw0(),
        Z98 = cM();
    Object.defineProperty(PI, "DEFAULT_UNIVERSE", {
        enumerable: !0,
        get: function() {
            return Z98.DEFAULT_UNIVERSE
        }
    });
    class lx1 extends sB8.AuthClient {
        constructor(A, B) {
            var Q;
            super({
                ...A,
                ...B
            });
            dw0.add(this), O11.set(this, null);
            let Z = YqB.originalOrCamelOptions(A),
                D = Z.get("type");
            if (D && D !== PI.EXTERNAL_ACCOUNT_TYPE) throw new Error(`Expected "${PI.EXTERNAL_ACCOUNT_TYPE}" type but received "${A.type}"`);
            let G = Z.get("client_id"),
                F = Z.get("client_secret"),
                I = (Q = Z.get("token_url")) !== null && Q !== void 0 ? Q : B98.replace("{universeDomain}", this.universeDomain),
                Y = Z.get("subject_token_type"),
                W = Z.get("workforce_pool_user_project"),
                J = Z.get("service_account_impersonation_url"),
                X = Z.get("service_account_impersonation"),
                V = YqB.originalOrCamelOptions(X).get("token_lifetime_seconds");
            if (this.cloudResourceManagerURL = new URL(Z.get("cloud_resource_manager_url") || `https://cloudresourcemanager.${this.universeDomain}/v1/projects/`), G) this.clientAuth = {
                confidentialClientType: "basic",
                clientId: G,
                clientSecret: F
            };
            this.stsCredential = new rB8.StsCredentials(I, this.clientAuth), this.scopes = Z.get("scopes") || [cw0], this.cachedAccessToken = null, this.audience = Z.get("audience"), this.subjectTokenType = Y, this.workforcePoolUserProject = W;
            let K = new RegExp(A98);
            if (this.workforcePoolUserProject && !this.audience.match(K)) throw new Error("workforcePoolUserProject should not be set for non-workforce pool credentials.");
            if (this.serviceAccountImpersonationUrl = J, this.serviceAccountImpersonationLifetime = V, this.serviceAccountImpersonationLifetime) this.configLifetimeRequested = !0;
            else this.configLifetimeRequested = !1, this.serviceAccountImpersonationLifetime = eB8;
            this.projectNumber = this.getProjectNumber(this.audience), this.supplierContext = {
                audience: this.audience,
                subjectTokenType: this.subjectTokenType,
                transporter: this.transporter
            }
        }
        getServiceAccountEmail() {
            var A;
            if (this.serviceAccountImpersonationUrl) {
                if (this.serviceAccountImpersonationUrl.length > 256) throw new RangeError(`URL is too long: ${this.serviceAccountImpersonationUrl}`);
                let Q = /serviceAccounts\/(?<email>[^:]+):generateAccessToken$/.exec(this.serviceAccountImpersonationUrl);
                return ((A = Q === null || Q === void 0 ? void 0 : Q.groups) === null || A === void 0 ? void 0 : A.email) || null
            }
            return null
        }
        setCredentials(A) {
            super.setCredentials(A), this.cachedAccessToken = A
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
        async getProjectId() {
            let A = this.projectNumber || this.workforcePoolUserProject;
            if (this.projectId) return this.projectId;
            else if (A) {
                let B = await this.getRequestHeaders(),
                    Q = await this.transporter.request({
                        ...lx1.RETRY_CONFIG,
                        headers: B,
                        url: `${this.cloudResourceManagerURL.toString()}${A}`,
                        responseType: "json"
                    });
                return this.projectId = Q.data.projectId, this.projectId
            }
            return null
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
                        F = D.config.data instanceof aB8.Readable;
                    if (!B && (G === 401 || G === 403) && !F && this.forceRefreshOnFailure) return await this.refreshAccessTokenAsync(), await this.requestAsync(A, !0)
                }
                throw Z
            }
            return Q
        }
        async refreshAccessTokenAsync() {
            IqB(this, O11, mw0(this, O11, "f") || mw0(this, dw0, "m", WqB).call(this), "f");
            try {
                return await mw0(this, O11, "f")
            } finally {
                IqB(this, O11, null, "f")
            }
        }
        getProjectNumber(A) {
            let B = A.match(/\/projects\/([^/]+)/);
            if (!B) return null;
            return B[1]
        }
        async getImpersonatedAccessToken(A) {
            let B = {
                    ...lx1.RETRY_CONFIG,
                    url: this.serviceAccountImpersonationUrl,
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${A}`
                    },
                    data: {
                        scope: this.getScopesArray(),
                        lifetime: this.serviceAccountImpersonationLifetime + "s"
                    },
                    responseType: "json"
                },
                Q = await this.transporter.request(B),
                Z = Q.data;
            return {
                access_token: Z.accessToken,
                expiry_date: new Date(Z.expireTime).getTime(),
                res: Q
            }
        }
        isExpired(A) {
            let B = new Date().getTime();
            return A.expiry_date ? B >= A.expiry_date - this.eagerRefreshThresholdMillis : !1
        }
        getScopesArray() {
            if (typeof this.scopes === "string") return [this.scopes];
            return this.scopes || [cw0]
        }
        getMetricsHeaderValue() {
            let A = process.version.replace(/^v/, ""),
                B = this.serviceAccountImpersonationUrl !== void 0,
                Q = this.credentialSourceType ? this.credentialSourceType : "unknown";
            return `gl-node/${A} auth/${Q98.version} google-byoid-sdk source/${Q} sa-impersonation/${B} config-lifetime/${this.configLifetimeRequested}`
        }
    }
    PI.BaseExternalAccountClient = lx1;
    O11 = new WeakMap, dw0 = new WeakSet, WqB = async function A() {
        let B = await this.retrieveSubjectToken(),
            Q = {
                grantType: oB8,
                audience: this.audience,
                requestedTokenType: tB8,
                subjectToken: B,
                subjectTokenType: this.subjectTokenType,
                scope: this.serviceAccountImpersonationUrl ? [cw0] : this.getScopesArray()
            },
            Z = !this.clientAuth && this.workforcePoolUserProject ? {
                userProject: this.workforcePoolUserProject
            } : void 0,
            D = {
                "x-goog-api-client": this.getMetricsHeaderValue()
            },
            G = await this.stsCredential.exchangeToken(Q, D, Z);
        if (this.serviceAccountImpersonationUrl) this.cachedAccessToken = await this.getImpersonatedAccessToken(G.access_token);
        else if (G.expires_in) this.cachedAccessToken = {
            access_token: G.access_token,
            expiry_date: new Date().getTime() + G.expires_in * 1000,
            res: G.res
        };
        else this.cachedAccessToken = {
            access_token: G.access_token,
            res: G.res
        };
        return this.credentials = {}, Object.assign(this.credentials, this.cachedAccessToken), delete this.credentials.res, this.emit("tokens", {
            refresh_token: null,
            expiry_date: this.cachedAccessToken.expiry_date,
            access_token: this.cachedAccessToken.access_token,
            token_type: "Bearer",
            id_token: null
        }), this.cachedAccessToken
    }
});