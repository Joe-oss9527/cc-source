var ym = E((we5, b5B) => {
    b5B.exports = {
        copy: Oy6,
        checkDataType: QH0,
        checkDataTypes: Ty6,
        coerceToTypes: Py6,
        toHash: DH0,
        getProperty: GH0,
        escapeQuotes: FH0,
        equal: Oy1(),
        ucs2length: _5B(),
        varOccurences: yy6,
        varReplace: ky6,
        schemaHasRules: _y6,
        schemaHasRulesExcept: xy6,
        schemaUnknownRules: vy6,
        toQuotedString: ZH0,
        getPathExpr: by6,
        getPath: fy6,
        getData: uy6,
        unescapeFragment: my6,
        unescapeJsonPointer: YH0,
        escapeFragment: dy6,
        escapeJsonPointer: IH0
    };

    function Oy6(A, B) {
        B = B || {};
        for (var Q in A) B[Q] = A[Q];
        return B
    }

    function QH0(A, B, Q, Z) {
        var D = Z ? " !== " : " === ",
            G = Z ? " || " : " && ",
            F = Z ? "!" : "",
            I = Z ? "" : "!";
        switch (A) {
            case "null":
                return B + D + "null";
            case "array":
                return F + "Array.isArray(" + B + ")";
            case "object":
                return "(" + F + B + G + "typeof " + B + D + '"object"' + G + I + "Array.isArray(" + B + "))";
            case "integer":
                return "(typeof " + B + D + '"number"' + G + I + "(" + B + " % 1)" + G + B + D + B + (Q ? G + F + "isFinite(" + B + ")" : "") + ")";
            case "number":
                return "(typeof " + B + D + '"' + A + '"' + (Q ? G + F + "isFinite(" + B + ")" : "") + ")";
            default:
                return "typeof " + B + D + '"' + A + '"'
        }
    }

    function Ty6(A, B, Q) {
        switch (A.length) {
            case 1:
                return QH0(A[0], B, Q, !0);
            default:
                var Z = "",
                    D = DH0(A);
                if (D.array && D.object) Z = D.null ? "(" : "(!" + B + " || ", Z += "typeof " + B + ' !== "object")', delete D.null, delete D.array, delete D.object;
                if (D.number) delete D.integer;
                for (var G in D) Z += (Z ? " && " : "") + QH0(G, B, Q, !0);
                return Z
        }
    }
    var x5B = DH0(["string", "number", "integer", "boolean", "null"]);

    function Py6(A, B) {
        if (Array.isArray(B)) {
            var Q = [];
            for (var Z = 0; Z < B.length; Z++) {
                var D = B[Z];
                if (x5B[D]) Q[Q.length] = D;
                else if (A === "array" && D === "array") Q[Q.length] = D
            }
            if (Q.length) return Q
        } else if (x5B[B]) return [B];
        else if (A === "array" && B === "array") return ["array"]
    }

    function DH0(A) {
        var B = {};
        for (var Q = 0; Q < A.length; Q++) B[A[Q]] = !0;
        return B
    }
    var Sy6 = /^[a-z$_][a-z$_0-9]*$/i,
        jy6 = /'|\\/g;

    function GH0(A) {
        return typeof A == "number" ? "[" + A + "]" : Sy6.test(A) ? "." + A : "['" + FH0(A) + "']"
    }

    function FH0(A) {
        return A.replace(jy6, "\\$&").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\f/g, "\\f").replace(/\t/g, "\\t")
    }

    function yy6(A, B) {
        B += "[^0-9]";
        var Q = A.match(new RegExp(B, "g"));
        return Q ? Q.length : 0
    }

    function ky6(A, B, Q) {
        return B += "([^0-9])", Q = Q.replace(/\$/g, "$$$$"), A.replace(new RegExp(B, "g"), Q + "$1")
    }

    function _y6(A, B) {
        if (typeof A == "boolean") return !A;
        for (var Q in A)
            if (B[Q]) return !0
    }

    function xy6(A, B, Q) {
        if (typeof A == "boolean") return !A && Q != "not";
        for (var Z in A)
            if (Z != Q && B[Z]) return !0
    }

    function vy6(A, B) {
        if (typeof A == "boolean") return;
        for (var Q in A)
            if (!B[Q]) return Q
    }

    function ZH0(A) {
        return "'" + FH0(A) + "'"
    }

    function by6(A, B, Q, Z) {
        var D = Q ? "'/' + " + B + (Z ? "" : ".replace(/~/g, '~0').replace(/\\//g, '~1')") : Z ? "'[' + " + B + " + ']'" : "'[\\'' + " + B + " + '\\']'";
        return v5B(A, D)
    }

    function fy6(A, B, Q) {
        var Z = Q ? ZH0("/" + IH0(B)) : ZH0(GH0(B));
        return v5B(A, Z)
    }
    var hy6 = /^\/(?:[^~]|~0|~1)*$/,
        gy6 = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;

    function uy6(A, B, Q) {
        var Z, D, G, F;
        if (A === "") return "rootData";
        if (A[0] == "/") {
            if (!hy6.test(A)) throw new Error("Invalid JSON-pointer: " + A);
            D = A, G = "rootData"
        } else {
            if (F = A.match(gy6), !F) throw new Error("Invalid JSON-pointer: " + A);
            if (Z = +F[1], D = F[2], D == "#") {
                if (Z >= B) throw new Error("Cannot access property/index " + Z + " levels up, current level is " + B);
                return Q[B - Z]
            }
            if (Z > B) throw new Error("Cannot access data " + Z + " levels up, current level is " + B);
            if (G = "data" + (B - Z || ""), !D) return G
        }
        var I = G,
            Y = D.split("/");
        for (var W = 0; W < Y.length; W++) {
            var J = Y[W];
            if (J) G += GH0(YH0(J)), I += " && " + G
        }
        return I
    }

    function v5B(A, B) {
        if (A == '""') return B;
        return (A + " + " + B).replace(/([^\\])' \+ '/g, "$1")
    }

    function my6(A) {
        return YH0(decodeURIComponent(A))
    }

    function dy6(A) {
        return encodeURIComponent(IH0(A))
    }

    function IH0(A) {
        return A.replace(/~/g, "~0").replace(/\//g, "~1")
    }

    function YH0(A) {
        return A.replace(/~1/g, "/").replace(/~0/g, "~")
    }
});