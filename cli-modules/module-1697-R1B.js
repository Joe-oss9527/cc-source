var R1B = E((M1B) => {
    Object.defineProperty(M1B, "__esModule", {
        value: !0
    });
    M1B.setup = A$6;
    var $1B = W1("net"),
        XS1 = b6(),
        ZV0 = GJ(),
        q1B = DM(),
        N1B = uV(),
        ow6 = G7(),
        tw6 = "ip_resolver";

    function L1B(A) {
        ow6.trace(XS1.LogVerbosity.DEBUG, tw6, A)
    }
    var DV0 = "ipv4",
        GV0 = "ipv6",
        ew6 = 443;
    class FV0 {
        constructor(A, B, Q) {
            var Z;
            this.listener = B, this.endpoints = [], this.error = null, this.hasReturnedResult = !1, L1B("Resolver constructed for target " + N1B.uriToString(A));
            let D = [];
            if (!(A.scheme === DV0 || A.scheme === GV0)) {
                this.error = {
                    code: XS1.Status.UNAVAILABLE,
                    details: `Unrecognized scheme ${A.scheme} in IP resolver`,
                    metadata: new ZV0.Metadata
                };
                return
            }
            let G = A.path.split(",");
            for (let F of G) {
                let I = N1B.splitHostPort(F);
                if (I === null) {
                    this.error = {
                        code: XS1.Status.UNAVAILABLE,
                        details: `Failed to parse ${A.scheme} address ${F}`,
                        metadata: new ZV0.Metadata
                    };
                    return
                }
                if (A.scheme === DV0 && !$1B.isIPv4(I.host) || A.scheme === GV0 && !$1B.isIPv6(I.host)) {
                    this.error = {
                        code: XS1.Status.UNAVAILABLE,
                        details: `Failed to parse ${A.scheme} address ${F}`,
                        metadata: new ZV0.Metadata
                    };
                    return
                }
                D.push({
                    host: I.host,
                    port: (Z = I.port) !== null && Z !== void 0 ? Z : ew6
                })
            }
            this.endpoints = D.map((F) => ({
                addresses: [F]
            })), L1B("Parsed " + A.scheme + " address list " + D)
        }
        updateResolution() {
            if (!this.hasReturnedResult) this.hasReturnedResult = !0, process.nextTick(() => {
                if (this.error) this.listener.onError(this.error);
                else this.listener.onSuccessfulResolution(this.endpoints, null, null, null, {})
            })
        }
        destroy() {
            this.hasReturnedResult = !1
        }
        static getDefaultAuthority(A) {
            return A.path.split(",")[0]
        }
    }

    function A$6() {
        q1B.registerResolver(DV0, FV0), q1B.registerResolver(GV0, FV0)
    }
});