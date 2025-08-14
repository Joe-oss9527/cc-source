var hD1 = E((NwB) => {
    Object.defineProperty(NwB, "__esModule", {
        value: !0
    });
    NwB.DefaultTransporter = void 0;
    var I28 = N$(),
        Y28 = $wB(),
        W28 = Yw0(),
        qwB = "google-api-nodejs-client";
    class fD1 {
        constructor() {
            this.instance = new I28.Gaxios
        }
        configure(A = {}) {
            if (A.headers = A.headers || {}, typeof window === "undefined") {
                let B = A.headers["User-Agent"];
                if (!B) A.headers["User-Agent"] = fD1.USER_AGENT;
                else if (!B.includes(`${qwB}/`)) A.headers["User-Agent"] = `${B} ${fD1.USER_AGENT}`;
                if (!A.headers["x-goog-api-client"]) {
                    let Q = process.version.replace(/^v/, "");
                    A.headers["x-goog-api-client"] = `gl-node/${Q}`
                }
            }
            return A
        }
        request(A) {
            return A = this.configure(A), Y28.validate(A), this.instance.request(A).catch((B) => {
                throw this.processError(B)
            })
        }
        get defaults() {
            return this.instance.defaults
        }
        set defaults(A) {
            this.instance.defaults = A
        }
        processError(A) {
            let B = A.response,
                Q = A,
                Z = B ? B.data : null;
            if (B && Z && Z.error && B.status !== 200)
                if (typeof Z.error === "string") Q.message = Z.error, Q.status = B.status;
                else if (Array.isArray(Z.error.errors)) Q.message = Z.error.errors.map((D) => D.message).join(`
`), Q.code = Z.error.code, Q.errors = Z.error.errors;
            else Q.message = Z.error.message, Q.code = Z.error.code;
            else if (B && B.status >= 400) Q.message = Z, Q.status = B.status;
            return Q
        }
    }
    NwB.DefaultTransporter = fD1;
    fD1.USER_AGENT = `${qwB}/${W28.version}`
});