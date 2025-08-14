var dN0 = E((pI8) => {
    var gv = $b1();

    function bI8(A) {
        var B = gv.spaceIndex(A),
            Q;
        if (B === -1) Q = A.slice(1, -1);
        else Q = A.slice(1, B + 1);
        if (Q = gv.trim(Q).toLowerCase(), Q.slice(0, 1) === "/") Q = Q.slice(1);
        if (Q.slice(-1) === "/") Q = Q.slice(0, -1);
        return Q
    }

    function fI8(A) {
        return A.slice(0, 2) === "</"
    }

    function hI8(A, B, Q) {
        var Z = "",
            D = 0,
            G = !1,
            F = !1,
            I = 0,
            Y = A.length,
            W = "",
            J = "";
        A: for (I = 0; I < Y; I++) {
            var X = A.charAt(I);
            if (G === !1) {
                if (X === "<") {
                    G = I;
                    continue
                }
            } else if (F === !1) {
                if (X === "<") {
                    Z += Q(A.slice(D, I)), G = I, D = I;
                    continue
                }
                if (X === ">" || I === Y - 1) {
                    Z += Q(A.slice(D, G)), J = A.slice(G, I + 1), W = bI8(J), Z += B(G, Z.length, W, J, fI8(J)), D = I + 1, G = !1;
                    continue
                }
                if (X === '"' || X === "'") {
                    var V = 1,
                        K = A.charAt(I - V);
                    while (K.trim() === "" || K === "=") {
                        if (K === "=") {
                            F = X;
                            continue A
                        }
                        K = A.charAt(I - ++V)
                    }
                }
            } else if (X === F) {
                F = !1;
                continue
            }
        }
        if (D < Y) Z += Q(A.substr(D));
        return Z
    }
    var gI8 = /[^a-zA-Z0-9\\_:.-]/gim;

    function uI8(A, B) {
        var Q = 0,
            Z = 0,
            D = [],
            G = !1,
            F = A.length;

        function I(V, K) {
            if (V = gv.trim(V), V = V.replace(gI8, "").toLowerCase(), V.length < 1) return;
            var C = B(V, K || "");
            if (C) D.push(C)
        }
        for (var Y = 0; Y < F; Y++) {
            var W = A.charAt(Y),
                J, X;
            if (G === !1 && W === "=") {
                G = A.slice(Q, Y), Q = Y + 1, Z = A.charAt(Q) === '"' || A.charAt(Q) === "'" ? Q : dI8(A, Y + 1);
                continue
            }
            if (G !== !1) {
                if (Y === Z)
                    if (X = A.indexOf(W, Y + 1), X === -1) break;
                    else {
                        J = gv.trim(A.slice(Z + 1, X)), I(G, J), G = !1, Y = X, Q = Y + 1;
                        continue
                    }
            }
            if (/\s|\n|\t/.test(W))
                if (A = A.replace(/\s|\n|\t/g, " "), G === !1)
                    if (X = mI8(A, Y), X === -1) {
                        J = gv.trim(A.slice(Q, Y)), I(J), G = !1, Q = Y + 1;
                        continue
                    } else {
                        Y = X - 1;
                        continue
                    }
            else if (X = cI8(A, Y - 1), X === -1) {
                J = gv.trim(A.slice(Q, Y)), J = VSB(J), I(G, J), G = !1, Q = Y + 1;
                continue
            } else continue
        }
        if (Q < A.length)
            if (G === !1) I(A.slice(Q));
            else I(G, VSB(gv.trim(A.slice(Q))));
        return gv.trim(D.join(" "))
    }

    function mI8(A, B) {
        for (; B < A.length; B++) {
            var Q = A[B];
            if (Q === " ") continue;
            if (Q === "=") return B;
            return -1
        }
    }

    function dI8(A, B) {
        for (; B < A.length; B++) {
            var Q = A[B];
            if (Q === " ") continue;
            if (Q === "'" || Q === '"') return B;
            return -1
        }
    }

    function cI8(A, B) {
        for (; B > 0; B--) {
            var Q = A[B];
            if (Q === " ") continue;
            if (Q === "=") return B;
            return -1
        }
    }

    function lI8(A) {
        if (A[0] === '"' && A[A.length - 1] === '"' || A[0] === "'" && A[A.length - 1] === "'") return !0;
        else return !1
    }

    function VSB(A) {
        if (lI8(A)) return A.substr(1, A.length - 2);
        else return A
    }
    pI8.parseTag = hI8;
    pI8.parseAttr = uI8
});