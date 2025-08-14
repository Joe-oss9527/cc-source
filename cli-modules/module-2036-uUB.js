var uUB = E((S93, gUB) => {
    var Tx1 = null,
        zA8 = /(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])/,
        EA8 = /(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)/,
        UA8 = function(A) {
            var B = {
                strict: !1,
                storeAsString: !1,
                alwaysParseAsBig: !1,
                useNativeBigInt: !1,
                protoAction: "error",
                constructorAction: "error"
            };
            if (A !== void 0 && A !== null) {
                if (A.strict === !0) B.strict = !0;
                if (A.storeAsString === !0) B.storeAsString = !0;
                if (B.alwaysParseAsBig = A.alwaysParseAsBig === !0 ? A.alwaysParseAsBig : !1, B.useNativeBigInt = A.useNativeBigInt === !0 ? A.useNativeBigInt : !1, typeof A.constructorAction !== "undefined")
                    if (A.constructorAction === "error" || A.constructorAction === "ignore" || A.constructorAction === "preserve") B.constructorAction = A.constructorAction;
                    else throw new Error(`Incorrect value for constructorAction option, must be "error", "ignore" or undefined but passed ${A.constructorAction}`);
                if (typeof A.protoAction !== "undefined")
                    if (A.protoAction === "error" || A.protoAction === "ignore" || A.protoAction === "preserve") B.protoAction = A.protoAction;
                    else throw new Error(`Incorrect value for protoAction option, must be "error", "ignore" or undefined but passed ${A.protoAction}`)
            }
            var Q, Z, D = {
                    '"': '"',
                    "\\": "\\",
                    "/": "/",
                    b: "\b",
                    f: "\f",
                    n: `
`,
                    r: "\r",
                    t: "\t"
                },
                G, F = function(H) {
                    throw {
                        name: "SyntaxError",
                        message: H,
                        at: Q,
                        text: G
                    }
                },
                I = function(H) {
                    if (H && H !== Z) F("Expected '" + H + "' instead of '" + Z + "'");
                    return Z = G.charAt(Q), Q += 1, Z
                },
                Y = function() {
                    var H, z = "";
                    if (Z === "-") z = "-", I("-");
                    while (Z >= "0" && Z <= "9") z += Z, I();
                    if (Z === ".") {
                        z += ".";
                        while (I() && Z >= "0" && Z <= "9") z += Z
                    }
                    if (Z === "e" || Z === "E") {
                        if (z += Z, I(), Z === "-" || Z === "+") z += Z, I();
                        while (Z >= "0" && Z <= "9") z += Z, I()
                    }
                    if (H = +z, !isFinite(H)) F("Bad number");
                    else {
                        if (Tx1 == null) Tx1 = Aw0();
                        if (z.length > 15) return B.storeAsString ? z : B.useNativeBigInt ? BigInt(z) : new Tx1(z);
                        else return !B.alwaysParseAsBig ? H : B.useNativeBigInt ? BigInt(H) : new Tx1(H)
                    }
                },
                W = function() {
                    var H, z, $ = "",
                        L;
                    if (Z === '"') {
                        var N = Q;
                        while (I()) {
                            if (Z === '"') {
                                if (Q - 1 > N) $ += G.substring(N, Q - 1);
                                return I(), $
                            }
                            if (Z === "\\") {
                                if (Q - 1 > N) $ += G.substring(N, Q - 1);
                                if (I(), Z === "u") {
                                    L = 0;
                                    for (z = 0; z < 4; z += 1) {
                                        if (H = parseInt(I(), 16), !isFinite(H)) break;
                                        L = L * 16 + H
                                    }
                                    $ += String.fromCharCode(L)
                                } else if (typeof D[Z] === "string") $ += D[Z];
                                else break;
                                N = Q
                            }
                        }
                    }
                    F("Bad string")
                },
                J = function() {
                    while (Z && Z <= " ") I()
                },
                X = function() {
                    switch (Z) {
                        case "t":
                            return I("t"), I("r"), I("u"), I("e"), !0;
                        case "f":
                            return I("f"), I("a"), I("l"), I("s"), I("e"), !1;
                        case "n":
                            return I("n"), I("u"), I("l"), I("l"), null
                    }
                    F("Unexpected '" + Z + "'")
                },
                V, K = function() {
                    var H = [];
                    if (Z === "[") {
                        if (I("["), J(), Z === "]") return I("]"), H;
                        while (Z) {
                            if (H.push(V()), J(), Z === "]") return I("]"), H;
                            I(","), J()
                        }
                    }
                    F("Bad array")
                },
                C = function() {
                    var H, z = Object.create(null);
                    if (Z === "{") {
                        if (I("{"), J(), Z === "}") return I("}"), z;
                        while (Z) {
                            if (H = W(), J(), I(":"), B.strict === !0 && Object.hasOwnProperty.call(z, H)) F('Duplicate key "' + H + '"');
                            if (zA8.test(H) === !0)
                                if (B.protoAction === "error") F("Object contains forbidden prototype property");
                                else if (B.protoAction === "ignore") V();
                            else z[H] = V();
                            else if (EA8.test(H) === !0)
                                if (B.constructorAction === "error") F("Object contains forbidden constructor property");
                                else if (B.constructorAction === "ignore") V();
                            else z[H] = V();
                            else z[H] = V();
                            if (J(), Z === "}") return I("}"), z;
                            I(","), J()
                        }
                    }
                    F("Bad object")
                };
            return V = function() {
                    switch (J(), Z) {
                        case "{":
                            return C();
                        case "[":
                            return K();
                        case '"':
                            return W();
                        case "-":
                            return Y();
                        default:
                            return Z >= "0" && Z <= "9" ? Y() : X()
                    }
                },
                function(H, z) {
                    var $;
                    if (G = H + "", Q = 0, Z = " ", $ = V(), J(), Z) F("Syntax error");
                    return typeof z === "function" ? function L(N, R) {
                        var O, P, j = N[R];
                        if (j && typeof j === "object") Object.keys(j).forEach(function(b) {
                            if (P = L(j, b), P !== void 0) j[b] = P;
                            else delete j[b]
                        });
                        return z.call(N, R, j)
                    }({
                        "": $
                    }, "") : $
                }
        };
    gUB.exports = UA8
});