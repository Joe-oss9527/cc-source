var ILA = E(($V) => {
    var aNQ = $V && $V.__createBinding || (Object.create ? function(A, B, Q, Z) {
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
        sNQ = $V && $V.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        GLA = $V && $V.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var B = {};
            if (A != null) {
                for (var Q in A)
                    if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) aNQ(B, A, Q)
            }
            return sNQ(B, A), B
        };
    Object.defineProperty($V, "__esModule", {
        value: !0
    });
    $V.req = $V.json = $V.toBuffer = void 0;
    var rNQ = GLA(W1("http")),
        oNQ = GLA(W1("https"));
    async function FLA(A) {
        let B = 0,
            Q = [];
        for await (let Z of A) B += Z.length, Q.push(Z);
        return Buffer.concat(Q, B)
    }
    $V.toBuffer = FLA;
    async function tNQ(A) {
        let Q = (await FLA(A)).toString("utf8");
        try {
            return JSON.parse(Q)
        } catch (Z) {
            let D = Z;
            throw D.message += ` (input: ${Q})`, D
        }
    }
    $V.json = tNQ;

    function eNQ(A, B = {}) {
        let Z = ((typeof A === "string" ? A : A.href).startsWith("https:") ? oNQ : rNQ).request(A, B),
            D = new Promise((G, F) => {
                Z.once("response", G).once("error", F).end()
            });
        return Z.then = D.then.bind(D), Z
    }
    $V.req = eNQ
});