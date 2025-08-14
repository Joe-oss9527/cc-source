var or2 = E((gm5, rr2) => {
    rr2.exports = RP;
    RP.filename = null;
    RP.defaults = {
        keepCase: !1
    };
    var rC6 = tJ0(),
        ir2 = yP1(),
        nr2 = PP1(),
        ar2 = Jx(),
        oC6 = NP1(),
        sr2 = Rt(),
        tC6 = F$(),
        eC6 = MP1(),
        AH6 = LP1(),
        eJ0 = Ym(),
        AX0 = qI(),
        BH6 = /^[1-9][0-9]*$/,
        QH6 = /^-?[1-9][0-9]*$/,
        ZH6 = /^0[x][0-9a-fA-F]+$/,
        DH6 = /^-?0[x][0-9a-fA-F]+$/,
        GH6 = /^0[0-7]+$/,
        FH6 = /^-?0[0-7]+$/,
        IH6 = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/,
        WM = /^[a-zA-Z_][a-zA-Z_0-9]*$/,
        JM = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/,
        YH6 = /^(?:\.[a-zA-Z_][a-zA-Z_0-9]*)+$/;

    function RP(A, B, Q) {
        if (!(B instanceof ir2)) Q = B, B = new ir2;
        if (!Q) Q = RP.defaults;
        var Z = Q.preferTrailingComment || !1,
            D = rC6(A, Q.alternateCommentMode || !1),
            G = D.next,
            F = D.push,
            I = D.peek,
            Y = D.skip,
            W = D.cmnt,
            J = !0,
            X, V, K, C, H = !1,
            z = B,
            $ = Q.keepCase ? function(t) {
                return t
            } : AX0.camelCase;

        function L(t, B1, I1) {
            var E1 = RP.filename;
            if (!I1) RP.filename = null;
            return Error("illegal " + (B1 || "token") + " '" + t + "' (" + (E1 ? E1 + ", " : "") + "line " + D.line + ")")
        }

        function N() {
            var t = [],
                B1;
            do {
                if ((B1 = G()) !== '"' && B1 !== "'") throw L(B1);
                t.push(G()), Y(B1), B1 = I()
            } while (B1 === '"' || B1 === "'");
            return t.join("")
        }

        function R(t) {
            var B1 = G();
            switch (B1) {
                case "'":
                case '"':
                    return F(B1), N();
                case "true":
                case "TRUE":
                    return !0;
                case "false":
                case "FALSE":
                    return !1
            }
            try {
                return P(B1, !0)
            } catch (I1) {
                if (t && JM.test(B1)) return B1;
                throw L(B1, "value")
            }
        }

        function O(t, B1) {
            var I1, E1;
            do
                if (B1 && ((I1 = I()) === '"' || I1 === "'")) t.push(N());
                else t.push([E1 = j(G()), Y("to", !0) ? j(G()) : E1]); while (Y(",", !0));
            var T1 = {
                options: void 0
            };
            T1.setOption = function(Q1, v1) {
                if (this.options === void 0) this.options = {};
                this.options[Q1] = v1
            }, a(T1, function Q1(v1) {
                if (v1 === "option") F0(T1, v1), Y(";");
                else throw L(v1)
            }, function Q1() {
                q1(T1)
            })
        }

        function P(t, B1) {
            var I1 = 1;
            if (t.charAt(0) === "-") I1 = -1, t = t.substring(1);
            switch (t) {
                case "inf":
                case "INF":
                case "Inf":
                    return I1 * (1 / 0);
                case "nan":
                case "NAN":
                case "Nan":
                case "NaN":
                    return NaN;
                case "0":
                    return 0
            }
            if (BH6.test(t)) return I1 * parseInt(t, 10);
            if (ZH6.test(t)) return I1 * parseInt(t, 16);
            if (GH6.test(t)) return I1 * parseInt(t, 8);
            if (IH6.test(t)) return I1 * parseFloat(t);
            throw L(t, "number", B1)
        }

        function j(t, B1) {
            switch (t) {
                case "max":
                case "MAX":
                case "Max":
                    return 536870911;
                case "0":
                    return 0
            }
            if (!B1 && t.charAt(0) === "-") throw L(t, "id");
            if (QH6.test(t)) return parseInt(t, 10);
            if (DH6.test(t)) return parseInt(t, 16);
            if (FH6.test(t)) return parseInt(t, 8);
            throw L(t, "id")
        }

        function b() {
            if (X !== void 0) throw L("package");
            if (X = G(), !JM.test(X)) throw L(X, "name");
            z = z.define(X), Y(";")
        }

        function y() {
            var t = I(),
                B1;
            switch (t) {
                case "weak":
                    B1 = K || (K = []), G();
                    break;
                case "public":
                    G();
                default:
                    B1 = V || (V = []);
                    break
            }
            t = N(), Y(";"), B1.push(t)
        }

        function c() {
            if (Y("="), C = N(), H = C === "proto3", !H && C !== "proto2") throw L(C, "syntax");
            B.setOption("syntax", C), Y(";")
        }

        function h(t, B1) {
            switch (B1) {
                case "option":
                    return F0(t, B1), Y(";"), !0;
                case "message":
                    return n(t, B1), !0;
                case "enum":
                    return y1(t, B1), !0;
                case "service":
                    return O1(t, B1), !0;
                case "extend":
                    return I0(t, B1), !0
            }
            return !1
        }

        function a(t, B1, I1) {
            var E1 = D.line;
            if (t) {
                if (typeof t.comment !== "string") t.comment = W();
                t.filename = RP.filename
            }
            if (Y("{", !0)) {
                var T1;
                while ((T1 = G()) !== "}") B1(T1);
                Y(";", !0)
            } else {
                if (I1) I1();
                if (Y(";"), t && (typeof t.comment !== "string" || Z)) t.comment = W(E1) || t.comment
            }
        }

        function n(t, B1) {
            if (!WM.test(B1 = G())) throw L(B1, "type name");
            var I1 = new nr2(B1);
            a(I1, function E1(T1) {
                if (h(I1, T1)) return;
                switch (T1) {
                    case "map":
                        z1(I1, T1);
                        break;
                    case "required":
                    case "repeated":
                        k(I1, T1);
                        break;
                    case "optional":
                        if (H) k(I1, "proto3_optional");
                        else k(I1, "optional");
                        break;
                    case "oneof":
                        K1(I1, T1);
                        break;
                    case "extensions":
                        O(I1.extensions || (I1.extensions = []));
                        break;
                    case "reserved":
                        O(I1.reserved || (I1.reserved = []), !0);
                        break;
                    default:
                        if (!H || !JM.test(T1)) throw L(T1);
                        F(T1), k(I1, "optional");
                        break
                }
            }), t.add(I1)
        }

        function k(t, B1, I1) {
            var E1 = G();
            if (E1 === "group") {
                e(t, B1);
                return
            }
            while (E1.endsWith(".") || I().startsWith(".")) E1 += G();
            if (!JM.test(E1)) throw L(E1, "type");
            var T1 = G();
            if (!WM.test(T1)) throw L(T1, "name");
            T1 = $(T1), Y("=");
            var Q1 = new ar2(T1, j(G()), E1, B1, I1);
            if (a(Q1, function c1(n1) {
                    if (n1 === "option") F0(Q1, n1), Y(";");
                    else throw L(n1)
                }, function c1() {
                    q1(Q1)
                }), B1 === "proto3_optional") {
                var v1 = new sr2("_" + T1);
                Q1.setOption("proto3_optional", !0), v1.add(Q1), t.add(v1)
            } else t.add(Q1);
            if (!H && Q1.repeated && (eJ0.packed[E1] !== void 0 || eJ0.basic[E1] === void 0)) Q1.setOption("packed", !1, !0)
        }

        function e(t, B1) {
            var I1 = G();
            if (!WM.test(I1)) throw L(I1, "name");
            var E1 = AX0.lcFirst(I1);
            if (I1 === E1) I1 = AX0.ucFirst(I1);
            Y("=");
            var T1 = j(G()),
                Q1 = new nr2(I1);
            Q1.group = !0;
            var v1 = new ar2(E1, T1, I1, B1);
            v1.filename = RP.filename, a(Q1, function c1(n1) {
                switch (n1) {
                    case "option":
                        F0(Q1, n1), Y(";");
                        break;
                    case "required":
                    case "repeated":
                        k(Q1, n1);
                        break;
                    case "optional":
                        if (H) k(Q1, "proto3_optional");
                        else k(Q1, "optional");
                        break;
                    case "message":
                        n(Q1, n1);
                        break;
                    case "enum":
                        y1(Q1, n1);
                        break;
                    default:
                        throw L(n1)
                }
            }), t.add(Q1).add(v1)
        }

        function z1(t) {
            Y("<");
            var B1 = G();
            if (eJ0.mapKey[B1] === void 0) throw L(B1, "type");
            Y(",");
            var I1 = G();
            if (!JM.test(I1)) throw L(I1, "type");
            Y(">");
            var E1 = G();
            if (!WM.test(E1)) throw L(E1, "name");
            Y("=");
            var T1 = new oC6($(E1), j(G()), B1, I1);
            a(T1, function Q1(v1) {
                if (v1 === "option") F0(T1, v1), Y(";");
                else throw L(v1)
            }, function Q1() {
                q1(T1)
            }), t.add(T1)
        }

        function K1(t, B1) {
            if (!WM.test(B1 = G())) throw L(B1, "name");
            var I1 = new sr2($(B1));
            a(I1, function E1(T1) {
                if (T1 === "option") F0(I1, T1), Y(";");
                else F(T1), k(I1, "optional")
            }), t.add(I1)
        }

        function y1(t, B1) {
            if (!WM.test(B1 = G())) throw L(B1, "name");
            var I1 = new tC6(B1);
            a(I1, function E1(T1) {
                switch (T1) {
                    case "option":
                        F0(I1, T1), Y(";");
                        break;
                    case "reserved":
                        O(I1.reserved || (I1.reserved = []), !0);
                        break;
                    default:
                        J0(I1, T1)
                }
            }), t.add(I1)
        }

        function J0(t, B1) {
            if (!WM.test(B1)) throw L(B1, "name");
            Y("=");
            var I1 = j(G(), !0),
                E1 = {
                    options: void 0
                };
            E1.setOption = function(T1, Q1) {
                if (this.options === void 0) this.options = {};
                this.options[T1] = Q1
            }, a(E1, function T1(Q1) {
                if (Q1 === "option") F0(E1, Q1), Y(";");
                else throw L(Q1)
            }, function T1() {
                q1(E1)
            }), t.add(B1, I1, E1.comment, E1.options)
        }

        function F0(t, B1) {
            var I1 = Y("(", !0);
            if (!JM.test(B1 = G())) throw L(B1, "name");
            var E1 = B1,
                T1 = E1,
                Q1;
            if (I1) {
                if (Y(")"), E1 = "(" + E1 + ")", T1 = E1, B1 = I(), YH6.test(B1)) Q1 = B1.slice(1), E1 += B1, G()
            }
            Y("=");
            var v1 = d1(t, E1);
            Z1(t, T1, v1, Q1)
        }

        function d1(t, B1) {
            if (Y("{", !0)) {
                var I1 = {};
                while (!Y("}", !0)) {
                    if (!WM.test(B0 = G())) throw L(B0, "name");
                    if (B0 === null) throw L(B0, "end of input");
                    var E1, T1 = B0;
                    if (Y(":", !0), I() === "{") E1 = d1(t, B1 + "." + B0);
                    else if (I() === "[") {
                        E1 = [];
                        var Q1;
                        if (Y("[", !0)) {
                            do Q1 = R(!0), E1.push(Q1); while (Y(",", !0));
                            if (Y("]"), typeof Q1 !== "undefined") H1(t, B1 + "." + B0, Q1)
                        }
                    } else E1 = R(!0), H1(t, B1 + "." + B0, E1);
                    var v1 = I1[T1];
                    if (v1) E1 = [].concat(v1).concat(E1);
                    I1[T1] = E1, Y(",", !0), Y(";", !0)
                }
                return I1
            }
            var c1 = R(!0);
            return H1(t, B1, c1), c1
        }

        function H1(t, B1, I1) {
            if (t.setOption) t.setOption(B1, I1)
        }

        function Z1(t, B1, I1, E1) {
            if (t.setParsedOption) t.setParsedOption(B1, I1, E1)
        }

        function q1(t) {
            if (Y("[", !0)) {
                do F0(t, "option"); while (Y(",", !0));
                Y("]")
            }
            return t
        }

        function O1(t, B1) {
            if (!WM.test(B1 = G())) throw L(B1, "service name");
            var I1 = new eC6(B1);
            a(I1, function E1(T1) {
                if (h(I1, T1)) return;
                if (T1 === "rpc") Q0(I1, T1);
                else throw L(T1)
            }), t.add(I1)
        }

        function Q0(t, B1) {
            var I1 = W(),
                E1 = B1;
            if (!WM.test(B1 = G())) throw L(B1, "name");
            var T1 = B1,
                Q1, v1, c1, n1;
            if (Y("("), Y("stream", !0)) v1 = !0;
            if (!JM.test(B1 = G())) throw L(B1);
            if (Q1 = B1, Y(")"), Y("returns"), Y("("), Y("stream", !0)) n1 = !0;
            if (!JM.test(B1 = G())) throw L(B1);
            c1 = B1, Y(")");
            var X0 = new AH6(T1, E1, Q1, c1, v1, n1);
            X0.comment = I1, a(X0, function K0(M0) {
                if (M0 === "option") F0(X0, M0), Y(";");
                else throw L(M0)
            }), t.add(X0)
        }

        function I0(t, B1) {
            if (!JM.test(B1 = G())) throw L(B1, "reference");
            var I1 = B1;
            a(null, function E1(T1) {
                switch (T1) {
                    case "required":
                    case "repeated":
                        k(t, T1, I1);
                        break;
                    case "optional":
                        if (H) k(t, "proto3_optional", I1);
                        else k(t, "optional", I1);
                        break;
                    default:
                        if (!H || !JM.test(T1)) throw L(T1);
                        F(T1), k(t, "optional", I1);
                        break
                }
            })
        }
        var B0;
        while ((B0 = G()) !== null) switch (B0) {
            case "package":
                if (!J) throw L(B0);
                b();
                break;
            case "import":
                if (!J) throw L(B0);
                y();
                break;
            case "syntax":
                if (!J) throw L(B0);
                c();
                break;
            case "option":
                F0(z, B0), Y(";");
                break;
            default:
                if (h(z, B0)) {
                    J = !1;
                    continue
                }
                throw L(B0)
        }
        return RP.filename = null, {
            package: X,
            imports: V,
            weakImports: K,
            syntax: C,
            root: B
        }
    }
});