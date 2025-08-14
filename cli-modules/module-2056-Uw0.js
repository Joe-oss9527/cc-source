var Uw0 = E((rwB) => {
    Object.defineProperty(rwB, "__esModule", {
        value: !0
    });
    rwB.Compute = void 0;
    var S28 = N$(),
        awB = bD1(),
        j28 = pm();
    class swB extends j28.OAuth2Client {
        constructor(A = {}) {
            super(A);
            this.credentials = {
                expiry_date: 1,
                refresh_token: "compute-placeholder"
            }, this.serviceAccountEmail = A.serviceAccountEmail || "default", this.scopes = Array.isArray(A.scopes) ? A.scopes : A.scopes ? [A.scopes] : []
        }
        async refreshTokenNoCache(A) {
            let B = `service-accounts/${this.serviceAccountEmail}/token`,
                Q;
            try {
                let D = {
                    property: B
                };
                if (this.scopes.length > 0) D.params = {
                    scopes: this.scopes.join(",")
                };
                Q = await awB.instance(D)
            } catch (D) {
                if (D instanceof S28.GaxiosError) D.message = `Could not refresh access token: ${D.message}`, this.wrapError(D);
                throw D
            }
            let Z = Q;
            if (Q && Q.expires_in) Z.expiry_date = new Date().getTime() + Q.expires_in * 1000, delete Z.expires_in;
            return this.emit("tokens", Z), {
                tokens: Z,
                res: null
            }
        }
        async fetchIdToken(A) {
            let B = `service-accounts/${this.serviceAccountEmail}/identity?format=full&audience=${A}`,
                Q;
            try {
                let Z = {
                    property: B
                };
                Q = await awB.instance(Z)
            } catch (Z) {
                if (Z instanceof Error) Z.message = `Could not fetch ID token: ${Z.message}`;
                throw Z
            }
            return Q
        }
        wrapError(A) {
            let B = A.response;
            if (B && B.status) {
                if (A.status = B.status, B.status === 403) A.message = "A Forbidden error was returned while attempting to retrieve an access token for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have the correct permission scopes specified: " + A.message;
                else if (B.status === 404) A.message = "A Not Found error was returned while attempting to retrieve an accesstoken for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have any permission scopes specified: " + A.message
            }
        }
    }
    rwB.Compute = swB
});