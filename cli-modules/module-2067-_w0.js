var _w0 = E((l$B) => {
    Object.defineProperty(l$B, "__esModule", {
        value: !0
    });
    l$B.JWTAccess = void 0;
    var yB8 = Pw0(),
        kB8 = Yv(),
        c$B = {
            alg: "RS256",
            typ: "JWT"
        };
    class kw0 {
        constructor(A, B, Q, Z) {
            this.cache = new kB8.LRUCache({
                capacity: 500,
                maxAge: 3600000
            }), this.email = A, this.key = B, this.keyId = Q, this.eagerRefreshThresholdMillis = Z !== null && Z !== void 0 ? Z : 300000
        }
        getCachedKey(A, B) {
            let Q = A;
            if (B && Array.isArray(B) && B.length) Q = A ? `${A}_${B.join("_")}` : `${B.join("_")}`;
            else if (typeof B === "string") Q = A ? `${A}_${B}` : B;
            if (!Q) throw Error("Scopes or url must be provided");
            return Q
        }
        getRequestHeaders(A, B, Q) {
            let Z = this.getCachedKey(A, Q),
                D = this.cache.get(Z),
                G = Date.now();
            if (D && D.expiration - G > this.eagerRefreshThresholdMillis) return D.headers;
            let F = Math.floor(Date.now() / 1000),
                I = kw0.getExpirationTime(F),
                Y;
            if (Array.isArray(Q)) Q = Q.join(" ");
            if (Q) Y = {
                iss: this.email,
                sub: this.email,
                scope: Q,
                exp: I,
                iat: F
            };
            else Y = {
                iss: this.email,
                sub: this.email,
                aud: A,
                exp: I,
                iat: F
            };
            if (B) {
                for (let K in Y)
                    if (B[K]) throw new Error(`The '${K}' property is not allowed when passing additionalClaims. This claim is included in the JWT by default.`)
            }
            let W = this.keyId ? {
                    ...c$B,
                    kid: this.keyId
                } : c$B,
                J = Object.assign(Y, B),
                V = {
                    Authorization: `Bearer ${yB8.sign({header:W,payload:J,secret:this.key})}`
                };
            return this.cache.set(Z, {
                expiration: I * 1000,
                headers: V
            }), V
        }
        static getExpirationTime(A) {
            return A + 3600
        }
        fromJSON(A) {
            if (!A) throw new Error("Must pass in a JSON object containing the service account auth settings.");
            if (!A.client_email) throw new Error("The incoming JSON object does not contain a client_email field");
            if (!A.private_key) throw new Error("The incoming JSON object does not contain a private_key field");
            this.email = A.client_email, this.key = A.private_key, this.keyId = A.private_key_id, this.projectId = A.project_id
        }
        fromStream(A, B) {
            if (B) this.fromStreamAsync(A).then(() => B(), B);
            else return this.fromStreamAsync(A)
        }
        fromStreamAsync(A) {
            return new Promise((B, Q) => {
                if (!A) Q(new Error("Must pass in a stream containing the service account auth settings."));
                let Z = "";
                A.setEncoding("utf8").on("data", (D) => Z += D).on("error", Q).on("end", () => {
                    try {
                        let D = JSON.parse(Z);
                        this.fromJSON(D), B()
                    } catch (D) {
                        Q(D)
                    }
                })
            })
        }
    }
    l$B.JWTAccess = kw0
});