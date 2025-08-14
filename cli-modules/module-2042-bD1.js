var bD1 = E((UQ) => {
    var xA8 = UQ && UQ.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        vA8 = UQ && UQ.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) xA8(B, A, Q)
        };
    Object.defineProperty(UQ, "__esModule", {
        value: !0
    });
    UQ.gcpResidencyCache = UQ.METADATA_SERVER_DETECTION = UQ.HEADERS = UQ.HEADER_VALUE = UQ.HEADER_NAME = UQ.SECONDARY_HOST_ADDRESS = UQ.HOST_ADDRESS = UQ.BASE_PATH = void 0;
    UQ.instance = mA8;
    UQ.project = dA8;
    UQ.universe = cA8;
    UQ.bulk = lA8;
    UQ.isAvailable = iA8;
    UQ.resetIsAvailableCache = nA8;
    UQ.getGCPResidency = Iw0;
    UQ.setGCPResidency = YwB;
    UQ.requestTimeout = WwB;
    var Gw0 = N$(),
        bA8 = cUB(),
        fA8 = Bw0(),
        hA8 = FwB();
    UQ.BASE_PATH = "/computeMetadata/v1";
    UQ.HOST_ADDRESS = "http://169.254.169.254";
    UQ.SECONDARY_HOST_ADDRESS = "http://metadata.google.internal.";
    UQ.HEADER_NAME = "Metadata-Flavor";
    UQ.HEADER_VALUE = "Google";
    UQ.HEADERS = Object.freeze({
        [UQ.HEADER_NAME]: UQ.HEADER_VALUE
    });
    var IwB = hA8.log("gcp metadata");
    UQ.METADATA_SERVER_DETECTION = Object.freeze({
        "assume-present": "don't try to ping the metadata server, but assume it's present",
        none: "don't try to ping the metadata server, but don't try to use it either",
        "bios-only": "treat the result of a BIOS probe as canonical (don't fall back to pinging)",
        "ping-only": "skip the BIOS probe, and go straight to pinging"
    });

    function Fw0(A) {
        if (!A) A = process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST || UQ.HOST_ADDRESS;
        if (!/^https?:\/\//.test(A)) A = `http://${A}`;
        return new URL(UQ.BASE_PATH, A).href
    }

    function gA8(A) {
        Object.keys(A).forEach((B) => {
            switch (B) {
                case "params":
                case "property":
                case "headers":
                    break;
                case "qs":
                    throw new Error("'qs' is not a valid configuration option. Please use 'params' instead.");
                default:
                    throw new Error(`'${B}' is not a valid configuration option.`)
            }
        })
    }
    async function vD1(A, B = {}, Q = 3, Z = !1) {
        let D = "",
            G = {},
            F = {};
        if (typeof A === "object") {
            let J = A;
            D = J.metadataKey, G = J.params || G, F = J.headers || F, Q = J.noResponseRetries || Q, Z = J.fastFail || Z
        } else D = A;
        if (typeof B === "string") D += `/${B}`;
        else {
            if (gA8(B), B.property) D += `/${B.property}`;
            F = B.headers || F, G = B.params || G
        }
        let I = Z ? uA8 : Gw0.request,
            Y = {
                url: `${Fw0()}/${D}`,
                headers: {
                    ...UQ.HEADERS,
                    ...F
                },
                retryConfig: {
                    noResponseRetries: Q
                },
                params: G,
                responseType: "text",
                timeout: WwB()
            };
        IwB.info("instance request %j", Y);
        let W = await I(Y);
        if (IwB.info("instance metadata is %s", W.data), W.headers[UQ.HEADER_NAME.toLowerCase()] !== UQ.HEADER_VALUE) throw new Error(`Invalid response from metadata service: incorrect ${UQ.HEADER_NAME} header. Expected '${UQ.HEADER_VALUE}', got ${W.headers[UQ.HEADER_NAME.toLowerCase()]?`'${W.headers[UQ.HEADER_NAME.toLowerCase()]}'`:"no header"}`);
        if (typeof W.data === "string") try {
            return bA8.parse(W.data)
        } catch (J) {}
        return W.data
    }
    async function uA8(A) {
        var B;
        let Q = {
                ...A,
                url: (B = A.url) === null || B === void 0 ? void 0 : B.toString().replace(Fw0(), Fw0(UQ.SECONDARY_HOST_ADDRESS))
            },
            Z = !1,
            D = Gw0.request(A).then((F) => {
                return Z = !0, F
            }).catch((F) => {
                if (Z) return G;
                else throw Z = !0, F
            }),
            G = Gw0.request(Q).then((F) => {
                return Z = !0, F
            }).catch((F) => {
                if (Z) return D;
                else throw Z = !0, F
            });
        return Promise.race([D, G])
    }

    function mA8(A) {
        return vD1("instance", A)
    }

    function dA8(A) {
        return vD1("project", A)
    }

    function cA8(A) {
        return vD1("universe", A)
    }
    async function lA8(A) {
        let B = {};
        return await Promise.all(A.map((Q) => {
            return (async () => {
                let Z = await vD1(Q),
                    D = Q.metadataKey;
                B[D] = Z
            })()
        })), B
    }

    function pA8() {
        return process.env.DETECT_GCP_RETRIES ? Number(process.env.DETECT_GCP_RETRIES) : 0
    }
    var yx1;
    async function iA8() {
        if (process.env.METADATA_SERVER_DETECTION) {
            let A = process.env.METADATA_SERVER_DETECTION.trim().toLocaleLowerCase();
            if (!(A in UQ.METADATA_SERVER_DETECTION)) throw new RangeError(`Unknown \`METADATA_SERVER_DETECTION\` env variable. Got \`${A}\`, but it should be \`${Object.keys(UQ.METADATA_SERVER_DETECTION).join("`, `")}\`, or unset`);
            switch (A) {
                case "assume-present":
                    return !0;
                case "none":
                    return !1;
                case "bios-only":
                    return Iw0();
                case "ping-only":
            }
        }
        try {
            if (yx1 === void 0) yx1 = vD1("instance", void 0, pA8(), !(process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST));
            return await yx1, !0
        } catch (A) {
            let B = A;
            if (process.env.DEBUG_AUTH) console.info(B);
            if (B.type === "request-timeout") return !1;
            if (B.response && B.response.status === 404) return !1;
            else {
                if (!(B.response && B.response.status === 404) && (!B.code || !["EHOSTDOWN", "EHOSTUNREACH", "ENETUNREACH", "ENOENT", "ENOTFOUND", "ECONNREFUSED"].includes(B.code))) {
                    let Q = "UNKNOWN";
                    if (B.code) Q = B.code;
                    process.emitWarning(`received unexpected error = ${B.message} code = ${Q}`, "MetadataLookupWarning")
                }
                return !1
            }
        }
    }

    function nA8() {
        yx1 = void 0
    }
    UQ.gcpResidencyCache = null;

    function Iw0() {
        if (UQ.gcpResidencyCache === null) YwB();
        return UQ.gcpResidencyCache
    }

    function YwB(A = null) {
        UQ.gcpResidencyCache = A !== null ? A : fA8.detectGCPResidency()
    }

    function WwB() {
        return Iw0() ? 0 : 3000
    }
    vA8(Bw0(), UQ)
});