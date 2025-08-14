var yV1 = E((js0) => {
    Object.defineProperty(js0, "__esModule", {
        value: !0
    });
    js0.Diagnostics = void 0;
    var jV1 = new Map,
        Ni1 = "start",
        Li1 = "end",
        Ky9 = "statsig::diagnostics";
    js0.Diagnostics = {
        _getMarkers: (A) => {
            return jV1.get(A)
        },
        _markInitOverallStart: (A) => {
            wp(A, Up({}, Ni1, "overall"))
        },
        _markInitOverallEnd: (A, B, Q) => {
            wp(A, Up({
                success: B,
                error: B ? void 0 : {
                    name: "InitializeError",
                    message: "Failed to initialize"
                },
                evaluationDetails: Q
            }, Li1, "overall"))
        },
        _markInitNetworkReqStart: (A, B) => {
            wp(A, Up(B, Ni1, "initialize", "network_request"))
        },
        _markInitNetworkReqEnd: (A, B) => {
            wp(A, Up(B, Li1, "initialize", "network_request"))
        },
        _markInitProcessStart: (A) => {
            wp(A, Up({}, Ni1, "initialize", "process"))
        },
        _markInitProcessEnd: (A, B) => {
            wp(A, Up(B, Li1, "initialize", "process"))
        },
        _clearMarkers: (A) => {
            jV1.delete(A)
        },
        _formatError(A) {
            if (!(A && typeof A === "object")) return;
            return {
                code: Mi1(A, "code"),
                name: Mi1(A, "name"),
                message: Mi1(A, "message")
            }
        },
        _getDiagnosticsData(A, B, Q, Z) {
            var D;
            return {
                success: (A === null || A === void 0 ? void 0 : A.ok) === !0,
                statusCode: A === null || A === void 0 ? void 0 : A.status,
                sdkRegion: (D = A === null || A === void 0 ? void 0 : A.headers) === null || D === void 0 ? void 0 : D.get("x-statsig-region"),
                isDelta: Q.includes('"is_delta":true') === !0 ? !0 : void 0,
                attempt: B,
                error: js0.Diagnostics._formatError(Z)
            }
        },
        _enqueueDiagnosticsEvent(A, B, Q, Z) {
            let D = js0.Diagnostics._getMarkers(Q);
            if (D == null || D.length <= 0) return -1;
            let G = D[D.length - 1].timestamp - D[0].timestamp;
            js0.Diagnostics._clearMarkers(Q);
            let F = Cy9(A, {
                context: "initialize",
                markers: D.slice(),
                statsigOptions: Z
            });
            return B.enqueue(F), G
        }
    };

    function Up(A, B, Q, Z) {
        return Object.assign({
            key: Q,
            action: B,
            step: Z,
            timestamp: Date.now()
        }, A)
    }

    function Cy9(A, B) {
        return {
            eventName: Ky9,
            user: A,
            value: null,
            metadata: B,
            time: Date.now()
        }
    }

    function wp(A, B) {
        var Q;
        let Z = (Q = jV1.get(A)) !== null && Q !== void 0 ? Q : [];
        Z.push(B), jV1.set(A, Z)
    }

    function Mi1(A, B) {
        if (B in A) return A[B];
        return
    }
});