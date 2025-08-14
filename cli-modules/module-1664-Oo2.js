var Oo2 = E((Mo2) => {
    Object.defineProperty(Mo2, "__esModule", {
        value: !0
    });
    Mo2.loadFileDescriptorSetFromObject = Mo2.loadFileDescriptorSetFromBuffer = Mo2.fromJSON = Mo2.loadSync = Mo2.load = Mo2.IdempotencyLevel = Mo2.isAnyExtension = Mo2.Long = void 0;
    var SH6 = rs2(),
        XM = vP1(),
        GX0 = Fo2(),
        FX0 = Ho2(),
        jH6 = zo2();
    Mo2.Long = jH6;

    function yH6(A) {
        return "@type" in A && typeof A["@type"] === "string"
    }
    Mo2.isAnyExtension = yH6;
    var $o2;
    (function(A) {
        A.IDEMPOTENCY_UNKNOWN = "IDEMPOTENCY_UNKNOWN", A.NO_SIDE_EFFECTS = "NO_SIDE_EFFECTS", A.IDEMPOTENT = "IDEMPOTENT"
    })($o2 = Mo2.IdempotencyLevel || (Mo2.IdempotencyLevel = {}));
    var qo2 = {
        longs: String,
        enums: String,
        bytes: String,
        defaults: !0,
        oneofs: !0,
        json: !0
    };

    function kH6(A, B) {
        if (A === "") return B;
        else return A + "." + B
    }

    function _H6(A) {
        return A instanceof XM.Service || A instanceof XM.Type || A instanceof XM.Enum
    }

    function xH6(A) {
        return A instanceof XM.Namespace || A instanceof XM.Root
    }

    function No2(A, B) {
        let Q = kH6(B, A.name);
        if (_H6(A)) return [
            [Q, A]
        ];
        else if (xH6(A) && typeof A.nested !== "undefined") return Object.keys(A.nested).map((Z) => {
            return No2(A.nested[Z], Q)
        }).reduce((Z, D) => Z.concat(D), []);
        return []
    }

    function Eo2(A, B) {
        return function Q(Z) {
            return A.toObject(A.decode(Z), B)
        }
    }

    function Uo2(A) {
        return function B(Q) {
            if (Array.isArray(Q)) throw new Error(`Failed to serialize message: expected object with ${A.name} structure, got array instead`);
            let Z = A.fromObject(Q);
            return A.encode(Z).finish()
        }
    }

    function vH6(A) {
        return (A || []).reduce((B, Q) => {
            for (let [Z, D] of Object.entries(Q)) switch (Z) {
                case "uninterpreted_option":
                    B.uninterpreted_option.push(Q.uninterpreted_option);
                    break;
                default:
                    B[Z] = D
            }
            return B
        }, {
            deprecated: !1,
            idempotency_level: $o2.IDEMPOTENCY_UNKNOWN,
            uninterpreted_option: []
        })
    }

    function bH6(A, B, Q, Z) {
        let {
            resolvedRequestType: D,
            resolvedResponseType: G
        } = A;
        return {
            path: "/" + B + "/" + A.name,
            requestStream: !!A.requestStream,
            responseStream: !!A.responseStream,
            requestSerialize: Uo2(D),
            requestDeserialize: Eo2(D, Q),
            responseSerialize: Uo2(G),
            responseDeserialize: Eo2(G, Q),
            originalName: SH6(A.name),
            requestType: DX0(D, Z),
            responseType: DX0(G, Z),
            options: vH6(A.parsedOptions)
        }
    }

    function fH6(A, B, Q, Z) {
        let D = {};
        for (let G of A.methodsArray) D[G.name] = bH6(G, B, Q, Z);
        return D
    }

    function DX0(A, B) {
        let Q = A.toDescriptor("proto3");
        return {
            format: "Protocol Buffer 3 DescriptorProto",
            type: Q.$type.toObject(Q, qo2),
            fileDescriptorProtos: B
        }
    }

    function hH6(A, B) {
        let Q = A.toDescriptor("proto3");
        return {
            format: "Protocol Buffer 3 EnumDescriptorProto",
            type: Q.$type.toObject(Q, qo2),
            fileDescriptorProtos: B
        }
    }

    function gH6(A, B, Q, Z) {
        if (A instanceof XM.Service) return fH6(A, B, Q, Z);
        else if (A instanceof XM.Type) return DX0(A, Z);
        else if (A instanceof XM.Enum) return hH6(A, Z);
        else throw new Error("Type mismatch in reflection object handling")
    }

    function hP1(A, B) {
        let Q = {};
        A.resolveAll();
        let D = A.toDescriptor("proto3").file.map((G) => Buffer.from(GX0.FileDescriptorProto.encode(G).finish()));
        for (let [G, F] of No2(A, "")) Q[G] = gH6(F, G, B, D);
        return Q
    }

    function Lo2(A, B) {
        B = B || {};
        let Q = XM.Root.fromDescriptor(A);
        return Q.resolveAll(), hP1(Q, B)
    }

    function uH6(A, B) {
        return FX0.loadProtosWithOptions(A, B).then((Q) => {
            return hP1(Q, B)
        })
    }
    Mo2.load = uH6;

    function mH6(A, B) {
        let Q = FX0.loadProtosWithOptionsSync(A, B);
        return hP1(Q, B)
    }
    Mo2.loadSync = mH6;

    function dH6(A, B) {
        B = B || {};
        let Q = XM.Root.fromJSON(A);
        return Q.resolveAll(), hP1(Q, B)
    }
    Mo2.fromJSON = dH6;

    function cH6(A, B) {
        let Q = GX0.FileDescriptorSet.decode(A);
        return Lo2(Q, B)
    }
    Mo2.loadFileDescriptorSetFromBuffer = cH6;

    function lH6(A, B) {
        let Q = GX0.FileDescriptorSet.fromObject(A);
        return Lo2(Q, B)
    }
    Mo2.loadFileDescriptorSetFromObject = lH6;
    FX0.addCommonProtos()
});