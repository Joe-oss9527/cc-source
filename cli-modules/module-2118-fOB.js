var fOB = E((TG3, bOB) => {
    var kOB = (A, B) => (...Q) => {
            return `\x1B[${A(...Q)+B}m`
        },
        _OB = (A, B) => (...Q) => {
            let Z = A(...Q);
            return `\x1B[${38+B};5;${Z}m`
        },
        xOB = (A, B) => (...Q) => {
            let Z = A(...Q);
            return `\x1B[${38+B};2;${Z[0]};${Z[1]};${Z[2]}m`
        },
        mv1 = (A) => A,
        vOB = (A, B, Q) => [A, B, Q],
        r11 = (A, B, Q) => {
            Object.defineProperty(A, B, {
                get: () => {
                    let Z = Q();
                    return Object.defineProperty(A, B, {
                        value: Z,
                        enumerable: !0,
                        configurable: !0
                    }), Z
                },
                enumerable: !0,
                configurable: !0
            })
        },
        uq0, o11 = (A, B, Q, Z) => {
            if (uq0 === void 0) uq0 = cK0();
            let D = Z ? 10 : 0,
                G = {};
            for (let [F, I] of Object.entries(uq0)) {
                let Y = F === "ansi16" ? "ansi" : F;
                if (F === B) G[Y] = A(Q, D);
                else if (typeof I === "object") G[Y] = A(I[B], D)
            }
            return G
        };

    function lZ8() {
        let A = new Map,
            B = {
                modifier: {
                    reset: [0, 0],
                    bold: [1, 22],
                    dim: [2, 22],
                    italic: [3, 23],
                    underline: [4, 24],
                    inverse: [7, 27],
                    hidden: [8, 28],
                    strikethrough: [9, 29]
                },
                color: {
                    black: [30, 39],
                    red: [31, 39],
                    green: [32, 39],
                    yellow: [33, 39],
                    blue: [34, 39],
                    magenta: [35, 39],
                    cyan: [36, 39],
                    white: [37, 39],
                    blackBright: [90, 39],
                    redBright: [91, 39],
                    greenBright: [92, 39],
                    yellowBright: [93, 39],
                    blueBright: [94, 39],
                    magentaBright: [95, 39],
                    cyanBright: [96, 39],
                    whiteBright: [97, 39]
                },
                bgColor: {
                    bgBlack: [40, 49],
                    bgRed: [41, 49],
                    bgGreen: [42, 49],
                    bgYellow: [43, 49],
                    bgBlue: [44, 49],
                    bgMagenta: [45, 49],
                    bgCyan: [46, 49],
                    bgWhite: [47, 49],
                    bgBlackBright: [100, 49],
                    bgRedBright: [101, 49],
                    bgGreenBright: [102, 49],
                    bgYellowBright: [103, 49],
                    bgBlueBright: [104, 49],
                    bgMagentaBright: [105, 49],
                    bgCyanBright: [106, 49],
                    bgWhiteBright: [107, 49]
                }
            };
        B.color.gray = B.color.blackBright, B.bgColor.bgGray = B.bgColor.bgBlackBright, B.color.grey = B.color.blackBright, B.bgColor.bgGrey = B.bgColor.bgBlackBright;
        for (let [Q, Z] of Object.entries(B)) {
            for (let [D, G] of Object.entries(Z)) B[D] = {
                open: `\x1B[${G[0]}m`,
                close: `\x1B[${G[1]}m`
            }, Z[D] = B[D], A.set(G[0], G[1]);
            Object.defineProperty(B, Q, {
                value: Z,
                enumerable: !1
            })
        }
        return Object.defineProperty(B, "codes", {
            value: A,
            enumerable: !1
        }), B.color.close = "\x1B[39m", B.bgColor.close = "\x1B[49m", r11(B.color, "ansi", () => o11(kOB, "ansi16", mv1, !1)), r11(B.color, "ansi256", () => o11(_OB, "ansi256", mv1, !1)), r11(B.color, "ansi16m", () => o11(xOB, "rgb", vOB, !1)), r11(B.bgColor, "ansi", () => o11(kOB, "ansi16", mv1, !0)), r11(B.bgColor, "ansi256", () => o11(_OB, "ansi256", mv1, !0)), r11(B.bgColor, "ansi16m", () => o11(xOB, "rgb", vOB, !0)), B
    }
    Object.defineProperty(bOB, "exports", {
        enumerable: !0,
        get: lZ8
    })
});