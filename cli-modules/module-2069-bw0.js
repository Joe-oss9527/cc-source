var bw0 = E((s$B) => {
    Object.defineProperty(s$B, "__esModule", {
        value: !0
    });
    s$B.UserRefreshClient = s$B.USER_REFRESH_ACCOUNT_TYPE = void 0;
    var vB8 = pm(),
        bB8 = W1("querystring");
    s$B.USER_REFRESH_ACCOUNT_TYPE = "authorized_user";
    class cx1 extends vB8.OAuth2Client {
        constructor(A, B, Q, Z, D) {
            let G = A && typeof A === "object" ? A : {
                clientId: A,
                clientSecret: B,
                refreshToken: Q,
                eagerRefreshThresholdMillis: Z,
                forceRefreshOnFailure: D
            };
            super(G);
            this._refreshToken = G.refreshToken, this.credentials.refresh_token = G.refreshToken
        }
        async refreshTokenNoCache(A) {
            return super.refreshTokenNoCache(this._refreshToken)
        }
        async fetchIdToken(A) {
            return (await this.transporter.request({
                ...cx1.RETRY_CONFIG,
                url: this.endpoints.oauth2TokenUrl,
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                method: "POST",
                data: bB8.stringify({
                    client_id: this._clientId,
                    client_secret: this._clientSecret,
                    grant_type: "refresh_token",
                    refresh_token: this._refreshToken,
                    target_audience: A
                })
            })).data.id_token
        }
        fromJSON(A) {
            if (!A) throw new Error("Must pass in a JSON object containing the user refresh token");
            if (A.type !== "authorized_user") throw new Error('The incoming JSON object does not have the "authorized_user" type');
            if (!A.client_id) throw new Error("The incoming JSON object does not contain a client_id field");
            if (!A.client_secret) throw new Error("The incoming JSON object does not contain a client_secret field");
            if (!A.refresh_token) throw new Error("The incoming JSON object does not contain a refresh_token field");
            this._clientId = A.client_id, this._clientSecret = A.client_secret, this._refreshToken = A.refresh_token, this.credentials.refresh_token = A.refresh_token, this.quotaProjectId = A.quota_project_id, this.universeDomain = A.universe_domain || this.universeDomain
        }
        fromStream(A, B) {
            if (B) this.fromStreamAsync(A).then(() => B(), B);
            else return this.fromStreamAsync(A)
        }
        async fromStreamAsync(A) {
            return new Promise((B, Q) => {
                if (!A) return Q(new Error("Must pass in a stream containing the user refresh token."));
                let Z = "";
                A.setEncoding("utf8").on("error", Q).on("data", (D) => Z += D).on("end", () => {
                    try {
                        let D = JSON.parse(Z);
                        return this.fromJSON(D), B()
                    } catch (D) {
                        return Q(D)
                    }
                })
            })
        }
        static fromJSON(A) {
            let B = new cx1;
            return B.fromJSON(A), B
        }
    }
    s$B.UserRefreshClient = cx1
});