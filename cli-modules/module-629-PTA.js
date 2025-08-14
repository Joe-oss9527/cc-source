var PTA = E((C45, TTA) => {
    var cSQ = Cn(),
        {
            kClose: lSQ,
            kDestroy: pSQ,
            kClosed: NTA,
            kDestroyed: LTA,
            kDispatch: iSQ,
            kNoProxyAgent: D41,
            kHttpProxyAgent: Zk,
            kHttpsProxyAgent: sh
        } = XZ(),
        MTA = e00(),
        nSQ = yn(),
        aSQ = {
            "http:": 80,
            "https:": 443
        },
        RTA = !1;
    class OTA extends cSQ {
        #A = null;
        #B = null;
        #Q = null;
        constructor(A = {}) {
            super();
            if (this.#Q = A, !RTA) RTA = !0, process.emitWarning("EnvHttpProxyAgent is experimental, expect them to change at any time.", {
                code: "UNDICI-EHPA"
            });
            let {
                httpProxy: B,
                httpsProxy: Q,
                noProxy: Z,
                ...D
            } = A;
            this[D41] = new nSQ(D);
            let G = B ?? process.env.http_proxy ?? process.env.HTTP_PROXY;
            if (G) this[Zk] = new MTA({
                ...D,
                uri: G
            });
            else this[Zk] = this[D41];
            let F = Q ?? process.env.https_proxy ?? process.env.HTTPS_PROXY;
            if (F) this[sh] = new MTA({
                ...D,
                uri: F
            });
            else this[sh] = this[Zk];
            this.#Y()
        } [iSQ](A, B) {
            let Q = new URL(A.origin);
            return this.#Z(Q).dispatch(A, B)
        }
        async [lSQ]() {
            if (await this[D41].close(), !this[Zk][NTA]) await this[Zk].close();
            if (!this[sh][NTA]) await this[sh].close()
        }
        async [pSQ](A) {
            if (await this[D41].destroy(A), !this[Zk][LTA]) await this[Zk].destroy(A);
            if (!this[sh][LTA]) await this[sh].destroy(A)
        }
        #Z(A) {
            let {
                protocol: B,
                host: Q,
                port: Z
            } = A;
            if (Q = Q.replace(/:\d*$/, "").toLowerCase(), Z = Number.parseInt(Z, 10) || aSQ[B] || 0, !this.#D(Q, Z)) return this[D41];
            if (B === "https:") return this[sh];
            return this[Zk]
        }
        #D(A, B) {
            if (this.#G) this.#Y();
            if (this.#B.length === 0) return !0;
            if (this.#A === "*") return !1;
            for (let Q = 0; Q < this.#B.length; Q++) {
                let Z = this.#B[Q];
                if (Z.port && Z.port !== B) continue;
                if (!/^[.*]/.test(Z.hostname)) {
                    if (A === Z.hostname) return !1
                } else if (A.endsWith(Z.hostname.replace(/^\*/, ""))) return !1
            }
            return !0
        }
        #Y() {
            let A = this.#Q.noProxy ?? this.#J,
                B = A.split(/[,\s]/),
                Q = [];
            for (let Z = 0; Z < B.length; Z++) {
                let D = B[Z];
                if (!D) continue;
                let G = D.match(/^(.+):(\d+)$/);
                Q.push({
                    hostname: (G ? G[1] : D).toLowerCase(),
                    port: G ? Number.parseInt(G[2], 10) : 0
                })
            }
            this.#A = A, this.#B = Q
        }
        get #G() {
            if (this.#Q.noProxy !== void 0) return !1;
            return this.#A !== this.#J
        }
        get #J() {
            return process.env.no_proxy ?? process.env.NO_PROXY ?? ""
        }
    }
    TTA.exports = OTA
});