var oU0 = E((lE) => {
    var l08 = lE && lE.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        },
        KUB;
    Object.defineProperty(lE, "__esModule", {
        value: !0
    });
    lE.GaxiosError = lE.GAXIOS_ERROR_SYMBOL = void 0;
    lE.defaultErrorRedactor = HUB;
    var p08 = W1("url"),
        sU0 = VUB(),
        CUB = l08(wU0());
    lE.GAXIOS_ERROR_SYMBOL = Symbol.for(`${sU0.pkg.name}-gaxios-error`);
    class rU0 extends Error {
        static[(KUB = lE.GAXIOS_ERROR_SYMBOL, Symbol.hasInstance)](A) {
            if (A && typeof A === "object" && lE.GAXIOS_ERROR_SYMBOL in A && A[lE.GAXIOS_ERROR_SYMBOL] === sU0.pkg.version) return !0;
            return Function.prototype[Symbol.hasInstance].call(rU0, A)
        }
        constructor(A, B, Q, Z) {
            var D;
            super(A);
            if (this.config = B, this.response = Q, this.error = Z, this[KUB] = sU0.pkg.version, this.config = CUB.default(!0, {}, B), this.response) this.response.config = CUB.default(!0, {}, this.response.config);
            if (this.response) {
                try {
                    this.response.data = i08(this.config.responseType, (D = this.response) === null || D === void 0 ? void 0 : D.data)
                } catch (G) {}
                this.status = this.response.status
            }
            if (Z && "code" in Z && Z.code) this.code = Z.code;
            if (B.errorRedactor) B.errorRedactor({
                config: this.config,
                response: this.response
            })
        }
    }
    lE.GaxiosError = rU0;

    function i08(A, B) {
        switch (A) {
            case "stream":
                return B;
            case "json":
                return JSON.parse(JSON.stringify(B));
            case "arraybuffer":
                return JSON.parse(Buffer.from(B).toString("utf8"));
            case "blob":
                return JSON.parse(B.text());
            default:
                return B
        }
    }

    function HUB(A) {
        function Q(G) {
            if (!G) return;
            for (let F of Object.keys(G)) {
                if (/^authentication$/i.test(F)) G[F] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if (/^authorization$/i.test(F)) G[F] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if (/secret/i.test(F)) G[F] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>."
            }
        }

        function Z(G, F) {
            if (typeof G === "object" && G !== null && typeof G[F] === "string") {
                let I = G[F];
                if (/grant_type=/i.test(I) || /assertion=/i.test(I) || /secret/i.test(I)) G[F] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>."
            }
        }

        function D(G) {
            if (typeof G === "object" && G !== null) {
                if ("grant_type" in G) G.grant_type = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if ("assertion" in G) G.assertion = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if ("client_secret" in G) G.client_secret = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>."
            }
        }
        if (A.config) {
            Q(A.config.headers), Z(A.config, "data"), D(A.config.data), Z(A.config, "body"), D(A.config.body);
            try {
                let G = new p08.URL("", A.config.url);
                if (G.searchParams.has("token")) G.searchParams.set("token", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
                if (G.searchParams.has("client_secret")) G.searchParams.set("client_secret", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
                A.config.url = G.toString()
            } catch (G) {}
        }
        if (A.response) HUB({
            config: A.response.config
        }), Q(A.response.headers), Z(A.response, "data"), D(A.response.data);
        return A
    }
});