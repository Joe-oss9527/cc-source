var nT1 = E((lp2) => {
    Object.defineProperty(lp2, "__esModule", {
        value: !0
    });
    lp2.toAnyValue = lp2.toKeyValue = lp2.toAttributes = lp2.createInstrumentationScope = lp2.createResource = void 0;

    function sI6(A) {
        return {
            attributes: cp2(A.attributes),
            droppedAttributesCount: 0
        }
    }
    lp2.createResource = sI6;

    function rI6(A) {
        return {
            name: A.name,
            version: A.version
        }
    }
    lp2.createInstrumentationScope = rI6;

    function cp2(A) {
        return Object.keys(A).map((B) => SW0(B, A[B]))
    }
    lp2.toAttributes = cp2;

    function SW0(A, B) {
        return {
            key: A,
            value: jW0(B)
        }
    }
    lp2.toKeyValue = SW0;

    function jW0(A) {
        let B = typeof A;
        if (B === "string") return {
            stringValue: A
        };
        if (B === "number") {
            if (!Number.isInteger(A)) return {
                doubleValue: A
            };
            return {
                intValue: A
            }
        }
        if (B === "boolean") return {
            boolValue: A
        };
        if (A instanceof Uint8Array) return {
            bytesValue: A
        };
        if (Array.isArray(A)) return {
            arrayValue: {
                values: A.map(jW0)
            }
        };
        if (B === "object" && A != null) return {
            kvlistValue: {
                values: Object.entries(A).map(([Q, Z]) => SW0(Q, Z))
            }
        };
        return {}
    }
    lp2.toAnyValue = jW0
});