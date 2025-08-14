var gQ1 = E((eQ5, gRA) => {
    var {
        isBlobLike: aE1,
        iteratorMixin: ROQ
    } = tK(), {
        kState: cJ
    } = ay(), {
        kEnumerableProperty: wn
    } = e4(), {
        FileLike: vRA,
        isFileLike: OOQ
    } = H00(), {
        webidl: A7
    } = LY(), {
        File: hRA
    } = W1("node:buffer"), bRA = W1("node:util"), fRA = globalThis.File ?? hRA;
    class lN {
        constructor(A) {
            if (A7.util.markAsUncloneable(this), A !== void 0) throw A7.errors.conversionFailed({
                prefix: "FormData constructor",
                argument: "Argument 1",
                types: ["undefined"]
            });
            this[cJ] = []
        }
        append(A, B, Q = void 0) {
            A7.brandCheck(this, lN);
            let Z = "FormData.append";
            if (A7.argumentLengthCheck(arguments, 2, Z), arguments.length === 3 && !aE1(B)) throw new TypeError("Failed to execute 'append' on 'FormData': parameter 2 is not of type 'Blob'");
            A = A7.converters.USVString(A, Z, "name"), B = aE1(B) ? A7.converters.Blob(B, Z, "value", {
                strict: !1
            }) : A7.converters.USVString(B, Z, "value"), Q = arguments.length === 3 ? A7.converters.USVString(Q, Z, "filename") : void 0;
            let D = z00(A, B, Q);
            this[cJ].push(D)
        }
        delete(A) {
            A7.brandCheck(this, lN);
            let B = "FormData.delete";
            A7.argumentLengthCheck(arguments, 1, B), A = A7.converters.USVString(A, B, "name"), this[cJ] = this[cJ].filter((Q) => Q.name !== A)
        }
        get(A) {
            A7.brandCheck(this, lN);
            let B = "FormData.get";
            A7.argumentLengthCheck(arguments, 1, B), A = A7.converters.USVString(A, B, "name");
            let Q = this[cJ].findIndex((Z) => Z.name === A);
            if (Q === -1) return null;
            return this[cJ][Q].value
        }
        getAll(A) {
            A7.brandCheck(this, lN);
            let B = "FormData.getAll";
            return A7.argumentLengthCheck(arguments, 1, B), A = A7.converters.USVString(A, B, "name"), this[cJ].filter((Q) => Q.name === A).map((Q) => Q.value)
        }
        has(A) {
            A7.brandCheck(this, lN);
            let B = "FormData.has";
            return A7.argumentLengthCheck(arguments, 1, B), A = A7.converters.USVString(A, B, "name"), this[cJ].findIndex((Q) => Q.name === A) !== -1
        }
        set(A, B, Q = void 0) {
            A7.brandCheck(this, lN);
            let Z = "FormData.set";
            if (A7.argumentLengthCheck(arguments, 2, Z), arguments.length === 3 && !aE1(B)) throw new TypeError("Failed to execute 'set' on 'FormData': parameter 2 is not of type 'Blob'");
            A = A7.converters.USVString(A, Z, "name"), B = aE1(B) ? A7.converters.Blob(B, Z, "name", {
                strict: !1
            }) : A7.converters.USVString(B, Z, "name"), Q = arguments.length === 3 ? A7.converters.USVString(Q, Z, "name") : void 0;
            let D = z00(A, B, Q),
                G = this[cJ].findIndex((F) => F.name === A);
            if (G !== -1) this[cJ] = [...this[cJ].slice(0, G), D, ...this[cJ].slice(G + 1).filter((F) => F.name !== A)];
            else this[cJ].push(D)
        } [bRA.inspect.custom](A, B) {
            let Q = this[cJ].reduce((D, G) => {
                if (D[G.name])
                    if (Array.isArray(D[G.name])) D[G.name].push(G.value);
                    else D[G.name] = [D[G.name], G.value];
                else D[G.name] = G.value;
                return D
            }, {
                __proto__: null
            });
            B.depth ??= A, B.colors ??= !0;
            let Z = bRA.formatWithOptions(B, Q);
            return `FormData ${Z.slice(Z.indexOf("]")+2)}`
        }
    }
    ROQ("FormData", lN, cJ, "name", "value");
    Object.defineProperties(lN.prototype, {
        append: wn,
        delete: wn,
        get: wn,
        getAll: wn,
        has: wn,
        set: wn,
        [Symbol.toStringTag]: {
            value: "FormData",
            configurable: !0
        }
    });

    function z00(A, B, Q) {
        if (typeof B === "string");
        else {
            if (!OOQ(B)) B = B instanceof Blob ? new fRA([B], "blob", {
                type: B.type
            }) : new vRA(B, "blob", {
                type: B.type
            });
            if (Q !== void 0) {
                let Z = {
                    type: B.type,
                    lastModified: B.lastModified
                };
                B = B instanceof hRA ? new fRA([B], Q, Z) : new vRA(B, Q, Z)
            }
        }
        return {
            name: A,
            value: B
        }
    }
    gRA.exports = {
        FormData: lN,
        makeEntry: z00
    }
});