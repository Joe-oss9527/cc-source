var UHA = E((B95, EHA) => {
    var {
        defineProperty: fz1,
        getOwnPropertyDescriptor: LVQ,
        getOwnPropertyNames: MVQ
    } = Object, RVQ = Object.prototype.hasOwnProperty, wV = (A, B) => fz1(A, "name", {
        value: B,
        configurable: !0
    }), OVQ = (A, B) => {
        for (var Q in B) fz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TVQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MVQ(B))
                if (!RVQ.call(A, D) && D !== Q) fz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LVQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PVQ = (A) => TVQ(fz1({}, "__esModule", {
        value: !0
    }), A), KHA = {};
    OVQ(KHA, {
        _toBool: () => jVQ,
        _toNum: () => yVQ,
        _toStr: () => SVQ,
        awsExpectUnion: () => _VQ,
        loadRestJsonErrorCode: () => bVQ,
        loadRestXmlErrorCode: () => uVQ,
        parseJsonBody: () => HHA,
        parseJsonErrorBody: () => vVQ,
        parseXmlBody: () => zHA,
        parseXmlErrorBody: () => gVQ
    });
    EHA.exports = PVQ(KHA);
    var SVQ = wV((A) => {
            if (A == null) return A;
            if (typeof A === "number" || typeof A === "bigint") {
                let B = new Error(`Received number ${A} where a string was expected.`);
                return B.name = "Warning", console.warn(B), String(A)
            }
            if (typeof A === "boolean") {
                let B = new Error(`Received boolean ${A} where a string was expected.`);
                return B.name = "Warning", console.warn(B), String(A)
            }
            return A
        }, "_toStr"),
        jVQ = wV((A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let B = A.toLowerCase();
                if (A !== "" && B !== "false" && B !== "true") {
                    let Q = new Error(`Received string "${A}" where a boolean was expected.`);
                    Q.name = "Warning", console.warn(Q)
                }
                return A !== "" && B !== "false"
            }
            return A
        }, "_toBool"),
        yVQ = wV((A) => {
            if (A == null) return A;
            if (typeof A === "string") {
                let B = Number(A);
                if (B.toString() !== A) {
                    let Q = new Error(`Received string "${A}" where a number was expected.`);
                    return Q.name = "Warning", console.warn(Q), A
                }
                return B
            }
            return A
        }, "_toNum"),
        kVQ = bz1(),
        _VQ = wV((A) => {
            if (A == null) return;
            if (typeof A === "object" && "__type" in A) delete A.__type;
            return kVQ.expectUnion(A)
        }, "awsExpectUnion"),
        xVQ = bz1(),
        CHA = wV((A, B) => xVQ.collectBody(A, B).then((Q) => B.utf8Encoder(Q)), "collectBodyString"),
        HHA = wV((A, B) => CHA(A, B).then((Q) => {
            if (Q.length) try {
                return JSON.parse(Q)
            } catch (Z) {
                if (Z?.name === "SyntaxError") Object.defineProperty(Z, "$responseBodyText", {
                    value: Q
                });
                throw Z
            }
            return {}
        }), "parseJsonBody"),
        vVQ = wV(async (A, B) => {
            let Q = await HHA(A, B);
            return Q.message = Q.message ?? Q.Message, Q
        }, "parseJsonErrorBody"),
        bVQ = wV((A, B) => {
            let Q = wV((G, F) => Object.keys(G).find((I) => I.toLowerCase() === F.toLowerCase()), "findKey"),
                Z = wV((G) => {
                    let F = G;
                    if (typeof F === "number") F = F.toString();
                    if (F.indexOf(",") >= 0) F = F.split(",")[0];
                    if (F.indexOf(":") >= 0) F = F.split(":")[0];
                    if (F.indexOf("#") >= 0) F = F.split("#")[1];
                    return F
                }, "sanitizeErrorCode"),
                D = Q(A.headers, "x-amzn-errortype");
            if (D !== void 0) return Z(A.headers[D]);
            if (B.code !== void 0) return Z(B.code);
            if (B.__type !== void 0) return Z(B.__type)
        }, "loadRestJsonErrorCode"),
        fVQ = bz1(),
        hVQ = $N(),
        zHA = wV((A, B) => CHA(A, B).then((Q) => {
            if (Q.length) {
                let Z = new hVQ.XMLParser({
                    attributeNamePrefix: "",
                    htmlEntities: !0,
                    ignoreAttributes: !1,
                    ignoreDeclaration: !0,
                    parseTagValue: !1,
                    trimValues: !1,
                    tagValueProcessor: wV((Y, W) => W.trim() === "" && W.includes(`
`) ? "" : void 0, "tagValueProcessor")
                });
                Z.addEntity("#xD", "\r"), Z.addEntity("#10", `
`);
                let D;
                try {
                    D = Z.parse(Q, !0)
                } catch (Y) {
                    if (Y && typeof Y === "object") Object.defineProperty(Y, "$responseBodyText", {
                        value: Q
                    });
                    throw Y
                }
                let G = "#text",
                    F = Object.keys(D)[0],
                    I = D[F];
                if (I[G]) I[F] = I[G], delete I[G];
                return fVQ.getValueFromTextNode(I)
            }
            return {}
        }), "parseXmlBody"),
        gVQ = wV(async (A, B) => {
            let Q = await zHA(A, B);
            if (Q.Error) Q.Error.message = Q.Error.message ?? Q.Error.Message;
            return Q
        }, "parseXmlErrorBody"),
        uVQ = wV((A, B) => {
            if (B?.Error?.Code !== void 0) return B.Error.Code;
            if (B?.Code !== void 0) return B.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadRestXmlErrorCode")
});