var fX1 = E((Qc0) => {
    Object.defineProperty(Qc0, "__esModule", {
        value: !0
    });
    var SU9 = W1("http"),
        jU9 = W1("url"),
        td0 = jQ(),
        al = EA(),
        ed0 = "Spotlight",
        yU9 = (A = {}) => {
            let B = {
                sidecarUrl: A.sidecarUrl || "http://localhost:8969/stream"
            };
            return {
                name: ed0,
                setupOnce() {},
                setup(Q) {
                    if (typeof process === "object" && process.env) al.logger.warn("[Spotlight] It seems you're not in dev mode. Do you really want to have Spotlight enabled?");
                    _U9(Q, B)
                }
            }
        },
        Ac0 = td0.defineIntegration(yU9),
        kU9 = td0.convertIntegrationFnToClass(ed0, Ac0);

    function _U9(A, B) {
        let Q = xU9(B.sidecarUrl);
        if (!Q) return;
        let Z = 0;
        if (typeof A.on !== "function") {
            al.logger.warn("[Spotlight] Cannot connect to spotlight due to missing method on SDK client (`client.on`)");
            return
        }
        A.on("beforeEnvelope", (D) => {
            if (Z > 3) {
                al.logger.warn("[Spotlight] Disabled Sentry -> Spotlight integration due to too many failed requests");
                return
            }
            let G = al.serializeEnvelope(D),
                I = Bc0()({
                    method: "POST",
                    path: Q.pathname,
                    hostname: Q.hostname,
                    port: Q.port,
                    headers: {
                        "Content-Type": "application/x-sentry-envelope"
                    }
                }, (Y) => {
                    Y.on("data", () => {}), Y.on("end", () => {}), Y.setEncoding("utf8")
                });
            I.on("error", () => {
                Z++, al.logger.warn("[Spotlight] Failed to send envelope to Spotlight Sidecar")
            }), I.write(G), I.end()
        })
    }

    function xU9(A) {
        try {
            return new jU9.URL(`${A}`)
        } catch (B) {
            al.logger.warn(`[Spotlight] Invalid sidecar URL: ${A}`);
            return
        }
    }

    function Bc0() {
        let {
            request: A
        } = SU9;
        if (vU9(A)) return A.__sentry_original__;
        return A
    }

    function vU9(A) {
        return "__sentry_original__" in A
    }
    Qc0.Spotlight = kU9;
    Qc0.getNativeHttpRequest = Bc0;
    Qc0.spotlightIntegration = Ac0
});