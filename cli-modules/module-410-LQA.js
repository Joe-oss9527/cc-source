var LQA = E((ee8, NQA) => {
    function Gn9(A, B) {
        let Q = "";
        if (B.format && B.indentBy.length > 0) Q = `
`;
        return $QA(A, B, "", Q)
    }

    function $QA(A, B, Q, Z) {
        let D = "",
            G = !1;
        for (let F = 0; F < A.length; F++) {
            let I = A[F],
                Y = Fn9(I);
            if (Y === void 0) continue;
            let W = "";
            if (Q.length === 0) W = Y;
            else W = `${Q}.${Y}`;
            if (Y === B.textNodeName) {
                let C = I[Y];
                if (!In9(W, B)) C = B.tagValueProcessor(Y, C), C = qQA(C, B);
                if (G) D += Z;
                D += C, G = !1;
                continue
            } else if (Y === B.cdataPropName) {
                if (G) D += Z;
                D += `<![CDATA[${I[Y][0][B.textNodeName]}]]>`, G = !1;
                continue
            } else if (Y === B.commentPropName) {
                D += Z + `<!--${I[Y][0][B.textNodeName]}-->`, G = !0;
                continue
            } else if (Y[0] === "?") {
                let C = wQA(I[":@"], B),
                    H = Y === "?xml" ? "" : Z,
                    z = I[Y][0][B.textNodeName];
                z = z.length !== 0 ? " " + z : "", D += H + `<${Y}${z}${C}?>`, G = !0;
                continue
            }
            let J = Z;
            if (J !== "") J += B.indentBy;
            let X = wQA(I[":@"], B),
                V = Z + `<${Y}${X}`,
                K = $QA(I[Y], B, W, J);
            if (B.unpairedTags.indexOf(Y) !== -1)
                if (B.suppressUnpairedNode) D += V + ">";
                else D += V + "/>";
            else if ((!K || K.length === 0) && B.suppressEmptyNode) D += V + "/>";
            else if (K && K.endsWith(">")) D += V + `>${K}${Z}</${Y}>`;
            else {
                if (D += V + ">", K && Z !== "" && (K.includes("/>") || K.includes("</"))) D += Z + B.indentBy + K + Z;
                else D += K;
                D += `</${Y}>`
            }
            G = !0
        }
        return D
    }

    function Fn9(A) {
        let B = Object.keys(A);
        for (let Q = 0; Q < B.length; Q++) {
            let Z = B[Q];
            if (!A.hasOwnProperty(Z)) continue;
            if (Z !== ":@") return Z
        }
    }

    function wQA(A, B) {
        let Q = "";
        if (A && !B.ignoreAttributes)
            for (let Z in A) {
                if (!A.hasOwnProperty(Z)) continue;
                let D = B.attributeValueProcessor(Z, A[Z]);
                if (D = qQA(D, B), D === !0 && B.suppressBooleanAttributes) Q += ` ${Z.substr(B.attributeNamePrefix.length)}`;
                else Q += ` ${Z.substr(B.attributeNamePrefix.length)}="${D}"`
            }
        return Q
    }

    function In9(A, B) {
        A = A.substr(0, A.length - B.textNodeName.length - 1);
        let Q = A.substr(A.lastIndexOf(".") + 1);
        for (let Z in B.stopNodes)
            if (B.stopNodes[Z] === A || B.stopNodes[Z] === "*." + Q) return !0;
        return !1
    }

    function qQA(A, B) {
        if (A && A.length > 0 && B.processEntities)
            for (let Q = 0; Q < B.entities.length; Q++) {
                let Z = B.entities[Q];
                A = A.replace(Z.regex, Z.val)
            }
        return A
    }
    NQA.exports = Gn9
});