var Vx1 = E((vzB, bzB) => {
    function Rt6(A) {
        return typeof A === "object" && A !== null || typeof A === "function"
    }
    var SzB = Function.prototype.call.bind(Object.prototype.hasOwnProperty);

    function Ot6(A, B) {
        for (let Q of Reflect.ownKeys(B)) {
            let Z = Reflect.getOwnPropertyDescriptor(B, Q);
            if (Z && !Reflect.defineProperty(A, Q, Z)) throw new TypeError(`Cannot redefine property: ${String(Q)}`)
        }
    }

    function Tt6(A, B) {
        let Q = kzB(A);
        return Object.defineProperties(Object.create(Q["%Object.prototype%"]), Object.getOwnPropertyDescriptors(B))
    }
    var jzB = Symbol("wrapper"),
        yzB = Symbol("impl"),
        W11 = Symbol("SameObject caches"),
        Xx1 = Symbol.for("[webidl2js] constructor registry"),
        Pt6 = Object.getPrototypeOf(Object.getPrototypeOf(async function*() {}).prototype);

    function kzB(A) {
        if (SzB(A, Xx1)) return A[Xx1];
        let B = Object.create(null);
        B["%Object.prototype%"] = A.Object.prototype, B["%IteratorPrototype%"] = Object.getPrototypeOf(Object.getPrototypeOf(new A.Array()[Symbol.iterator]()));
        try {
            B["%AsyncIteratorPrototype%"] = Object.getPrototypeOf(Object.getPrototypeOf(A.eval("(async function* () {})").prototype))
        } catch {
            B["%AsyncIteratorPrototype%"] = Pt6
        }
        return A[Xx1] = B, B
    }

    function St6(A, B, Q) {
        if (!A[W11]) A[W11] = Object.create(null);
        if (B in A[W11]) return A[W11][B];
        return A[W11][B] = Q(), A[W11][B]
    }

    function _zB(A) {
        return A ? A[jzB] : null
    }

    function xzB(A) {
        return A ? A[yzB] : null
    }

    function jt6(A) {
        let B = _zB(A);
        return B ? B : A
    }

    function yt6(A) {
        let B = xzB(A);
        return B ? B : A
    }
    var kt6 = Symbol("internal");

    function _t6(A) {
        if (typeof A !== "string") return !1;
        let B = A >>> 0;
        if (B === 4294967295) return !1;
        let Q = `${B}`;
        if (A !== Q) return !1;
        return !0
    }
    var xt6 = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;

    function vt6(A) {
        try {
            return xt6.call(A), !0
        } catch (B) {
            return !1
        }
    }

    function bt6([A, B], Q) {
        let Z;
        switch (Q) {
            case "key":
                Z = A;
                break;
            case "value":
                Z = B;
                break;
            case "key+value":
                Z = [A, B];
                break
        }
        return {
            value: Z,
            done: !1
        }
    }
    var ft6 = Symbol("supports property index"),
        ht6 = Symbol("supported property indices"),
        gt6 = Symbol("supports property name"),
        ut6 = Symbol("supported property names"),
        mt6 = Symbol("indexed property get"),
        dt6 = Symbol("indexed property set new"),
        ct6 = Symbol("indexed property set existing"),
        lt6 = Symbol("named property get"),
        pt6 = Symbol("named property set new"),
        it6 = Symbol("named property set existing"),
        nt6 = Symbol("named property delete"),
        at6 = Symbol("async iterator get the next iteration result"),
        st6 = Symbol("async iterator return steps"),
        rt6 = Symbol("async iterator initialization steps"),
        ot6 = Symbol("async iterator end of iteration");
    bzB.exports = vzB = {
        isObject: Rt6,
        hasOwn: SzB,
        define: Ot6,
        newObjectInRealm: Tt6,
        wrapperSymbol: jzB,
        implSymbol: yzB,
        getSameObject: St6,
        ctorRegistrySymbol: Xx1,
        initCtorRegistry: kzB,
        wrapperForImpl: _zB,
        implForWrapper: xzB,
        tryWrapperForImpl: jt6,
        tryImplForWrapper: yt6,
        iterInternalSymbol: kt6,
        isArrayBuffer: vt6,
        isArrayIndexPropName: _t6,
        supportsPropertyIndex: ft6,
        supportedPropertyIndices: ht6,
        supportsPropertyName: gt6,
        supportedPropertyNames: ut6,
        indexedGet: mt6,
        indexedSetNew: dt6,
        indexedSetExisting: ct6,
        namedGet: lt6,
        namedSetNew: pt6,
        namedSetExisting: it6,
        namedDelete: nt6,
        asyncIteratorNext: at6,
        asyncIteratorReturn: st6,
        asyncIteratorInit: rt6,
        asyncIteratorEOI: ot6,
        iteratorResult: bt6
    }
});