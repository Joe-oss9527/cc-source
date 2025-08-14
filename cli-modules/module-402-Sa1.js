var Sa1 = E((Hi9) => {
    var Pa1 = OC1(),
        Fi9 = {
            allowBooleanAttributes: !1,
            unpairedTags: []
        };
    Hi9.validate = function(A, B) {
        B = Object.assign({}, Fi9, B);
        let Q = [],
            Z = !1,
            D = !1;
        if (A[0] === "\uFEFF") A = A.substr(1);
        for (let G = 0; G < A.length; G++)
            if (A[G] === "<" && A[G + 1] === "?") {
                if (G += 2, G = t9A(A, G), G.err) return G
            } else if (A[G] === "<") {
            let F = G;
            if (G++, A[G] === "!") {
                G = e9A(A, G);
                continue
            } else {
                let I = !1;
                if (A[G] === "/") I = !0, G++;
                let Y = "";
                for (; G < A.length && A[G] !== ">" && A[G] !== " " && A[G] !== "\t" && A[G] !== `
` && A[G] !== "\r"; G++) Y += A[G];
                if (Y = Y.trim(), Y[Y.length - 1] === "/") Y = Y.substring(0, Y.length - 1), G--;
                if (!Ci9(Y)) {
                    let X;
                    if (Y.trim().length === 0) X = "Invalid space after '<'.";
                    else X = "Tag '" + Y + "' is an invalid name.";
                    return nD("InvalidTag", X, mJ(A, G))
                }
                let W = Wi9(A, G);
                if (W === !1) return nD("InvalidAttr", "Attributes for '" + Y + "' have open quote.", mJ(A, G));
                let J = W.value;
                if (G = W.index, J[J.length - 1] === "/") {
                    let X = G - J.length;
                    J = J.substring(0, J.length - 1);
                    let V = AQA(J, B);
                    if (V === !0) Z = !0;
                    else return nD(V.err.code, V.err.msg, mJ(A, X + V.err.line))
                } else if (I)
                    if (!W.tagClosed) return nD("InvalidTag", "Closing tag '" + Y + "' doesn't have proper closing.", mJ(A, G));
                    else if (J.trim().length > 0) return nD("InvalidTag", "Closing tag '" + Y + "' can't have attributes or invalid starting.", mJ(A, F));
                else if (Q.length === 0) return nD("InvalidTag", "Closing tag '" + Y + "' has not been opened.", mJ(A, F));
                else {
                    let X = Q.pop();
                    if (Y !== X.tagName) {
                        let V = mJ(A, X.tagStartPos);
                        return nD("InvalidTag", "Expected closing tag '" + X.tagName + "' (opened in line " + V.line + ", col " + V.col + ") instead of closing tag '" + Y + "'.", mJ(A, F))
                    }
                    if (Q.length == 0) D = !0
                } else {
                    let X = AQA(J, B);
                    if (X !== !0) return nD(X.err.code, X.err.msg, mJ(A, G - J.length + X.err.line));
                    if (D === !0) return nD("InvalidXml", "Multiple possible root nodes found.", mJ(A, G));
                    else if (B.unpairedTags.indexOf(Y) !== -1);
                    else Q.push({
                        tagName: Y,
                        tagStartPos: F
                    });
                    Z = !0
                }
                for (G++; G < A.length; G++)
                    if (A[G] === "<")
                        if (A[G + 1] === "!") {
                            G++, G = e9A(A, G);
                            continue
                        } else if (A[G + 1] === "?") {
                    if (G = t9A(A, ++G), G.err) return G
                } else break;
                else if (A[G] === "&") {
                    let X = Vi9(A, G);
                    if (X == -1) return nD("InvalidChar", "char '&' is not expected.", mJ(A, G));
                    G = X
                } else if (D === !0 && !o9A(A[G])) return nD("InvalidXml", "Extra text at the end", mJ(A, G));
                if (A[G] === "<") G--
            }
        } else {
            if (o9A(A[G])) continue;
            return nD("InvalidChar", "char '" + A[G] + "' is not expected.", mJ(A, G))
        }
        if (!Z) return nD("InvalidXml", "Start tag expected.", 1);
        else if (Q.length == 1) return nD("InvalidTag", "Unclosed tag '" + Q[0].tagName + "'.", mJ(A, Q[0].tagStartPos));
        else if (Q.length > 0) return nD("InvalidXml", "Invalid '" + JSON.stringify(Q.map((G) => G.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", {
            line: 1,
            col: 1
        });
        return !0
    };

    function o9A(A) {
        return A === " " || A === "\t" || A === `
` || A === "\r"
    }

    function t9A(A, B) {
        let Q = B;
        for (; B < A.length; B++)
            if (A[B] == "?" || A[B] == " ") {
                let Z = A.substr(Q, B - Q);
                if (B > 5 && Z === "xml") return nD("InvalidXml", "XML declaration allowed only at the start of the document.", mJ(A, B));
                else if (A[B] == "?" && A[B + 1] == ">") {
                    B++;
                    break
                } else continue
            } return B
    }

    function e9A(A, B) {
        if (A.length > B + 5 && A[B + 1] === "-" && A[B + 2] === "-") {
            for (B += 3; B < A.length; B++)
                if (A[B] === "-" && A[B + 1] === "-" && A[B + 2] === ">") {
                    B += 2;
                    break
                }
        } else if (A.length > B + 8 && A[B + 1] === "D" && A[B + 2] === "O" && A[B + 3] === "C" && A[B + 4] === "T" && A[B + 5] === "Y" && A[B + 6] === "P" && A[B + 7] === "E") {
            let Q = 1;
            for (B += 8; B < A.length; B++)
                if (A[B] === "<") Q++;
                else if (A[B] === ">") {
                if (Q--, Q === 0) break
            }
        } else if (A.length > B + 9 && A[B + 1] === "[" && A[B + 2] === "C" && A[B + 3] === "D" && A[B + 4] === "A" && A[B + 5] === "T" && A[B + 6] === "A" && A[B + 7] === "[") {
            for (B += 8; B < A.length; B++)
                if (A[B] === "]" && A[B + 1] === "]" && A[B + 2] === ">") {
                    B += 2;
                    break
                }
        }
        return B
    }
    var Ii9 = '"',
        Yi9 = "'";

    function Wi9(A, B) {
        let Q = "",
            Z = "",
            D = !1;
        for (; B < A.length; B++) {
            if (A[B] === Ii9 || A[B] === Yi9)
                if (Z === "") Z = A[B];
                else if (Z !== A[B]);
            else Z = "";
            else if (A[B] === ">") {
                if (Z === "") {
                    D = !0;
                    break
                }
            }
            Q += A[B]
        }
        if (Z !== "") return !1;
        return {
            value: Q,
            index: B,
            tagClosed: D
        }
    }
    var Ji9 = new RegExp(`(\\s*)([^\\s=]+)(\\s*=)?(\\s*(['"])(([\\s\\S])*?)\\5)?`, "g");

    function AQA(A, B) {
        let Q = Pa1.getAllMatches(A, Ji9),
            Z = {};
        for (let D = 0; D < Q.length; D++) {
            if (Q[D][1].length === 0) return nD("InvalidAttr", "Attribute '" + Q[D][2] + "' has no space in starting.", H91(Q[D]));
            else if (Q[D][3] !== void 0 && Q[D][4] === void 0) return nD("InvalidAttr", "Attribute '" + Q[D][2] + "' is without value.", H91(Q[D]));
            else if (Q[D][3] === void 0 && !B.allowBooleanAttributes) return nD("InvalidAttr", "boolean attribute '" + Q[D][2] + "' is not allowed.", H91(Q[D]));
            let G = Q[D][2];
            if (!Ki9(G)) return nD("InvalidAttr", "Attribute '" + G + "' is an invalid name.", H91(Q[D]));
            if (!Z.hasOwnProperty(G)) Z[G] = 1;
            else return nD("InvalidAttr", "Attribute '" + G + "' is repeated.", H91(Q[D]))
        }
        return !0
    }

    function Xi9(A, B) {
        let Q = /\d/;
        if (A[B] === "x") B++, Q = /[\da-fA-F]/;
        for (; B < A.length; B++) {
            if (A[B] === ";") return B;
            if (!A[B].match(Q)) break
        }
        return -1
    }

    function Vi9(A, B) {
        if (B++, A[B] === ";") return -1;
        if (A[B] === "#") return B++, Xi9(A, B);
        let Q = 0;
        for (; B < A.length; B++, Q++) {
            if (A[B].match(/\w/) && Q < 20) continue;
            if (A[B] === ";") break;
            return -1
        }
        return B
    }

    function nD(A, B, Q) {
        return {
            err: {
                code: A,
                msg: B,
                line: Q.line || Q,
                col: Q.col
            }
        }
    }

    function Ki9(A) {
        return Pa1.isName(A)
    }

    function Ci9(A) {
        return Pa1.isName(A)
    }

    function mJ(A, B) {
        let Q = A.substring(0, B).split(/\r?\n/);
        return {
            line: Q.length,
            col: Q[Q.length - 1].length + 1
        }
    }

    function H91(A) {
        return A.startIndex + A[1].length
    }
});