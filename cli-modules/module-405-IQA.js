var IQA = E((ae8, FQA) => {
    var qi9 = OC1();

    function Ni9(A, B) {
        let Q = {};
        if (A[B + 3] === "O" && A[B + 4] === "C" && A[B + 5] === "T" && A[B + 6] === "Y" && A[B + 7] === "P" && A[B + 8] === "E") {
            B = B + 9;
            let Z = 1,
                D = !1,
                G = !1,
                F = "";
            for (; B < A.length; B++)
                if (A[B] === "<" && !G) {
                    if (D && Ri9(A, B)) {
                        if (B += 7, [entityName, val, B] = Li9(A, B + 1), val.indexOf("&") === -1) Q[Si9(entityName)] = {
                            regx: RegExp(`&${entityName};`, "g"),
                            val
                        }
                    } else if (D && Oi9(A, B)) B += 8;
                    else if (D && Ti9(A, B)) B += 8;
                    else if (D && Pi9(A, B)) B += 9;
                    else if (Mi9) G = !0;
                    else throw new Error("Invalid DOCTYPE");
                    Z++, F = ""
                } else if (A[B] === ">") {
                if (G) {
                    if (A[B - 1] === "-" && A[B - 2] === "-") G = !1, Z--
                } else Z--;
                if (Z === 0) break
            } else if (A[B] === "[") D = !0;
            else F += A[B];
            if (Z !== 0) throw new Error("Unclosed DOCTYPE")
        } else throw new Error("Invalid Tag instead of DOCTYPE");
        return {
            entities: Q,
            i: B
        }
    }

    function Li9(A, B) {
        let Q = "";
        for (; B < A.length && (A[B] !== "'" && A[B] !== '"'); B++) Q += A[B];
        if (Q = Q.trim(), Q.indexOf(" ") !== -1) throw new Error("External entites are not supported");
        let Z = A[B++],
            D = "";
        for (; B < A.length && A[B] !== Z; B++) D += A[B];
        return [Q, D, B]
    }

    function Mi9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "-" && A[B + 3] === "-") return !0;
        return !1
    }

    function Ri9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "E" && A[B + 3] === "N" && A[B + 4] === "T" && A[B + 5] === "I" && A[B + 6] === "T" && A[B + 7] === "Y") return !0;
        return !1
    }

    function Oi9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "E" && A[B + 3] === "L" && A[B + 4] === "E" && A[B + 5] === "M" && A[B + 6] === "E" && A[B + 7] === "N" && A[B + 8] === "T") return !0;
        return !1
    }

    function Ti9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "A" && A[B + 3] === "T" && A[B + 4] === "T" && A[B + 5] === "L" && A[B + 6] === "I" && A[B + 7] === "S" && A[B + 8] === "T") return !0;
        return !1
    }

    function Pi9(A, B) {
        if (A[B + 1] === "!" && A[B + 2] === "N" && A[B + 3] === "O" && A[B + 4] === "T" && A[B + 5] === "A" && A[B + 6] === "T" && A[B + 7] === "I" && A[B + 8] === "O" && A[B + 9] === "N") return !0;
        return !1
    }

    function Si9(A) {
        if (qi9.isName(A)) return A;
        else throw new Error(`Invalid entity name ${A}`)
    }
    FQA.exports = Ni9
});